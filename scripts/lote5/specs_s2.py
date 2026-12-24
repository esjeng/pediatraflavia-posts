"""Semana 2: 09 a 15/01/2027."""
from specs_base import *

G = dict(tipo='crianca', id='kid', opts=dict(hair='pig', shirt=0xf5a5c7, shorts=0x2d3142, shoes=0xffffff, skin=0xc98a66, hairColor=0x1a100c, ribbon=0x8edce6))
B = dict(tipo='crianca', id='kid', opts=dict(hair='curly', shirt=0x8fd07f, shorts=0x5aa9e6, shoes=0xf0677a, hairColor=0x2a1a10, skin=0xb97a55))
L = dict(tipo='crianca', id='kid', opts=dict(hair='short', shirt=0xf0677a, shorts=0x2d3142, shoes=0x5aa9e6, hairColor=0xc08a4a, skin=0xf3c4a2))
LISTA_G = lambda a, b=None: [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly']] + ([[a, 'open', 'open']] if a else []) + ([[b, 'point', 'belly']] if b else []))]

# ---------------- 09/01 assadura ----------------
salvar('0109', '2027-01-09', """🍑 Calor e fralda: como evitar a assadura?
Troque a fralda logo, limpe sem esfregar, seque bem as dobrinhas e deixe arejar. Não melhorou em 3 dias, ou tem bolinhas, feridas ou febre? Procure o pediatra.
#pediatria #assadura #bebe #verao #maternidade""", [
    intro('room', ["Oi, mamãe e papai! No calor, a assadura aparece mais. Vamos cuidar do bumbum do bebê?"], 'ASSADURA', 'no calor', 'hot-face'),
    cena('room', 'bebe', ["O calor, a umidade e o contato com xixi e cocô irritam a pele delicada."],
         [dict(tipo='bebe', acao='alerta', pos=[0, 0, 0.1])],
         [titulo('POR QUÊ?', 0.1, 340, 84),
          rotulo('Calor', 'calor', [200, 600], None, 'sun'),
          rotulo('Umidade', 'umidade', [870, 640], None, 'sweat-droplets'),
          rotulo('Xixi e cocô', 'xixi', [250, 1330], 'kid.fralda', 'droplet')], handle=False, capY=1575),
    cena('room', 'lista', ["Troque a fralda sempre que estiver suja,", "limpe com algodão e água, sem esfregar, e seque bem as dobrinhas.", "Use o creme de barreira indicado pelo pediatra, e deixe o bumbum arejar."],
         LISTA_G('limpe', 'creme'),
         [lista([('troque', 'baby', ['Trocar a fralda logo'], 'ok'),
                 ('limpe', 'droplet', ['Água e algodão,', 'sem esfregar'], 'ok'),
                 ('creme', 'lotion-bottle', ['Creme de barreira'], 'ok'),
                 ('arejar', 'sparkles', ['Deixar arejar'], 'ok')])]),
    alerta('room', ["Se não melhorar em três dias, ou tiver bolinhas, feridas ou febre,", "procure o pediatra."],
           [['Não melhorou em 3 dias?', 'Bolinhas, feridas ou febre?']], titulo_txt=('PROCURE O', 'PEDIATRA'), quando=('bolinhas', 'bolinhas+0.2')),
    fim(),
])
# o bebê sentado é o "kid" desta história
import json
s = json.load(open('scene/videos/0109/spec.json')); s['cenas'][1]['atores'][0]['id'] = 'kid'; json.dump(s, open('scene/videos/0109/spec.json', 'w'), ensure_ascii=False, indent=1)

# ---------------- 10/01 micose ----------------
salvar('0110', '2027-01-10', """🦶 Calor, praia e piscina: é época de micose.
Seque bem o corpo, troque a roupa molhada, não compartilhe toalhas e calçados e use chinelo em banheiros coletivos. Nada de pomada por conta própria.
#pediatria #micose #verao #pele #maternidade""", [
    intro('bathroom', ["Oi, mamãe e papai! Praia, piscina e calor: é época de micose. Vamos prevenir?"], 'MICOSE', 'Como prevenir', 'magnifying-glass-tilted-left'),
    cena('bathroom', 'crianca_inteira', ["Os fungos adoram lugar quente e úmido: entre os dedos, nas virilhas e nas dobrinhas."],
         [dict(B, acao='parado', pos=[0, 0, 0.1])],
         [titulo('ONDE OLHAR', 0.1, 330, 84),
          rotulo(['Entre os', 'dedos'], 'dedos', [220, 1270], 'kid.pe', 'footprints'),
          rotulo('Virilhas', 'virilhas', [870, 1100], 'kid.barriga', 'magnifying-glass-tilted-left'),
          rotulo('Dobrinhas', 'dobrinhas', [210, 800], 'kid.braco', 'sweat-droplets')], handle=False, capY=1545),
    cena('bathroom', 'lista', ["Seque bem o corpo depois do banho e da piscina.", "Troque logo a roupa molhada.", "Não compartilhe toalhas nem calçados.", "E use chinelo em banheiros e vestiários."],
         LISTA_G('compartilhe', 'chinelo'),
         [lista([('seque', 'bathtub', ['Secar bem', 'o corpo'], 'ok'),
                 ('troque', 't-shirt', ['Trocar a roupa', 'molhada'], 'ok'),
                 ('compartilhe', 'running-shoe', ['Não dividir toalha', 'nem calçado'], 'no'),
                 ('chinelo', 'footprints', ['Chinelo no banheiro', 'coletivo'], 'ok')])]),
    cena('bathroom', 'doutora_perto', ["Manchas que coçam, descamam ou aumentam? Mostre ao pediatra.", "Nada de pomada por conta própria."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['mostre', 'point', 'belly'], ['nada', 'belly', 'stop']], worry=0.25, nods=['pediatra'])],
         [placa(['Coça, descama', 'ou aumenta?'], 'coçam', 420, 'contorno', 'eyes'),
          placa(['Mostre ao pediatra'], 'mostre', 1150, 'rosa', 'stethoscope', size=54),
          placa(['Sem pomada por conta própria'], 'nada', 1300, 'navy', 'prohibited', size=46)]),
    fim(),
])

# ---------------- 11/01 escorpião ----------------
salvar('0111', '2027-01-11', """🦂 Picada de escorpião em criança é emergência!
Procure atendimento imediatamente (SAMU 192). Lave com água e sabão. Não faça torniquete, não corte, não sugue. Para prevenir: vede ralos, afaste o berço da parede e sacuda os calçados.
#pediatria #escorpiao #primeirossocorros #segurancainfantil #maternidade""", [
    intro('night', ["Oi, mamãe e papai! Picada de escorpião em criança é emergência. Saiba o que fazer!"], 'ESCORPIÃO', 'É emergência!', 'scorpion'),
    cena('night', 'chao', ["Procure atendimento imediatamente, mesmo que pareça leve.", "As crianças correm mais risco. Ligue para o SAMU, no 192."],
         [dict(tipo='escorpiao', pos=[0.0, 0, 0.1], rot=[0, 0.7, 0], escala=1.35, balanca=0.002)],
         [placa(['Vá ao serviço de saúde', 'IMEDIATAMENTE'], 'procure', 420, 'vermelha', 'hospital'),
          placa(['Crianças correm mais risco'], 'risco', 590, 'branca', 'warning', size=46),
          placa(['SAMU 192'], 'ligue', 1260, 'navy', 'ambulance', size=64)]),
    cena('night', 'lista', ["Lave o local com água e sabão.", "Não faça torniquete, não corte, e não tente sugar o veneno.", "E não passe pomadas nem receitas caseiras."],
         LISTA_G('torniquete', 'pomadas'),
         [lista([('lave', 'soap', ['Lavar com água', 'e sabão'], 'ok'),
                 ('torniquete', 'prohibited', ['Sem torniquete'], 'no'),
                 ('corte', 'scissors', ['Não cortar', 'nem sugar'], 'no'),
                 ('pomadas', 'lotion-bottle', ['Sem pomadas', 'ou receitas caseiras'], 'no')])]),
    alerta('night', ["A criança está suando muito, vomitando, agitada ou tremendo?", "São sinais de gravidade. Não espere!"],
           [['Suor, vômitos, agitação ou tremores?']], titulo_txt=('SINAIS DE', 'GRAVIDADE'), quando=('gravidade', 'gravidade+0.2'),
           extra=[placa('Não espere!', 'espere', 1345, 'navy', 'warning', size=56)]),
    cena('room', 'chao', ["Para prevenir: vede os ralos, deixe o berço longe da parede", "e sacuda os calçados antes de calçar."],
         [dict(tipo='tenis', pos=[0.03, 0.05, 0.16], rot=[0, -0.7, 0], escala=0.82, treme=0.0), dict(tipo='escorpiao', id='esc2', pos=[-0.13, 0, 0.36], rot=[0, 2.4, 0], escala=0.6, de='sacuda')],
         [titulo('PREVINA', 0.1, 340, 86),
          placa(['Vede os ralos'], 'vede', 465, 'branca', 'shower', size=50),
          placa(['Berço longe da parede'], 'berço', 595, 'branca', 'bed', size=46),
          placa(['Sacuda os calçados'], 'sacuda', 725, 'rosa', 'running-shoe', size=50)]),
    fim(),
])

# ---------------- 12/01 mordida de cachorro ----------------
salvar('0112', '2027-01-12', """🐶 Criança e cachorro: diversão com cuidado.
Não mexer em cão comendo ou dormindo, e nunca deixar bebê sozinho com o animal. Mordeu? Lave com água e sabão por 15 minutos e procure um serviço de saúde para avaliar as vacinas.
#pediatria #mordida #pets #primeirossocorros #maternidade""", [
    intro('park', ["Oi, mamãe e papai! Criança e cachorro: como brincar com segurança?"], 'MORDIDA', 'de cachorro', 'dog'),
    cena('park', 'crianca_inteira', ["Ensine a não mexer no cachorro que está comendo, dormindo ou com filhotes.", "E nunca deixe um bebê ou criança pequena sozinhos com o animal."],
         [dict(L, acao='parado', pos=[-0.2, 0, 0.05], rot=[0, 0.2, 0]), dict(tipo='cao', pos=[0.24, 0, 0.1], rot=[0, -0.45, 0], escala=0.9)],
         [dict(placa(['Não mexer se estiver', 'comendo ou dormindo'], 'ensine', 390, 'rosa', 'raised-hand'), ate='nunca'),
          dict(placa(['ou com filhotes'], 'filhotes', 540, 'branca', 'paw-prints', size=44), ate='nunca'),
          placa(['Nunca sozinhos!'], 'nunca', 420, 'navy', 'eyes', size=60)], handle=False),
    cena('park', 'lista', ["Se houver mordida, lave bem com água e sabão por 15 minutos.", "Procure um serviço de saúde, para avaliar as vacinas contra raiva e tétano.", "E, se for possível, observe o animal por 10 dias."],
         LISTA_G('procure', 'observe'),
         [lista([('lave', 'soap', ['Água e sabão', 'por 15 minutos'], 'ok'),
                 ('procure', 'hospital', ['Ir ao serviço', 'de saúde'], 'ok'),
                 ('vacinas', 'syringe', ['Avaliar vacinas:', 'raiva e tétano'], 'ok'),
                 ('observe', 'dog', ['Observar o animal', 'por 10 dias'], 'ok')])]),
    alerta('park', ["Mordida no rosto, nas mãos ou profunda", "precisa de atendimento na hora."],
           [['Rosto, mãos ou mordida profunda?']], quando=('atendimento', 'atendimento+0.2')),
    fim(),
])

# ---------------- 13/01 quedas de janelas e sacadas ----------------
salvar('0113', '2027-01-13', """🪟 Nas férias, atenção redobrada às janelas e sacadas!
Redes de proteção ou grades, móveis longe das janelas e travas. Tela contra mosquito não segura criança. Bateu a cabeça e vomitou, ficou sonolento ou estranho? Procure atendimento.
#pediatria #prevencaodeacidentes #ferias #segurancainfantil #maternidade""", [
    intro('sala', ["Oi, mamãe e papai! Nas férias, com a criança mais em casa, atenção às janelas e sacadas!"], 'QUEDAS', 'Janelas e sacadas', 'window'),
    cena('sala', 'escolar', ["Instale redes de proteção ou grades em todas as janelas e sacadas."],
         [dict(tipo='janela', pos=[0.1, 0.78, -0.55], escala=1.05), dict(G, acao='parado', pos=[-0.24, 0, 0.0], rot=[0, 0.35, 0])],
         [placa(['Rede de proteção', 'ou grade'], 'redes', 400, 'rosa', 'shield'),
          placa(['Em TODAS as janelas'], 'todas', 560, 'branca', 'window', size=46)], handle=False),
    cena('sala', 'lista', ["Tire camas, cadeiras e sofás de perto das janelas.", "Use travas, para a janela abrir só um pouco.", "E atenção: tela contra mosquito não segura a criança!"],
         LISTA_G('travas', 'tela'),
         [lista([('camas', 'chair', ['Móveis longe', 'das janelas'], 'ok'),
                 ('travas', 'locked', ['Travas nas janelas'], 'ok'),
                 ('tela', 'mosquito', ['Tela de mosquito', 'NÃO protege'], 'no')], y=360, h=190)]),
    alerta('sala', ["Caiu e bateu a cabeça? Vômito, sonolência ou comportamento estranho", "pedem atendimento na hora."],
           [['Bateu a cabeça?', 'Vômito, sono ou comportamento estranho?']], quando=('atendimento', 'atendimento+0.2')),
    fim(),
])

# ---------------- 14/01 queimadura na cozinha ----------------
salvar('0114', '2027-01-14', """🔥 Cozinha e criança: atenção às queimaduras.
Use as bocas de trás, vire o cabo das panelas para dentro. Queimou? Água corrente fria por vários minutos. Nada de gelo, pasta de dente ou manteiga.
#pediatria #queimadura #primeirossocorros #segurancainfantil #maternidade""", [
    intro('kitchen', ["Oi, mamãe e papai! A cozinha é um dos lugares com mais risco de queimadura para as crianças."], 'QUEIMADURA', 'na cozinha', 'fire'),
    cena('kitchen', 'escolar', ["Cozinhe nas bocas de trás, vire o cabo das panelas para dentro,", "e nunca segure líquidos quentes com a criança no colo."],
         [dict(L, acao='maos', pos=[0.05, 0, -0.35], rot=[0, 0.3, 0])],
         [dict(placa(['Bocas de trás', 'do fogão'], 'bocas', 400, 'rosa', 'cooking'), ate='nunca'),
          dict(placa(['Cabo para dentro'], 'cabo', 560, 'branca', 'shield', size=48), ate='nunca'),
          placa(['Nada de bebida quente', 'com criança no colo'], 'nunca', 420, 'navy', 'hot-beverage', size=46)], handle=False),
    cena('kitchen', 'lista', ["Se queimar, deixe a área em água corrente fria por vários minutos.", "Nada de gelo, pasta de dente ou manteiga.", "Depois, cubra com um pano limpo."],
         LISTA_G('nada', 'cubra'),
         [lista([('água', 'shower', ['Água corrente fria', 'por vários minutos'], 'ok'),
                 ('gelo', 'prohibited', ['Sem gelo'], 'no'),
                 ('pasta', 'cross-mark', ['Sem pasta de dente', 'ou manteiga'], 'no'),
                 ('cubra', 'adhesive-bandage', ['Cobrir com', 'pano limpo'], 'ok')])]),
    alerta('kitchen', ["Queimadura grande, com bolhas, no rosto, nas mãos ou nos genitais?", "Procure atendimento."],
           [['Grande, com bolhas?', 'No rosto, mãos ou genitais?']]),
    fim(),
])

# ---------------- 15/01 capacete ----------------
salvar('0115', '2027-01-15', """🚲 Bicicleta e patinete nas férias: capacete sempre!
Do tamanho certo, bem ajustado e afivelado. Pedalar em local seguro, longe dos carros. Bateu a cabeça e desmaiou, vomitou ou ficou muito sonolento? Procure atendimento.
#pediatria #capacete #ferias #segurancainfantil #maternidade""", [
    intro('park', ["Oi, mamãe e papai! Bicicleta e patinete nas férias? O capacete é indispensável!"], 'CAPACETE', 'Bike e patinete', 'bicycle'),
    cena('park', 'escolar', ["Ele protege a cabeça, e precisa ser do tamanho certo, bem ajustado e afivelado."],
         [dict(tipo='crianca', id='kid', acao='feliz', pos=[-0.17, 0, -0.12], opts=dict(hair='short', shirt=0xffd166, shorts=0x5aa9e6, shoes=0xf0677a, school=True, acc=['helmet'])),
          dict(tipo='bike', pos=[0.17, 0, 0.18], escala=0.95)],
         [placa(['Tamanho certo'], 'tamanho', 390, 'rosa', 'check-mark-button', size=54),
          placa(['Ajustado e afivelado'], 'ajustado', 530, 'branca', 'locked', size=48),
          rotulo('Capacete', 'protege', [850, 700], 'kid.topo', 'rescue-workers-helmet')], handle=False),
    cena('park', 'lista', ["Joelheiras e cotoveleiras também ajudam.", "Pedale só em lugares seguros, longe dos carros.", "Seja o exemplo, e use capacete também."],
         LISTA_G('pedale', 'exemplo'),
         [lista([('joelheiras', 'shield', ['Joelheiras e', 'cotoveleiras'], 'ok'),
                 ('lugares', 'deciduous-tree', ['Local seguro,', 'longe dos carros'], 'ok'),
                 ('exemplo', 'people-hugging', ['Seja o exemplo'], 'ok')], y=360, h=190)]),
    alerta('park', ["Bateu a cabeça e desmaiou, vomitou ou ficou muito sonolento?", "Procure atendimento."],
           [['Desmaio, vômito ou', 'muito sono após a batida?']]),
    fim(),
])
print('semana 2 ok')
