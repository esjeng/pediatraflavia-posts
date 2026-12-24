"""Ajudantes para montar os roteiros (spec.json) de cada Reels."""
import json, os

def flavia(gestos=None, **kw):
    return dict(tipo='flavia', gestos=gestos or [[0, 'belly', 'belly'], [0.25, 'open', 'open']], **kw)

def placa(txt, t, y, estilo='branca', icone=None, size=None, **kw):
    d = dict(tipo='placa', txt=txt if isinstance(txt, list) else [txt], t=t, y=y, estilo=estilo, **kw)
    if icone: d['icone'] = icone
    if size: d['size'] = size
    return d

def rotulo(txt, t, pos, alvo=None, icone=None, **kw):
    d = dict(tipo='rotulo', txt=txt if isinstance(txt, list) else [txt], t=t, pos=pos, **kw)
    if alvo: d['alvo'] = alvo
    if icone: d['icone'] = icone
    return d

def titulo(txt, t=0, y=370, size=88, cor='#ffd166'):
    return dict(tipo='titulo', txt=txt, t=t, y=y, size=size, cor=cor)

def icone(nome, x, y, t=0.1, size=130, flutua=True):
    return dict(tipo='icone', nome=nome, x=x, y=y, t=t, size=size, flutua=flutua)

def lista(itens, y=330, **kw):
    """itens: (gatilho, icone, [linhas], 'ok'|'no'|'att'|None)"""
    return dict(tipo='lista', itens=[list(i) for i in itens], y=y, **kw)

def intro(bg, falas, linha1, sub, ic, cor='#ffd166', atores=None, extra=None, size=118):
    w = falas[0].split()
    return dict(bg=bg, cam='doutora', fala=falas,
                atores=atores or [flavia([[0, 'rest', 'rest'], [0.05, 'wave', 'rest'], [1.3, 'open', 'open'], ['fala1+2.4', 'point', 'belly']], nods=['fala1+1.2'], raise_=0.4)],
                overlay=[titulo(linha1, 0, 395, size, cor), placa(sub, 0.25, 515, 'contorno', size=50), icone(ic, 935, 250 if len(linha1) >= 8 else 300, 0.1)] + (extra or []))

def cena(bg, cam, falas, atores, overlay, **kw):
    return dict(bg=bg, cam=cam, fala=falas, atores=atores, overlay=overlay, **kw)

def alerta(bg, falas, linhas, extra=None, titulo_txt=('PROCURE', 'ATENDIMENTO'), quando=('procure', 'procure+0.18')):
    ov = [placa(linhas[0], 0.2, 355, 'branca', size=44)]
    ov += [dict(tipo='grande', txt=titulo_txt[0], t=quando[0], y=1085, size=122), dict(tipo='grande', txt=titulo_txt[1], t=quando[1], y=1210, size=104)]
    ov += (extra or [])
    return dict(bg=bg, cam='doutora_perto', fala=falas, overlay=ov,
                atores=[flavia([[0, 'belly', 'belly'], [0.25, 'open', 'open'], [quando[0] + '-0.15', 'point', 'belly'], ['fala2-0.1', 'point', 'stop']], worry=0.35, tilt=-0.04, nods=[quando[0]])])

def fim(bg='room'):
    return dict(tipo='final', bg=bg)

def salvar(vid, data, legenda, cenas, **kw):
    os.makedirs(f'scene/videos/{vid}', exist_ok=True)
    for c in cenas:
        for a in c.get('atores', []):
            if 'raise_' in a: a['raise'] = a.pop('raise_')
    json.dump(dict(id=vid, data=data, cenas=cenas, **kw), open(f'scene/videos/{vid}/spec.json', 'w'), ensure_ascii=False, indent=1)
    os.makedirs(f'out/{vid}', exist_ok=True)
    open(f'out/{vid}/legenda.txt', 'w').write(legenda.strip() + '\n\nCurta, compartilhe e siga @pediatraflavia para mais dicas 💗\n')
