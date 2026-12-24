"""Semana 3: 16 a 22/01/2027."""
from specs_base import *

def kid(acao='parado', pos=(0, 0, 0.1), rot=(0, 0, 0), escola=False, acc=None, **o):
    opts = dict(hair='short', shirt=0xffd166, shorts=0x5aa9e6, shoes=0xf0677a)
    opts.update(o)
    if escola: opts['school'] = True
    if acc: opts['acc'] = acc
    return dict(tipo='crianca', id='kid', acao=acao, pos=list(pos), rot=list(rot), opts=opts)
MENINA = dict(hair='pig', shirt=0xf5a5c7, shorts=0x2d3142, shoes=0xffffff, skin=0xc98a66, hairColor=0x1a100c, ribbon=0x8edce6)
CACHOS = dict(hair='curly', shirt=0x8fd07f, shorts=0x5aa9e6, shoes=0xf0677a, hairColor=0x2a1a10, skin=0xb97a55)
LOIRO = dict(hair='short', shirt=0xf0677a, shorts=0x2d3142, shoes=0x5aa9e6, hairColor=0xc08a4a, skin=0xf3c4a2)
def narradora(a=None, b=None):
    return [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly']] + ([[a, 'open', 'open']] if a else []) + ([[b, 'point', 'belly']] if b else []))]
def mae(gestos, pos, rot, **kw):
    return dict(tipo='mae', pos=list(pos), rot=list(rot), gestos=gestos, **kw)

# ---------------- 16/01 birra ----------------
salvar('0116', '2027-01-16', """😤 Birra: como lidar?
Mantenha a calma, proteja a criança, fale na altura dela e dê nome ao que ela sente. Depois que passar, acolha e converse. Nunca bata nem grite.
#pediatria #birra #primeirainfancia #parentalidade #maternidade""", [
    intro('room', ["Oi, mamãe e papai! Choro, grito e a criança jogada no chão: como lidar com a birra?"], 'BIRRA', 'Como lidar?', 'face-with-steam-from-nose'),
    cena('room', 'crianca', ["A birra é comum entre um e quatro anos.", "A criança ainda está aprendendo a lidar com a frustração, e fome e cansaço pioram tudo."],
         [kid('bravo', **LOIRO)],
         [titulo('É COMUM', 0.15, 330, 84),
          rotulo('Frustração', 'frustração', [850, 640], 'kid.testa', 'face-with-steam-from-nose'),
          rotulo('Fome', 'fome', [200, 620], None, 'bread'),
          rotulo('Cansaço', 'cansaço', [210, 1250], None, 'yawning-face')], handle=False, capY=1545),
    cena('room', 'lista', ["Mantenha a calma, e proteja a criança para ela não se machucar.", "Abaixe-se na altura dela e diga o que ela está sentindo.", "E não ceda só para o choro parar."],
         narradora('abaixe', 'ceda'),
         [lista([('mantenha', 'smiling-face', ['Mantenha a calma'], 'ok'),
                 ('proteja', 'shield', ['Proteja para não', 'se machucar'], 'ok'),
                 ('abaixe', 'people-hugging', ['Fale na altura', 'da criança'], 'ok'),
                 ('ceda', 'raised-hand', ['Não ceda só para', 'o choro parar'], 'no')])]),
    cena('room', 'familia', ["Quando passar, acolha com carinho e converse.", "Gritar ou bater não ajuda, e pode machucar."],
         [mae([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['gritar-0.1', 'stop', 'belly']], (-0.27, 0, 0.0), (0, 0.45, 0), sentado=True, lookDown=0.28),
          dict(tipo='banco', pos=[-0.3, 0, -0.05]),
          kid('calmo', pos=(0.2, 0, 0.2), rot=(0, -0.4, 0), **LOIRO)],
         [placa(['Acolha e converse'], 'acolha', 420, 'rosa', 'red-heart', size=56),
          placa(['Nunca bata nem grite'], 'gritar', 570, 'navy', 'prohibited', size=50)]),
    alerta('room', ["As birras são muito frequentes, violentas, ou continuam depois dos cinco anos?", "Converse com o pediatra."],
           [['Muito frequentes, violentas', 'ou após os 5 anos?']], titulo_txt=('CONVERSE COM', 'O PEDIATRA'), quando=('converse', 'converse+0.18')),
    fim(),
])

# ---------------- 17/01 brincar e se movimentar ----------------
salvar('0117', '2027-01-17', """⚽ Férias também são tempo de se mexer!
De 1 a 4 anos: pelo menos 3 horas de movimento ao longo do dia. A partir dos 5: pelo menos 1 hora de atividade mais intensa (OMS). Brincar junto vale ainda mais.
#pediatria #brincar #atividadefisica #ferias #maternidade""", [
    intro('park', ["Oi, mamãe e papai! Férias também são tempo de se mexer. Quanto movimento a criança precisa?"], 'BRINCAR', 'e se movimentar', 'soccer-ball'),
    cena('park', 'escolar', ["De um a quatro anos, pelo menos três horas de movimento ao longo do dia.", "A partir dos cinco, pelo menos uma hora por dia de atividade mais intensa."],
         [kid('pula', pos=(-0.12, 0, 0.05), **CACHOS), dict(tipo='bola', pos=[0.24, 0, 0.2])],
         [placa(['1 a 4 anos:', '3 horas por dia'], 'um', 420, 'rosa', 'stopwatch', size=54),
          placa(['5 anos ou mais:', '1 hora intensa'], 'partir', 610, 'navy', 'person-running', size=54)], handle=False),
    cena('park', 'lista', ["Vale correr, pular e dançar.", "Jogar bola e andar de bicicleta.", "Brincar ao ar livre.", "E trocar um pouco da tela por movimento."],
         narradora('jogar', 'trocar'),
         [lista([('correr', 'person-running', ['Correr, pular', 'e dançar'], 'ok'),
                 ('jogar', 'soccer-ball', ['Bola e bicicleta'], 'ok'),
                 ('livre', 'deciduous-tree', ['Brincar ao ar livre'], 'ok'),
                 ('trocar', 'mobile-phone', ['Menos tela,', 'mais movimento'], 'ok')])]),
    cena('room', 'bebe', ["Com o bebê, coloque um pouco de barriga para baixo, várias vezes ao dia,", "sempre acordado e com um adulto olhando."],
         [dict(tipo='bebe', id='kid', acao='feliz', pos=[0, 0, 0.1])],
         [titulo('E O BEBÊ?', 0.1, 310, 80),
          placa(['Tempo de bruços'], 'barriga', 430, 'rosa', 'baby', size=54),
          placa(['Acordado e vigiado'], 'acordado', 560, 'branca', 'eyes', size=50)], handle=False, capY=1575),
    cena('room', 'doutora_perto', ["E o melhor: brincar junto fortalece o vínculo. Que tal começar hoje?"],
         [flavia([[0, 'belly', 'belly'], [0.15, 'open', 'open'], ['tal', 'point', 'belly']], raise_=0.3, nods=['hoje'])],
         [placa(['Brinque junto!'], 'brincar', 420, 'rosa', 'people-hugging', size=62)]),
    fim(),
])

# ---------------- 18/01 sono antes das aulas ----------------
salvar('0118', '2027-01-18', """😴 Volta às aulas chegando: hora de ajustar o sono.
Comece 1 a 2 semanas antes, antecipando o horário aos poucos. 3 a 5 anos: 10 a 13 horas. 6 a 12 anos: 9 a 12 horas. Telas desligadas 1 hora antes de dormir.
#pediatria #sono #voltaasaulas #rotina #maternidade""", [
    intro('bedroom', ["Oi, mamãe e papai! As aulas estão chegando. Que tal ajustar o sono da criança antes?"], 'SONO', 'antes das aulas', 'sleeping-face'),
    cena('bedroom', 'cama', ["De três a cinco anos, o ideal é dormir de dez até treze horas.", "Dos seis aos doze anos, de nove até doze horas."],
         [dict(tipo='cama', pos=[0.1, 0, 0.0]), dict(tipo='crianca', id='kid', acao='dorme', pos=[0.54, 0.38, 0.05], rot=[0, 0, 1.5708], opts=MENINA)],
         [placa(['3 a 5 anos:', '10 a 13 horas'], 'três', 420, 'rosa', 'crescent-moon', size=56),
          placa(['6 a 12 anos:', '9 a 12 horas'], 'seis', 620, 'navy', 'zzz', size=56)], handle=False),
    cena('bedroom', 'lista', ["Antecipe o horário de dormir aos poucos, uns quinze minutos a cada poucos dias.", "Repita a mesma rotina: banho, dentes e história.", "Desligue as telas uma hora antes,", "e deixe o quarto escuro e silencioso."],
         narradora('repita', 'desligue'),
         [lista([('antecipe', 'alarm-clock', ['Antecipar o horário', 'aos poucos'], 'ok'),
                 ('repita', 'books', ['Banho, dentes', 'e história'], 'ok'),
                 ('desligue', 'mobile-phone', ['Sem telas 1 hora', 'antes de dormir'], 'no'),
                 ('escuro', 'crescent-moon', ['Quarto escuro', 'e silencioso'], 'ok')])]),
    cena('bedroom', 'doutora_perto', ["Começando uma ou duas semanas antes, o primeiro dia de aula fica bem mais leve."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'open', 'open'], ['primeiro', 'point', 'belly']], raise_=0.3, nods=['leve'])],
         [placa(['Comece 1 a 2 semanas antes'], 'começando', 420, 'rosa', 'calendar', size=50)]),
    alerta('bedroom', ["Ronco frequente, pausas na respiração ou muito sono durante o dia?", "Converse com o pediatra."],
           [['Ronco, pausas na respiração', 'ou sono durante o dia?']], titulo_txt=('CONVERSE COM', 'O PEDIATRA'), quando=('converse', 'converse+0.18')),
    fim(),
])

# ---------------- 19/01 adaptação escolar ----------------
salvar('0119', '2027-01-19', """🎒 Primeiro dia na escola e o coração apertado?
Fale da escola de forma positiva, visite antes, faça despedidas curtas e com carinho, sem sair escondido, e chegue no horário combinado. Sofrimento que não melhora merece conversa com a escola e o pediatra.
#pediatria #adaptacaoescolar #voltaasaulas #primeirainfancia #maternidade""", [
    intro('school', ["Oi, mamãe e papai! Primeiro dia na escola e o coração apertado? Vamos facilitar a adaptação."], 'ADAPTAÇÃO', 'na escola', 'school'),
    cena('school', 'familia', ["Antes de começar, fale da escola de um jeito positivo e, se puder, visitem juntos o local."],
         [mae([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['visitem', 'point', 'belly']], (-0.27, 0, 0.0), (0, 0.45, 0), sentado=True, lookDown=0.2),
          dict(tipo='banco', pos=[-0.3, 0, -0.05]),
          kid('acena', pos=(0.2, 0, 0.2), rot=(0, -0.2, 0), escola=True, acc=['backpack'], **LOIRO)],
         [placa(['Fale bem da escola'], 'fale', 420, 'rosa', 'smiling-face', size=54),
          placa(['Visitem antes'], 'visitem', 560, 'branca', 'school', size=50)]),
    cena('school', 'lista', ["Na hora de ir, faça uma despedida curta e com carinho, sem sair escondido.", "Diga quem vai buscar, e quando.", "Um objeto de apego pode ajudar.", "E chegue no horário combinado."],
         narradora('diga', 'chegue'),
         [lista([('despedida', 'red-heart', ['Despedida curta', 'e com carinho'], 'ok'),
                 ('escondido', 'prohibited', ['Não sair escondido'], 'no'),
                 ('diga', 'loudspeaker', ['Dizer quem busca', 'e quando'], 'ok'),
                 ('apego', 'teddy-bear', ['Objeto de apego'], 'ok'),
                 ('chegue', 'alarm-clock', ['Chegar no horário'], 'ok')], y=300, h=130, gap=16)]),
    cena('school', 'crianca_inteira', ["Um pouco de choro nos primeiros dias é esperado.", "Cada criança tem o seu tempo, e a sua segurança ajuda muito."],
         [kid('triste', escola=True, acc=['backpack'], **MENINA)],
         [dict(placa(['Choro nos primeiros dias', 'é esperado'], 'choro', 1270, 'contorno', 'crying-face', size=46), ate='cada'),
          placa(['Cada um no seu tempo'], 'cada', 1290, 'rosa', 'hourglass-done', size=54)]),
    alerta('school', ["Sofrimento que não melhora com as semanas, ou mudanças no sono e no apetite?", "Converse com a escola e com o pediatra."],
           [['Não melhora, ou mudou', 'o sono e o apetite?']], titulo_txt=('CONVERSE COM', 'O PEDIATRA'), quando=('converse', 'converse+0.18')),
    fim(),
])

# ---------------- 20/01 vacinas ----------------
salvar('0120', '2027-01-20', """💉 Antes das aulas, confira a caderneta de vacinação.
Leve ao posto: vacinas atrasadas podem ser colocadas em dia, de graça pelo SUS. Atenção aos reforços dos 4 anos e à vacina contra o HPV, dos 9 aos 14 anos, para meninas e meninos.
#pediatria #vacinas #voltaasaulas #sus #maternidade""", [
    intro('room', ["Oi, mamãe e papai! Antes de as aulas começarem, você já conferiu a caderneta de vacinação?"], 'VACINAS', 'em dia?', 'syringe'),
    cena('room', 'lista', ["Leve a caderneta ao posto de saúde.", "Vacinas atrasadas podem ser colocadas em dia.", "E no SUS elas são de graça."],
         narradora('atrasadas', 'graça'),
         [lista([('caderneta', 'memo', ['Levar a caderneta', 'ao posto'], 'ok'),
                 ('atrasadas', 'spiral-calendar', ['Atrasadas podem', 'ser atualizadas'], 'ok'),
                 ('graça', 'hospital', ['De graça no SUS'], 'ok')], y=360, h=190)]),
    cena('room', 'escolar', ["Aos quatro anos há reforços importantes.", "E dos nove aos quatorze anos, não esqueça a vacina contra o HPV, para meninas e meninos."],
         [kid('feliz', pos=(-0.2, 0, 0.1), **CACHOS),
          dict(tipo='crianca', id='kid2', acao='acena', pos=[0.2, 0, 0.0], opts=dict(MENINA, school=True))],
         [placa(['4 anos: reforços'], 'quatro', 420, 'rosa', 'shield', size=58),
          placa(['9 a 14 anos: HPV', 'meninas e meninos'], 'nove', 580, 'navy', 'syringe', size=50)], handle=False),
    cena('room', 'doutora_perto', ["Vacina protege a criança, a família e os colegas da escola.", "Em caso de dúvida, fale com o pediatra."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'open', 'open'], ['dúvida', 'point', 'belly']], raise_=0.3, nods=['protege', 'pediatra'])],
         [placa(['Protege você e os colegas'], 'protege', 420, 'rosa', 'shield', size=48),
          placa(['Dúvidas? Fale com o pediatra'], 'dúvida', 1250, 'navy', 'stethoscope', size=44)]),
    fim(),
])

# ---------------- 21/01 consulta antes das aulas ----------------
salvar('0121', '2027-01-21', """🩺 Volta às aulas: que tal um check-up?
Crescimento, desenvolvimento, vacinas, visão, audição, sono, alimentação e telas. Se a criança tem alergia, asma ou usa remédio, leve um plano por escrito para a escola.
#pediatria #checkup #voltaasaulas #saudeinfantil #maternidade""", [
    intro('room', ["Oi, mamãe e papai! Antes das aulas, vale uma visita ao pediatra. O que a gente avalia?"], 'CHECK-UP', 'de volta às aulas', 'stethoscope'),
    cena('room', 'familia', ["Na consulta, acompanhamos o crescimento e o desenvolvimento da criança."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'present', 'belly'], ['desenvolvimento', 'open', 'open']], pos=[-0.24, 0, -0.05], rot=[0, 0.4, 0]),
          kid('acena', pos=(0.22, 0, 0.25), rot=(0, -0.25, 0), **MENINA)],
         [placa(['Crescimento e', 'desenvolvimento'], 'crescimento', 390, 'rosa', 'seedling', size=54)]),
    cena('room', 'lista', ["Conferimos peso e altura, vacinas, visão e audição.", "E conversamos sobre sono, alimentação e uso de telas."],
         narradora('conversamos'),
         [lista([('peso', 'balance-scale', ['Peso e altura'], 'ok'),
                 ('vacinas', 'syringe', ['Vacinas'], 'ok'),
                 ('visão', 'eyes', ['Visão e audição'], 'ok'),
                 ('sono', 'sleeping-face', ['Sono'], 'ok'),
                 ('alimentação', 'red-apple', ['Alimentação e telas'], 'ok')], y=300, h=130, gap=16)]),
    cena('room', 'doutora_perto', ["A criança tem alguma alergia, tem asma, ou toma algum remédio?", "Avise a escola e leve as orientações por escrito."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'open', 'open'], ['avise', 'point', 'belly']], worry=0.2, nods=['escrito'])],
         [placa(['Alergia, asma ou remédio?'], 'alergia', 420, 'contorno', 'warning', size=48),
          placa(['Avise a escola, por escrito'], 'avise', 1250, 'rosa', 'memo', size=48)]),
    fim(),
])

# ---------------- 22/01 visão ----------------
salvar('0122', '2027-01-22', """👀 Atenção à visão antes das aulas!
Chegar muito perto da TV, apertar os olhos, dor de cabeça ou dificuldade para ver o quadro pedem avaliação. O teste do olhinho não substitui o exame oftalmológico.
#pediatria #visao #oftalmologia #voltaasaulas #maternidade""", [
    intro('room', ["Oi, mamãe e papai! A criança chega muito perto da TV? Pode ser hora de olhar a visão."], 'VISÃO', 'Atenção aos sinais', 'eyes'),
    cena('room', 'rosto', ["Fique atento se ela aperta os olhos, reclama de dor de cabeça", "ou não enxerga bem o quadro."],
         [kid('coca_olho', **CACHOS)],
         [titulo('SINAIS', 0.15, 330, 84),
          rotulo(['Aperta', 'os olhos'], 'aperta', [860, 640], 'kid.olho', 'eye'),
          rotulo(['Dor de', 'cabeça'], 'dor', [200, 640], 'kid.testa', 'face-with-head-bandage'),
          rotulo(['Não vê', 'o quadro'], 'quadro', [215, 1280], None, 'school')], handle=False, capY=1545),
    cena('room', 'lista', ["O teste do olhinho é feito na maternidade e repetido nas consultas.", "Mas ele não substitui o exame com o oftalmologista, indicado entre seis meses e um ano.", "Depois, novas avaliações antes da alfabetização."],
         narradora('substitui', 'depois'),
         [lista([('teste', 'eye', ['Teste do olhinho', 'na maternidade'], 'ok'),
                 ('substitui', 'stethoscope', ['Oftalmologista entre', '6 meses e 1 ano'], 'ok'),
                 ('depois', 'school', ['Nova avaliação antes', 'da alfabetização'], 'ok')], y=360, h=190)]),
    cena('park', 'escolar', ["E brincar ao ar livre todos os dias também ajuda a proteger os olhos."],
         [kid('pula', pos=(-0.1, 0, 0.05), **CACHOS), dict(tipo='bola', pos=[0.24, 0, 0.2])],
         [placa(['Brincar ao ar livre', 'protege os olhos'], 'brincar', 420, 'rosa', 'sun', size=52)], handle=False),
    alerta('room', ["Um olho desviado depois dos seis meses, mancha branca na pupila, ou dor?", "Procure um oftalmologista."],
           [['Olho desviado, mancha branca', 'na pupila ou dor?']]),
    fim(),
])
print('semana 3 ok')
