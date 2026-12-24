"""Semana 4: 23 a 31/01/2027."""
from specs_base import *
from specs_s3_base import kid, MENINA, CACHOS, LOIRO, narradora

def colo(cam='colo_pe'):
    return dict(tipo='bebe_colo', pos=[0.0, 1.1, 0.3], rot=[0.25, 0, -0.16], escala=0.92)

# ---------------- 23/01 audição ----------------
salvar('0123', '2027-01-23', """👂 Como anda a audição do seu filho?
O teste da orelhinha é feito logo após o nascimento. Depois, atenção se a criança não atende quando chamada, pede para repetir, aumenta muito o volume ou fala pouco para a idade.
#pediatria #audicao #testedaorelhinha #desenvolvimentoinfantil #maternidade""", [
    intro('room', ["Oi, mamãe e papai! A criança aumenta muito o volume, ou demora a responder? Atenção à audição."], 'AUDIÇÃO', 'Atenção aos sinais', 'ear'),
    cena('room', 'bebe', ["O teste da orelhinha é feito logo depois do nascimento, de preferência no primeiro mês."],
         [dict(tipo='bebe', acao='feliz', pos=[0, 0, 0.1])],
         [titulo('DESDE CEDO', 0.1, 310, 76),
          placa(['Teste da orelhinha'], 'teste', 430, 'rosa', 'ear', size=54),
          placa(['de preferência no 1º mês'], 'preferência', 560, 'branca', 'calendar', size=44)], handle=False, capY=1575),
    cena('room', 'escolar', ["Depois, observe se ela não atende quando é chamada,", "pede para repetir as coisas, ou fala menos do que o esperado."],
         [kid('parado', **CACHOS)],
         [titulo('OBSERVE', 0.15, 330, 80),
          rotulo(['Não atende', 'ao chamar'], 'atende', [215, 640], 'kid.orelha_e', 'loudspeaker'),
          rotulo(['Pede para', 'repetir'], 'repetir', [870, 640], 'kid.orelha', 'red-question-mark'),
          rotulo(['Fala pouco', 'para a idade'], 'fala', [220, 1280], 'kid.boca', 'mouth')], handle=False, capY=1545),
    cena('room', 'lista', ["Nada de cotonete dentro do ouvido.", "Evite volume alto em fones e aparelhos.", "E infecções de ouvido que se repetem também merecem avaliação."],
         narradora('volume', 'infecções'),
         [lista([('cotonete', 'prohibited', ['Sem cotonete dentro', 'do ouvido'], 'no'),
                 ('volume', 'headphone', ['Cuidado com o', 'volume alto'], 'att'),
                 ('infecções', 'stethoscope', ['Infecções repetidas:', 'avaliar'], 'ok')], y=360, h=190)]),
    alerta('room', ["Dor forte, secreção no ouvido ou perda de audição de repente?", "Procure atendimento."],
           [['Dor forte, secreção ou', 'perda de audição?']]),
    fim(),
])

# ---------------- 24/01 mochila ----------------
salvar('0124', '2027-01-24', """🎒 Mochila pesada faz mal.
Ela deve pesar no máximo 10% do peso da criança. Use as duas alças, ajustadas, com o que for mais pesado junto das costas. Dor que persiste pede avaliação.
#pediatria #mochila #voltaasaulas #postura #maternidade""", [
    intro('school', ["Oi, mamãe e papai! A mochila do seu filho está pesada demais? Vamos conferir."], 'MOCHILA', 'Qual o peso ideal?', 'backpack'),
    cena('school', 'escolar', ["A mochila não deve passar de dez por cento do peso da criança.", "Se ela pesa vinte e cinco quilos, são no máximo dois quilos e meio."],
         [kid('parado', rot=(0, -0.75, 0), escola=True, acc=['backpack'], **LOIRO)],
         [placa(['No máximo 10%', 'do peso da criança'], 'passar', 420, 'rosa', 'balance-scale', size=54),
          placa(['25 kg = até 2,5 kg'], 'máximo', 600, 'navy', 'backpack', size=54)], handle=False),
    cena('school', 'lista', ["Use sempre as duas alças, bem ajustadas.", "A mochila fica junto das costas, um pouco acima da cintura.", "O que pesa mais vai encostado nas costas.", "E leve só o necessário do dia."],
         narradora('pesa', 'necessário'),
         [lista([('alças', 'backpack', ['Duas alças,', 'ajustadas'], 'ok'),
                 ('cintura', 'check-mark-button', ['Junto das costas,', 'acima da cintura'], 'ok'),
                 ('pesa', 'books', ['Mais pesado junto', 'das costas'], 'ok'),
                 ('necessário', 'memo', ['Só o necessário', 'do dia'], 'ok')])]),
    alerta('school', ["Dor nas costas que não passa, ou que atrapalha a rotina?", "Converse com o pediatra."],
           [['Dor que não passa ou', 'atrapalha a rotina?']], titulo_txt=('CONVERSE COM', 'O PEDIATRA'), quando=('converse', 'converse+0.18')),
    fim(),
])

# ---------------- 25/01 piolho ----------------
salvar('0125', '2027-01-25', """🔎 Coceira na cabeça depois da volta às aulas? Pode ser piolho.
Não é falta de higiene. Examine a cabeça, use pente fino, não compartilhe pentes e bonés e avise a escola. Nada de querosene, inseticida ou receitas caseiras.
#pediatria #piolho #pediculose #voltaasaulas #maternidade""", [
    intro('school', ["Oi, mamãe e papai! Muita coceira na cabeça depois da volta às aulas? Pode ser piolho."], 'PIOLHO', 'Sem pânico!', 'magnifying-glass-tilted-left'),
    cena('school', 'rosto', ["Piolho não é falta de higiene, e não pula nem voa.", "Ele passa no contato entre as cabeças, e em objetos compartilhados."],
         [kid('coca_cabeca', **MENINA)],
         [titulo('MITOS', 0.15, 330, 84),
          placa(['Não é falta de higiene'], 'higiene', 470, 'rosa', 'sparkles', size=50),
          placa(['Não pula e não voa'], 'pula', 610, 'branca', 'bug', size=50)], handle=False, capY=1545),
    cena('school', 'lista', ["Examine a cabeça, principalmente atrás das orelhas e na nuca.", "Passe o pente fino com frequência.", "Não compartilhe pentes, bonés nem presilhas.", "E avise a escola, sem vergonha."],
         narradora('pente', 'avise'),
         [lista([('examine', 'magnifying-glass-tilted-left', ['Olhar atrás das', 'orelhas e na nuca'], 'ok'),
                 ('pente', 'hair-pick', ['Usar pente fino'], 'ok'),
                 ('compartilhe', 'billed-cap', ['Não dividir pente', 'nem boné'], 'no'),
                 ('avise', 'school', ['Avisar a escola'], 'ok')])]),
    cena('school', 'doutora_perto', ["Nada de querosene, inseticida ou receitas caseiras.", "O tratamento é indicado pelo pediatra."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'stop', 'belly'], ['tratamento', 'open', 'open']], worry=0.3, nods=['pediatra'])],
         [placa(['Nada de querosene', 'ou inseticida!'], 'querosene', 420, 'vermelha', 'prohibited', size=52),
          placa(['Tratamento: fale com o pediatra'], 'tratamento', 1270, 'navy', 'stethoscope', size=44)]),
    fim(),
])

# ---------------- 26/01 lavar as mãos ----------------
salvar('0126', '2027-01-26', """🧼 Mãos limpas: um hábito simples que protege.
Água e sabão por pelo menos 20 segundos, antes de comer, depois do banheiro, ao chegar em casa e depois de tossir ou espirrar.
#pediatria #lavarasmaos #prevencao #voltaasaulas #maternidade""", [
    intro('bathroom', ["Oi, mamãe e papai! Um hábito simples evita muitas doenças na escola: lavar as mãos."], 'MÃOS LIMPAS', 'Hábito que protege', 'soap', size=110),
    cena('bathroom', 'escolar', ["Use água e sabão por pelo menos vinte segundos.", "É o tempo de cantar parabéns duas vezes."],
         [kid('lava', pos=(0.02, 0, 0.05), **CACHOS)],
         [placa(['Pelo menos 20 segundos'], 'sabão', 420, 'rosa', 'stopwatch', size=52),
          placa(['= 2 vezes o "parabéns"'], 'parabéns', 560, 'branca', 'musical-notes', size=50),
          dict(tipo='flutua', nome='bubbles', alvo='kid.barriga', t=0.4, n=5, raio=200, alt=260, size=74)], handle=False),
    cena('bathroom', 'lista', ["Lave antes de comer,", "depois de usar o banheiro,", "depois de brincar e ao chegar em casa,", "e depois de um espirro ou de uma tosse."],
         narradora('brincar', 'espirro'),
         [lista([('comer', 'fork-and-knife', ['Antes de comer'], 'ok'),
                 ('banheiro', 'shower', ['Depois do banheiro'], 'ok'),
                 ('brincar', 'soccer-ball', ['Depois de brincar'], 'ok'),
                 ('casa', 'house', ['Ao chegar em casa'], 'ok'),
                 ('espirro', 'sneezing-face', ['Depois de tossir', 'ou espirrar'], 'ok')], y=300, h=130, gap=16)]),
    cena('bathroom', 'doutora_perto', ["Ensine os detalhes: entre os dedos, as unhas e os polegares.", "E o exemplo dos adultos faz toda a diferença."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'present', 'belly'], ['exemplo', 'open', 'open']], raise_=0.3, nods=['diferença'])],
         [placa(['Entre os dedos, unhas', 'e polegares'], 'detalhes', 420, 'rosa', 'open-hands', size=50),
          placa(['Dê o exemplo!'], 'exemplo', 1270, 'navy', 'people-hugging', size=52)]),
    fim(),
])

# ---------------- 27/01 café da manhã ----------------
salvar('0127', '2027-01-27', """🍎 Café da manhã antes da escola.
Fruta, um cereal (pão, cuscuz ou tapioca) e uma fonte de proteína (leite, iogurte natural ou ovo). Evite bebidas açucaradas e biscoito recheado. Antes dos 2 anos, nada de açúcar.
#pediatria #alimentacaoinfantil #cafedamanha #voltaasaulas #maternidade""", [
    intro('kitchen', ["Oi, mamãe e papai! Café da manhã antes da escola: o que colocar no prato?"], 'CAFÉ DA MANHÃ', 'antes da escola', 'bread', size=100),
    cena('kitchen', 'escolar', ["Combine uma fruta, um cereal, como pão, cuscuz ou tapioca,", "e uma proteína, como leite, iogurte natural, ou um ovo."],
         [kid('feliz', pos=(0, 0, -0.14), **LOIRO), dict(tipo='mesa', pos=[0, 0, 0.14])],
         [placa(['Fruta'], 'fruta', 390, 'rosa', 'red-apple', size=54),
          placa(['Pão, cuscuz ou tapioca'], 'cereal', 520, 'branca', 'bread', size=46),
          placa(['Leite, iogurte ou ovo'], 'proteína', 650, 'branca', 'glass-of-milk', size=46)], handle=False),
    cena('kitchen', 'lista', ["No dia a dia, evite refrigerante, suco de caixinha e biscoito recheado.", "E antes dos dois anos, nada de açúcar."],
         narradora('antes'),
         [lista([('refrigerante', 'cup-with-straw', ['Refrigerante'], 'no'),
                 ('caixinha', 'glass-of-milk', ['Suco de caixinha'], 'no'),
                 ('recheado', 'prohibited', ['Biscoito recheado'], 'no'),
                 ('açúcar', 'warning', ['Antes dos 2 anos:', 'nada de açúcar'], 'att')])]),
    cena('kitchen', 'doutora_perto', ["Sem fome logo cedo? Comece com um pouco, e capriche no lanche da escola."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'open', 'open'], ['capriche', 'point', 'belly']], raise_=0.3, nods=['escola'])],
         [placa(['Sem fome cedo?'], 'fome', 420, 'contorno', 'thinking-face', size=54),
          placa(['Leve um bom lanche'], 'capriche', 1270, 'rosa', 'red-apple', size=54)]),
    fim(),
])

# ---------------- 28/01 sapinho ----------------
salvar('0128', '2027-01-28', """👶 Placas brancas na boca do bebê? Pode ser sapinho.
Elas não saem com facilidade, diferente do resto de leite. Não raspe nem use receitas caseiras. Higienize chupetas e mamadeiras e procure o pediatra para tratar.
#pediatria #sapinho #candidiase #bebe #amamentacao""", [
    intro('room', ["Oi, mamãe e papai! Placas brancas na boca do bebê? Pode ser sapinho."], 'SAPINHO', 'Você conhece?', 'baby'),
    cena('room', 'bebe', ["Diferente do resto de leite, essas placas não saem com facilidade.", "Aparecem na língua, na gengiva e por dentro das bochechas."],
         [dict(tipo='bebe', acao='alerta', pos=[0, 0, 0.1])],
         [titulo('COMO É', 0.1, 310, 80),
          placa(['Não sai com facilidade'], 'saem', 440, 'rosa', 'warning', size=50),
          rotulo('Língua', 'língua', [870, 640], 'bebe.boca', 'tongue'),
          rotulo('Gengiva', 'gengiva', [200, 640], 'bebe.boca', 'tooth'),
          rotulo('Bochechas', 'bochechas', [220, 1330], 'bebe.bochecha_e', 'baby')], handle=False, capY=1575),
    cena('room', 'lista', ["Não tente raspar, e não use receitas caseiras.", "Mantenha as chupetas e mamadeiras bem limpas.", "Se o bebê mama no peito, o mamilo da mãe também pode precisar de cuidado."],
         narradora('chupetas', 'peito'),
         [lista([('raspar', 'prohibited', ['Não raspar'], 'no'),
                 ('caseiras', 'cross-mark', ['Sem receitas', 'caseiras'], 'no'),
                 ('chupetas', 'baby-bottle', ['Higienizar chupetas', 'e mamadeiras'], 'ok'),
                 ('mamilo', 'red-heart', ['Cuidar também', 'da mãe'], 'ok')])]),
    alerta('room', ["Bebê recusando o peito ou a mamadeira, chorando para mamar, ou com febre?", "Procure atendimento."],
           [['Recusa mamar, chora', 'ou tem febre?']]),
    fim(),
])

# ---------------- 29/01 coto umbilical ----------------
salvar('0129', '2027-01-29', """👶 Coto umbilical: simples de cuidar.
Mantenha limpo e seco, com a fralda dobrada abaixo dele. Sem faixas, moedas ou pós. Antisséptico só se o pediatra orientar. Vermelhidão, cheiro forte, pus ou febre: procure atendimento.
#pediatria #cotoumbilical #recemnascido #bebe #maternidade""", [
    intro('room', ["Oi, mamãe e papai! O bebê chegou: e o coto do umbigo, como cuidar?"], 'UMBIGO', 'Como cuidar do coto', 'baby'),
    cena('room', 'colo_pe', ["Ele cai sozinho, em geral entre uma e três semanas.", "Então, nada de puxar."],
         [flavia([[0, 'belly', 'belly'], [0.01, 'cradle', 'cradleLow']], lookDown=0.2), colo()],
         [dict(placa(['Cai sozinho:', '1 a 3 semanas'], 'cai', 380, 'rosa', 'calendar', size=54), ate='puxar'),
          placa(['Não puxe!'], 'puxar', 380, 'navy', 'raised-hand', size=62)], handle=False, capY=1545),
    cena('room', 'lista', ["Mantenha o coto limpo e seco.", "Dobre a fralda abaixo do coto, para ventilar.", "Nada de faixas, moedas ou pós.", "Antisséptico, só com a orientação do pediatra."],
         narradora('faixas', 'antisséptico'),
         [lista([('seco', 'sparkles', ['Limpo e seco'], 'ok'),
                 ('fralda', 'baby', ['Fralda dobrada', 'abaixo do coto'], 'ok'),
                 ('faixas', 'prohibited', ['Sem faixas,', 'moedas ou pós'], 'no'),
                 ('antisséptico', 'stethoscope', ['Antisséptico só com', 'orientação'], 'att')])]),
    alerta('room', ["Vermelhidão na pele em volta, cheiro forte, pus ou febre?", "Procure atendimento na hora."],
           [['Vermelhidão, cheiro forte,', 'pus ou febre?']]),
    fim(),
])

# ---------------- 30/01 moleira ----------------
salvar('0130', '2027-01-30', """👶 Moleira: o que é normal?
Ela permite o crescimento do cérebro e a da frente costuma fechar entre 9 e 18 meses. Pode tocar e lavar com delicadeza. Estufada com o bebê calmo ou muito funda: procure atendimento.
#pediatria #moleira #bebe #desenvolvimento #maternidade""", [
    intro('room', ["Oi, mamãe e papai! A moleira do bebê preocupa? Entenda o que é normal."], 'MOLEIRA', 'O que é normal?', 'baby'),
    cena('room', 'bebe', ["A moleira é um espaço entre os ossos da cabeça, que deixa o cérebro crescer.", "A da frente costuma fechar entre nove e dezoito meses."],
         [dict(tipo='bebe', acao='feliz', pos=[0, 0, 0.1])],
         [titulo('O QUE É', 0.1, 310, 80),
          rotulo('Moleira', 'moleira', [860, 560], 'bebe.topo', 'brain'),
          placa(['Fecha entre 9 e 18 meses'], 'fechar', 430, 'rosa', 'calendar', size=46)], handle=False, capY=1575),
    cena('room', 'lista', ["Pode tocar e lavar, com delicadeza.", "É normal ver a moleira pulsar.", "E nas consultas, o pediatra acompanha o fechamento."],
         narradora('pulsar', 'consultas'),
         [lista([('tocar', 'open-hands', ['Pode tocar e lavar,', 'com delicadeza'], 'ok'),
                 ('pulsar', 'red-heart', ['Pulsar é normal'], 'ok'),
                 ('consultas', 'stethoscope', ['Acompanhar nas', 'consultas'], 'ok')], y=360, h=190)]),
    alerta('room', ["Moleira estufada com o bebê calmo, ou muito funda, principalmente com febre ou muito sono?", "Procure atendimento."],
           [['Estufada ou muito funda?', 'Febre ou muito sono?']]),
    fim(),
])

# ---------------- 31/01 hanseníase ----------------
salvar('0131', '2027-01-31', """🎗️ Dia Mundial contra a Hanseníase.
Mancha na pele com perda de sensibilidade merece avaliação, também em crianças. Tem cura, o tratamento é gratuito no SUS e, tratando, deixa de ser transmitida. Sem preconceito.
#hanseniase #janeiroroxo #pediatria #sus #saude""", [
    intro('room', ["Oi, mamãe e papai! Hoje é o Dia Mundial contra a Hanseníase. Ela também atinge crianças."], 'HANSENÍASE', 'Tem cura!', 'fita-roxa', size=110),
    cena('room', 'lista', ["O principal sinal é uma mancha clara, avermelhada ou amarronzada,", "com perda de sensibilidade ao calor, ao toque, e também à dor."],
         narradora('perda'),
         [titulo('O SINAL', 0.1, 330, 84),
          dict(tipo='mancha', t=0.3, x=540, y=600),
          placa(['Mancha que não sente', 'calor, toque ou dor'], 'perda', 920, 'rosa', 'warning', size=46)]),
    cena('room', 'lista', ["Também pode haver formigamento e fraqueza nas mãos ou nos pés.", "Se alguém da casa teve, todos devem ser avaliados."],
         narradora('alguém'),
         [lista([('formigamento', 'raised-hand', ['Formigamento'], 'att'),
                 ('fraqueza', 'leg', ['Fraqueza nas mãos', 'ou nos pés'], 'att'),
                 ('casa', 'house', ['Avaliar quem', 'mora junto'], 'ok')], y=360, h=190)]),
    cena('room', 'doutora_perto', ["O tratamento é de graça no SUS, e quem trata deixa de transmitir.", "Informação também combate o preconceito."],
         [flavia([[0, 'belly', 'belly'], [0.15, 'open', 'open'], ['informação', 'point', 'belly']], raise_=0.3, nods=['transmitir', 'preconceito'])],
         [placa(['Tem cura e é de graça no SUS'], 'graça', 420, 'rosa', 'hospital', size=46),
          placa(['Sem preconceito!'], 'informação', 1270, 'navy', 'red-heart', size=54)]),
    cena('room', 'doutora_perto', ["Viu uma mancha diferente?", "Procure o posto de saúde ou o pediatra."],
         [flavia([[0, 'belly', 'belly'], [0.2, 'open', 'open'], ['procure-0.15', 'point', 'belly']], worry=0.25, tilt=-0.04, nods=['procure'])],
         [placa(['Viu uma mancha diferente?'], 'viu', 355, 'branca', size=46),
          dict(tipo='grande', txt='PROCURE O', t='procure', y=1085, size=118), dict(tipo='grande', txt='POSTO DE SAÚDE', t='posto', y=1210, size=96)]),
    fim(),
])
print('semana 4 ok')
