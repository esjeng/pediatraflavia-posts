"""Semana 1: 03 a 08/01/2027."""
from specs_base import *

K1 = dict(tipo='crianca', id='kid', opts=dict(hair='pig', shirt=0xffd166, shorts=0x5aa9e6))
K2 = dict(tipo='crianca', id='kid', opts=dict(hair='short', shirt=0x8edce6, shorts=0x2d3142, shoes=0x5aa9e6, skin=0xd99a74, hairColor=0x1f1410))

# ---------------- 03/01 insolação ----------------
salvar('0103', '2027-01-03', """☀️ Insolação: você sabe reconhecer?
Pele quente e vermelha, dor de cabeça, tontura, enjoo e cansaço fora do normal são sinais de alerta. Leve para a sombra, refresque e ofereça líquidos conforme a idade. Confusão, desmaio ou convulsão: ligue 192.
#pediatria #insolacao #verao #cuidadoinfantil #maternidade""", [
    intro('beach', ["Oi, mamãe e papai! Dia de sol forte pede atenção: você sabe reconhecer uma insolação?"], 'INSOLAÇÃO', 'Saiba reconhecer', 'hot-face'),
    cena('beach', 'crianca', ["Atenção aos sinais: a pele fica bem quente e vermelha, com dor de cabeça,", "tontura, ânsia de vômito e um cansaço fora do normal."],
         [dict(K1, acao='calor', pos=[0, 0, 0.1])],
         [titulo('SINAIS', 0.15, 330, 84),
          rotulo(['Pele quente', 'e vermelha'], 'pele', [200, 640], 'kid.bochecha_e', 'hot-face'),
          rotulo(['Dor de', 'cabeça'], 'dor', [880, 610], 'kid.testa', 'face-with-head-bandage'),
          rotulo('Tontura', 'tontura', [880, 990], 'kid.olho', 'sparkles'),
          rotulo(['Ânsia de', 'vômito'], 'ânsia', [190, 1190], 'kid.barriga', 'nauseated-face'),
          rotulo(['Cansaço fora', 'do normal'], 'cansaço', [830, 1330], None, 'yawning-face'),
          dict(tipo='flutua', nome='sweat-droplets', alvo='kid.testa', t=0.6, n=3, raio=170, cai=True, alt=190, size=58)], handle=False, capY=1545),
    cena('beach', 'lista', ["Leve a criança para a sombra e tire o excesso de roupa.", "Refresque com água fresca e ofereça o peito ou água, conforme a idade."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly'], ['refresque', 'open', 'open']])],
         [lista([('leve', 'umbrella-on-ground', ['Leve para a sombra'], 'ok'),
                 ('tire', 't-shirt', ['Tire o excesso', 'de roupa'], 'ok'),
                 ('refresque', 'shower', ['Refresque com', 'água fresca'], 'ok'),
                 ('ofereça', 'glass-of-milk', ['Ofereça líquidos', 'conforme a idade'], 'ok')])]),
    alerta('beach', ["Confusão, desmaio ou convulsão são emergência!", "Procure atendimento: ligue para o SAMU, no 192."],
           [['Confusão, desmaio ou convulsão']],
           extra=[placa('SAMU 192', '192', 1345, 'navy', 'ambulance', size=58)]),
    cena('park', 'doutora', ["E para prevenir: evite o sol das dez da manhã às quatro da tarde, com roupas leves, chapéu e muita hidratação."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'point', 'belly'], ['roupas', 'open', 'open']], nods=['hidratação'])],
         [titulo('PREVINA', 0.1, 345, 90),
          placa(['Evite o sol', 'das 10h às 16h'], 'evite', 505, 'rosa', 'sun'),
          rotulo('Roupas leves', 'roupas', [215, 700], None, 't-shirt'),
          rotulo('Chapéu', 'chapéu', [880, 700], None, 'womans-hat'),
          rotulo('Hidratação', 'hidratação', [850, 860], None, 'droplet')]),
    fim(),
])

# ---------------- 04/01 criança sozinha no carro ----------------
salvar('0104', '2027-01-04', """🚗 Nunca deixe a criança sozinha no carro. Nem por um minutinho!
O carro esquenta muito rápido, mesmo na sombra e com o vidro um pouco aberto. Olhe sempre o banco de trás antes de sair.
#pediatria #segurancainfantil #verao #prevencao #maternidade""", [
    intro('park', ["Oi, mamãe e papai! Nunca deixe uma criança sozinha no carro. Nem por um minutinho!"], 'NO CARRO', 'Nunca sozinha!', 'automobile', size=124),
    cena('park', 'carro', ["Dentro do carro a temperatura sobe muito rápido, mesmo na sombra e com o vidro um pouco aberto.", "E a criança pequena esquenta bem mais depressa que o adulto."],
         [dict(tipo='carro'), dict(tipo='crianca', id='kid', pos=[0.19, 0.04, -0.02], escala=0.74, semPernas=True, acao='calor', opts=dict(hair='pig', shirt=0xffd166))],
         [placa(['Esquenta muito rápido!'], 'temperatura', 420, 'vermelha', 'thermometer', size=54),
          placa(['Mesmo na sombra'], 'sombra', 565, 'branca', 'cloud', size=46),
          placa(['e com o vidro aberto'], 'vidro', 690, 'branca', 'window', size=46),
          dict(tipo='termometro', t='temperatura', dur=4.5, x=940, y=1010),
          dict(tipo='flutua', nome='sweat-droplets', alvo='kid.testa', t='criança', n=3, raio=90, cai=True, alt=110, size=44)]),
    cena('park', 'lista', ["Antes de sair, olhe sempre o banco de trás.", "Deixe a bolsa ou o celular ao lado da cadeirinha.", "Combine com a escola: se a criança faltar, que liguem para você.", "E deixe as chaves longe das crianças."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly'], ['combine', 'open', 'open'], ['chaves', 'point', 'belly']])],
         [lista([('antes', 'eyes', ['Olhe o banco de trás'], 'ok'),
                 ('deixe', 'mobile-phone', ['Bolsa ou celular', 'junto da cadeirinha'], 'ok'),
                 ('combine', 'school', ['Faltou na escola?', 'Que liguem para você'], 'ok'),
                 ('chaves', 'key', ['Chaves longe', 'das crianças'], 'ok')])]),
    alerta('park', ["Viu uma criança sozinha em um carro? Procure ajuda na hora!", "Ligue para a polícia ou para os bombeiros."],
           [['Criança sozinha no carro?']], titulo_txt=('PEÇA AJUDA', 'NA HORA'),
           quando=('procure', 'procure+0.2'),
           extra=[placa('Ligue 190 ou 193', 'ligue', 1345, 'navy', 'police-car-light', size=56)]),
    fim(),
])

# ---------------- 05/01 criança perdida na praia ----------------
salvar('0105', '2027-01-05', """🏖️ Praia cheia: como evitar que a criança se perca?
Pulseira de identificação, ponto de encontro, foto do dia e um adulto sempre de olho. Se ela sumir, avise o salva-vidas e procure primeiro perto da água.
#pediatria #praia #ferias #segurancainfantil #maternidade""", [
    intro('beach', ["Oi, mamãe e papai! Praia cheia e criança pequena: como evitar que ela se perca?"], 'NA PRAIA', 'Sem perder ninguém', 'umbrella-on-ground', size=124),
    cena('beach', 'crianca', ["Coloque na criança uma pulseira de identificação, com o nome dela e o seu telefone."],
         [dict(K2, acao='pulso', pos=[0, 0, 0.1], opts=dict(K2['opts'], wristband=True))],
         [placa(['Pulseira de', 'identificação'], 'pulseira', 400, 'rosa', 'magnifying-glass-tilted-left'),
          rotulo(['Nome e', 'telefone'], 'nome', [860, 980], 'kid.mao', 'telephone-receiver')]),
    cena('beach', 'lista', ["Combine um ponto de encontro fácil de achar, como o posto do salva-vidas.", "Tire uma foto na chegada, para lembrar a roupa que ela usa.", "E ensine: se você se perder, pare e peça ajuda ao salva-vidas."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly'], ['tire', 'open', 'open'], ['ensine', 'point', 'belly']])],
         [lista([('combine', 'ring-buoy', ['Ponto de encontro:', 'posto do salva-vidas'], 'ok'),
                 ('tire', 'mobile-phone', ['Foto na chegada', 'com a roupa do dia'], 'ok'),
                 ('ensine', 'raised-hand', ['Se perder: parar', 'e pedir ajuda'], 'ok')], y=360, h=190)]),
    cena('beach', 'doutora_perto', ["E perto da água, um adulto sempre de olho, sem distração com o celular."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['sem', 'point', 'stop']], worry=0.25, nods=['sempre'])],
         [placa(['Perto da água:', 'um adulto sempre de olho'], 'água', 400, 'rosa', 'eyes'),
          placa(['Celular guardado'], 'celular', 1200, 'navy', 'mobile-phone', size=50)]),
    alerta('beach', ["Se ela sumir, avise na hora o salva-vidas e a polícia.", "E procure primeiro perto da água!"],
           [['Criança sumiu?']], titulo_txt=('AVISE', 'NA HORA'), quando=('avise', 'avise+0.2'),
           extra=[placa('Procure primeiro na água', 'primeiro', 1345, 'navy', 'water-wave', size=50)]),
    fim(),
])

# ---------------- 06/01 água-viva ----------------
salvar('0106', '2027-01-06', """🪼 Queimadura de água-viva: o que fazer?
Tire a criança do mar, lave com água do mar (nunca água doce), use vinagre se tiver e não esfregue. Falta de ar, mal-estar, muita dor ou área grande: procure atendimento.
#pediatria #praia #aguaviva #primeirossocorros #maternidade""", [
    intro('beach', ["Oi, mamãe e papai! Queimadura de água-viva na praia: você sabe o que fazer?"], 'ÁGUA-VIVA', 'O que fazer?', 'jellyfish'),
    cena('beach', 'mar', ["Primeiro, tire a criança do mar e mantenha a calma."],
         [dict(tipo='agua_viva', pos=[0.02, 0.9, 0.15])],
         [placa(['1. Saia do mar'], 'tire', 390, 'rosa', size=62), placa(['Calma!'], 'calma', 530, 'branca', 'red-heart', size=52)]),
    cena('beach', 'crianca', ["Use água do mar para lavar o local. Nunca água doce!"],
         [dict(K1, acao='dor', pos=[0, 0, 0.1], opts=dict(K1['opts'], marca=True))],
         [rotulo(['Onde', 'queimou'], 'local', [860, 1335], 'kid.braco', 'face-with-head-bandage'),
          placa(['Água DO MAR'], 'mar', 390, 'verde', 'water-wave', size=62),
          placa(['Água doce, NÃO!'], 'nunca', 540, 'vermelha', 'cross-mark', size=58)], handle=False),
    cena('beach', 'lista', ["Se tiver vinagre, aplique no local por alguns minutos.", "Não esfregue, e nada de urina, nem álcool, nem gelo direto na pele."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly'], ['não', 'point', 'stop']], worry=0.2)],
         [lista([('vinagre', 'droplet', ['Vinagre no local', 'por alguns minutos'], 'ok'),
                 ('esfregue', 'raised-hand', ['Não esfregar'], 'no'),
                 ('urina', 'prohibited', ['Nada de urina', 'nem álcool'], 'no'),
                 ('gelo', 'hourglass-done', ['Sem gelo direto', 'na pele'], 'no')])]),
    alerta('beach', ["Falta de ar, mal-estar, muita dor ou uma área grande atingida?", "Procure atendimento ou ligue para os bombeiros."],
           [['Falta de ar, mal-estar, muita dor', 'ou área grande atingida?']],
           extra=[placa('Bombeiros 193', 'bombeiros', 1345, 'navy', 'ambulance', size=58)]),
    fim(),
])

# ---------------- 07/01 bicho geográfico ----------------
salvar('0107', '2027-01-07', """👣 Coceira forte e um risquinho vermelho no pé? Pode ser bicho geográfico.
Ele vem de larvas de parasitas de cães e gatos na areia e na terra. Use chinelo, sente sobre toalha e cuide dos pets. Apareceu? Procure o pediatra.
#pediatria #verao #praia #pele #maternidade""", [
    intro('beach', ["Oi, mamãe e papai! Coceira forte e um risquinho vermelho no pé? Pode ser bicho geográfico."], 'BICHO GEOGRÁFICO', 'Você conhece?', 'footprints'),
    cena('park', 'cao', ["Ele vem de larvas de parasitas de cães e gatos, que ficam na areia ou na terra."],
         [dict(tipo='cao', pos=[0, 0, 0], rot=[0, -0.25, 0])],
         [placa(['Larvas de parasitas', 'de cães e gatos'], 'larvas', 420, 'rosa', 'microbe'),
          placa(['Na areia e na terra'], 'areia', 590, 'branca', 'umbrella-on-ground', size=48)]),
    cena('beach', 'lista', ["A larva entra na pele e anda, formando um caminho avermelhado que coça muito."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['coça', 'point', 'belly']], worry=0.3)],
         [dict(tipo='trilha', t='entra', dur=3.6, x=540, y=640),
          placa(['Coça muito!'], 'coça', 1010, 'vermelha', 'face-screaming-in-fear', size=56)]),
    cena('park', 'lista', ["Para prevenir: use chinelo e sente sobre uma toalha ou cadeira.", "Recolha as fezes dos animais e mantenha os pets vermifugados."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly'], ['recolha', 'open', 'open']])],
         [lista([('chinelo', 'footprints', ['Use chinelo'], 'ok'),
                 ('toalha', 'chair', ['Sente sobre toalha', 'ou cadeira'], 'ok'),
                 ('fezes', 'dog', ['Recolha as fezes', 'dos animais'], 'ok'),
                 ('vermifugados', 'pill', ['Pets vermifugados'], 'ok')])]),
    cena('room', 'doutora_perto', ["Apareceu? Procure o pediatra, porque tem tratamento. Não esprema nem use receitas caseiras."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['procure', 'point', 'belly'], ['não', 'belly', 'stop']], nods=['tratamento'])],
         [placa(['Apareceu?', 'Procure o pediatra'], 'procure', 420, 'rosa', 'stethoscope'),
          placa(['Tem tratamento!'], 'tratamento', 1110, 'verde', 'check-mark-button', size=54),
          placa(['Sem receitas caseiras'], 'caseiras', 1260, 'navy', 'prohibited', size=50)]),
    fim(),
])

# ---------------- 08/01 conjuntivite ----------------
salvar('0108', '2027-01-08', """👁️ Olho vermelho e grudado no verão? Pode ser conjuntivite.
Lave bem as mãos, separe toalhas e fronhas e não deixe coçar os olhos. Nunca use colírio por conta própria. Dor, incômodo com a luz ou bebê pequeno: procure o pediatra.
#pediatria #conjuntivite #verao #saudeinfantil #maternidade""", [
    intro('room', ["Oi, mamãe e papai! Olho vermelho e grudado no verão? Pode ser conjuntivite."], 'CONJUNTIVITE', 'no verão', 'eye', size=110),
    cena('room', 'rosto', ["Os sinais mais comuns são vermelhidão, coceira, lacrimejamento", "e secreção, às vezes com o olho grudado ao acordar."],
         [dict(K1, acao='coca_olho', pos=[0, 0, 0.05], opts=dict(K1['opts'], olhosVermelhos=True), ate='secreção-0.1'),
          dict(K1, id='kid2', acao='triste', pos=[0, 0, 0.05], opts=dict(K1['opts'], olhosVermelhos=True), de='secreção-0.1')],
         [titulo('SINAIS', 0.15, 330, 84),
          rotulo('Vermelhidão', 'vermelhidão', [225, 520], None, 'eye'),
          rotulo('Coceira', 'coceira', [870, 520], None, 'raised-hand'),
          rotulo('Lacrimejamento', 'lacrimejamento', [285, 1290], None, 'droplet'),
          rotulo(['Secreção e', 'olho grudado'], 'secreção', [820, 1290], 'kid2.olho', 'sleepy-face')], handle=False, capY=1545),
    cena('room', 'lista', ["Mantenha as mãos bem lavadas, e separe a toalha e a fronha.", "Não deixe a criança coçar os olhos", "e limpe a secreção com soro fisiológico e gaze limpa."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'up', 'belly'], ['deixe', 'open', 'open'], ['limpe', 'point', 'belly']])],
         [lista([('mãos', 'soap', ['Mãos bem lavadas'], 'ok'),
                 ('separe', 'bed', ['Toalha e fronha', 'separadas'], 'ok'),
                 ('deixe', 'raised-hand', ['Não coçar os olhos'], 'no'),
                 ('limpe', 'droplet', ['Limpar com soro', 'e gaze limpa'], 'ok')])]),
    alerta('room', ["Nunca use colírio por conta própria.", "Dor, incômodo com a luz ou bebê pequeno? Procure o pediatra."],
           [['Colírio só com orientação médica']], titulo_txt=('PROCURE O', 'PEDIATRA'),
           extra=[placa('Dor, luz incomodando ou bebê', 'dor', 1345, 'navy', 'warning', size=44)]),
    fim(),
])
print('semana 1 ok')
