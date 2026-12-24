import numpy as np, soundfile as sf, json, sys
import scipy.signal as sig
from scipy.fft import dct
from tts import K
from st import engine, say
SID, SPEED = int(sys.argv[1]), float(sys.argv[2])
# (cena, frase falada, legenda exibida quando difere)
SCRIPT=[
 ('intro',"Oi, mamãe e papai! Com esse calorão, você sabe reconhecer a desidratação no seu filho?"),
 ('peito',"Até os seis meses, o bebê que mama só no peito não precisa de água. Ofereça o peito mais vezes."),
 ('peito',"Se o bebê toma fórmula, converse com o pediatra."),
 ('agua',"Depois dos seis meses, ofereça água várias vezes ao dia, mesmo sem ele pedir."),
 ('sinais',"Fique de olho nos sinais: pouco xixi ou xixi escuro,"),
 ('sinais',"boca seca, choro sem lágrimas,"),
 ('sinais',"moleira afundada, e muito sono ou irritação."),
 ('alerta',"Percebeu algum desses sinais? Procure atendimento. Não espere!"),
 ('final',"Curta, compartilhe e siga o meu perfil para mais dicas!"),
]
PUNCT=set(',.!?;:')
def words_timed(text,tim,dur):
    words=text.split()
    groups=[];cur=None
    for p in tim:
        if p.phoneme==' ' or p.phoneme in PUNCT:
            if cur: groups.append(cur); cur=None
        else:
            if cur: cur[1]=p.end
            else: cur=[p.start,p.end]
    if cur: groups.append(cur)
    if len(groups)==len(words): return [(w,a,b) for w,(a,b) in zip(words,groups)],True
    a0,b0=groups[0][0],groups[-1][1]; L=[len(w)+1 for w in words]; acc=np.cumsum([0]+L)/sum(L)
    return [(w,a0+(b0-a0)*acc[i],a0+(b0-a0)*acc[i+1]) for i,w in enumerate(words)],False

def mfcc(x,sr):
    x=sig.resample_poly(x,16000,sr) if sr!=16000 else x
    x=np.append(x[0],x[1:]-0.97*x[:-1]); n,h=400,160
    x=np.pad(x,(n//2,n//2))
    fr=np.stack([x[i:i+n] for i in range(0,len(x)-n,h)])*np.hamming(n)
    P=np.abs(np.fft.rfft(fr,512))**2
    mel=lambda f:2595*np.log10(1+f/700); inv=lambda m:700*(10**(m/2595)-1)
    pts=inv(np.linspace(mel(60),mel(7600),42)); f=np.fft.rfftfreq(512,1/16000)
    B=np.stack([np.clip(np.minimum((f-a)/(b-a),(c-f)/(c-b)),0,None) for a,b,c in zip(pts,pts[1:],pts[2:])])
    E=np.log(P@B.T+1e-8); C=dct(E,norm='ortho')[:,1:13]
    C=(C-C.mean(0))/(C.std(0)+1e-8)
    e=np.log(P.sum(1)+1e-8); e=(e-e.max())/4
    return np.hstack([C,np.clip(e,-4,0)[:,None]*2])
def dtw_map(A,B):
    D=np.sqrt(((A[:,None,:]-B[None,:,:])**2).sum(2)); n,m=D.shape
    G=np.full((n+1,m+1),np.inf); G[0,0]=0; Dl=D.tolist(); Gl=G.tolist()
    for i in range(1,n+1):
        row,prev,d=Gl[i],Gl[i-1],Dl[i-1]
        for j in range(1,m+1): row[j]=d[j-1]+min(prev[j-1],prev[j],row[j-1])
    i,j=n,m; pairs={}
    while i>0 and j>0:
        pairs.setdefault(i-1,[]).append(j-1)
        a,b,c=Gl[i-1][j-1],Gl[i-1][j],Gl[i][j-1]
        if a<=b and a<=c: i,j=i-1,j-1
        elif b<=c: i-=1
        else: j-=1
    return {k:(min(v),max(v)) for k,v in pairs.items()}
def trim(x,sr):
    n=int(.01*sr); e=np.array([np.abs(x[i:i+n]).max() for i in range(0,len(x),n)]); k=np.where(e>0.012)[0]
    return x[max(0,(k[0]-3))*n:min(len(x),(k[-1]+8)*n)]
tts=engine(); SR=44100
t=0.35; audio=[np.zeros(int(.35*SR),np.float32)]; sent=[]; prev=None
for sc,txt in SCRIPT:
    gap=0 if prev is None else (0.55 if sc!=prev else 0.18)
    if gap: audio.append(np.zeros(int(gap*SR),np.float32)); t+=int(gap*SR)/SR
    a,sr=say(tts,txt.replace('xixi','chi chi'),SID,SPEED); assert sr==SR; a=trim(a,sr)
    ref,rsr,tim=K.create_timed(txt,voice=K.get_voice_style('pf_dora'),speed=1.0,lang='pt-br')
    w,exact=words_timed(txt,tim,len(ref)/rsr)
    mp=dtw_map(mfcc(ref,rsr),mfcc(a,sr)); nref=len(mp)
    at=lambda s,side: mp[min(nref-1,max(0,int(round(s*100))))][side]/100
    words=[]; last=0
    for x,s,e in w:
        s2=max(last,at(s,0)); e2=max(s2+0.08,at(e,1)); words.append([x,round(t+s2,3),round(t+e2,3)]); last=e2
    sent.append(dict(sc=sc,t0=t,t1=t+len(a)/SR,exact=exact,words=words))
    audio.append(a.astype(np.float32)); t+=len(a)/SR; prev=sc
audio.append(np.zeros(int(2.4*SR),np.float32)); t+=2.4
y=np.concatenate(audio); sf.write('out/narracao.wav',y,SR)
scenes=[]
for s in sent:
    if not scenes or scenes[-1]['id']!=s['sc']: scenes.append(dict(id=s['sc'],t0=s['t0'],t1=s['t1']))
    else: scenes[-1]['t1']=s['t1']
# cada cena começa no meio da pausa anterior
for a,b in zip(scenes,scenes[1:]):
    m=(a['t1']+b['t0'])/2; a['t1']=m; b['t0']=m
scenes[0]['t0']=0; scenes[-1]['t1']=t
json.dump(dict(dur=round(t,3),scenes=scenes,sent=sent),open('out/tempo.json','w'),ensure_ascii=False,indent=0)
print('duracao %.1f s'%t, 'palavras alinhadas exatas:',sum(s['exact'] for s in sent),'/',len(sent))
for s in scenes: print('  %-7s %.2f-%.2f'%(s['id'],s['t0'],s['t1']))
# envelope por quadro (30 fps) para a boca
n=SR//30
env=np.array([np.sqrt(np.mean(y[i:i+int(1.6*n)]**2)) for i in range(0,len(y),n)])
env=np.clip(env/np.percentile(env[env>0.005],92),0,1)
sm=env.copy()
for i in range(1,len(sm)): sm[i]=0.65*env[i]+0.35*sm[i-1]
d=json.load(open('out/tempo.json')); d['env']=[round(float(v),3) for v in sm]
json.dump(d,open('out/tempo.json','w'),ensure_ascii=False); json.dump(d,open('scene/tempo.json','w'),ensure_ascii=False)
