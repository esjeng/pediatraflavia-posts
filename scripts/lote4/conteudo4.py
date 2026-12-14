"""Lote 4 (15 a 31/12/2026). Temas escolhidos pelo que está em alta em dezembro:
Dezembro Vermelho (acidentes), alta da coqueluche e do sarampo, verão, férias, viagens e festas.
Telas: (titulo, cor, [(emoji, texto)]) ou ('#', titulo, cor, numero, texto) para a cena de número animado."""

FIM = """❤️ Curta, compartilhe e siga @pediatraflavia para mais dicas!

🩺 Atendimento pediátrico domiciliar em BH, Lagoa Santa e região. Agende pelo WhatsApp, link na bio."""

TAGS = '#pediatra #pediatrabh #pediatralagoasanta #maedeprimeiraviagem #maternidade #dicasdepediatra'

POSTS = [
dict(data='2026-12-15', tipo='reels', pasta='reels-19-piscina-inflavel', palavra='PISCINA',
 tema='Dezembro Vermelho: piscina inflável também afoga',
 capa=('water-wave', 'Piscina inflável', 'também afoga', 'Dezembro Vermelho'),
 telas=[
  ('#', 'Você sabia?', 'nv', 4, 'crianças morrem <b>afogadas por dia</b> no Brasil'),
  ('Atenção', 'pk', [('droplet', 'Poucos centímetros de água <b>bastam</b>'),
                     ('speaker-high-volume', 'O afogamento é <b>silencioso</b>: não tem grito')]),
  ('Regras de ouro', 'aq', [('eyes', 'Adulto <b>olhando o tempo todo</b>, sem celular'),
                            ('raised-hand-medium-light', 'Pequenos a <b>um braço de distância</b>'),
                            ('ring-buoy', 'Boia <b>não é babá</b>'),
                            ('bucket', '<b>Esvazie</b> a piscina depois de usar')]),
 ],
 legenda=f"""Piscina inflável também afoga! 🌊 Dezembro Vermelho é o mês de prevenção de acidentes na infância.

Segundo a Sobrasa (Sociedade Brasileira de Salvamento Aquático), cerca de 4 crianças morrem afogadas por dia no Brasil, e o risco aumenta nas férias de verão.

⚠️ Poucos centímetros de água bastam. E o afogamento é silencioso: a criança não grita nem se debate como nos filmes.

Regras de ouro:
✔️ adulto olhando o tempo todo, sem celular
✔️ os pequenos a um braço de distância
✔️ boia não é babá
✔️ esvazie a piscina (e baldes e bacias) depois de usar

📌 Salve e mande para quem vai cuidar das crianças nas férias.

{FIM}

{TAGS} #dezembrovermelho #afogamento #piscinainflavel #segurancainfantil #ferias"""),

dict(data='2026-12-16', tipo='carrossel', pasta='2026-12-16-coqueluche', prefixo='coqueluche', palavra='COQUELUCHE',
 tema='Coqueluche voltou: sinais e como proteger o bebê',
 capa=('face-with-medical-mask', 'Coqueluche', 'voltou a crescer', 'como proteger o seu bebê'),
 telas=[
  ('O que é?', 'aq', [('microbe', 'Infecção que causa a <b>"tosse comprida"</b>'),
                      ('baby-medium-light', 'Mais grave em bebês com <b>menos de 6 meses</b>')]),
  ('Sinais', 'pk', [('face-with-head-bandage', '<b>Crises de tosse</b> seguidas, uma atrás da outra'),
                    ('speaker-high-volume', '<b>Guincho</b> ao puxar o ar depois da tosse'),
                    ('face-vomiting', '<b>Vômito</b> depois das crises')]),
  ('Urgente no bebê', 'nv', [('cold-face', 'Fica <b>roxinho</b> durante a tosse'),
                             ('pause-button', '<b>Pausas</b> na respiração')]),
  ('Como proteger', 'aq', [('pregnant-woman-medium-light', 'Vacina <b>dTpa na gestação</b>, a partir de 20 semanas'),
                           ('syringe', 'Bebê: vacina aos <b>2, 4 e 6 meses</b> + reforços'),
                           ('people-hugging', 'Quem convive com o bebê com a <b>vacina em dia</b>')]),
 ],
 legenda=f"""Coqueluche voltou a crescer: saiba como proteger o seu bebê 💉

A coqueluche é a famosa "tosse comprida". Os casos voltaram a subir nas Américas, e os bebês pequenos são os mais atingidos.

Sinais:
✔️ crises de tosse seguidas, uma atrás da outra
✔️ guincho ao puxar o ar depois da tosse
✔️ vômito depois das crises

🚨 No bebê, procure atendimento na hora se ele ficar roxinho durante a tosse ou tiver pausas na respiração.

Como proteger:
✔️ vacina dTpa em toda gestação, a partir de 20 semanas
✔️ bebê vacinado aos 2, 4 e 6 meses, com os reforços no tempo certo
✔️ quem convive com o bebê com a vacina em dia

Confira a caderneta na próxima consulta. 💛

{FIM}

{TAGS} #coqueluche #vacinacao #gestante #recemnascido #saudeinfantil"""),

dict(data='2026-12-17', tipo='reels', pasta='reels-20-banho-febre', palavra='BANHO',
 tema='Mito ou verdade: criança com febre não pode tomar banho?', mito=True,
 capa=('bathtub', 'Com febre', 'não pode banho?', 'Mito ou verdade'),
 telas=[
  ('MITO!', 'pk', [('check-mark-button', 'Pode, sim! O <b>banho morno</b> pode trazer conforto')]),
  ('Como fazer', 'aq', [('droplet', 'Água <b>morna</b>, nunca fria'),
                        ('hourglass-not-done', 'Banho <b>rápido</b>, sem forçar se ela não quiser'),
                        ('t-shirt', 'Depois, <b>roupa leve</b>, sem agasalhar demais')]),
  ('Não faça', 'pk', [('ice', 'Banho <b>gelado</b> ou compressa de gelo'),
                      ('prohibited', '<b>Álcool</b> no corpo')]),
  ('Procure o pediatra se', 'nv', [('baby-medium-light', 'Bebê com <b>menos de 3 meses</b> com febre'),
                                   ('sleeping-face', 'Criança <b>abatida</b> mesmo quando a febre baixa')]),
 ],
 story=('Com febre não pode banho?', 'Mito ou verdade &#129300;'),
 legenda=f"""Criança com febre não pode tomar banho? 🛁 MITO!

Pode, sim! O banho morno pode trazer conforto e não piora a febre.

Como fazer:
✔️ água morna, nunca fria
✔️ banho rápido, sem forçar se a criança não quiser
✔️ depois, roupa leve, sem agasalhar demais

Não faça: banho gelado, compressa de gelo ou álcool no corpo.

⚠️ Procure o pediatra se for um bebê com menos de 3 meses com febre ou se a criança continuar abatida mesmo quando a febre baixa.

{FIM}

{TAGS} #febre #mitoouverdade #banho #saudeinfantil"""),

dict(data='2026-12-18', tipo='reels', pasta='reels-21-pilha-botao', palavra='PILHA',
 tema='Pilha botão e ímãs: o perigo escondido nos presentes',
 capa=('wrapped-gift', 'Pilha botão e ímãs:', 'perigo nos presentes', 'Dezembro Vermelho'),
 telas=[
  ('Onde estão?', 'aq', [('teddy-bear', 'Brinquedos com <b>luz e som</b>'),
                         ('control-knobs', 'Controles, balanças, <b>chaves de carro</b>'),
                         ('magnet', 'Brinquedos com <b>ímãs pequenos</b>')]),
  ('Por que é grave?', 'pk', [('fire', 'A pilha engolida pode <b>queimar o esôfago</b> em poucas horas')]),
  ('Engoliu?', 'nv', [('hospital', '<b>Pronto-socorro agora</b>, mesmo sem sintomas'),
                      ('prohibited', '<b>Não provoque vômito</b>')]),
  ('Previna', 'aq', [('screwdriver', 'Tampa da pilha <b>presa com parafuso</b>'),
                     ('locked', 'Pilhas novas e usadas <b>longe do alcance</b>')]),
 ],
 story=('Pilha botão e ímãs', 'Perigo nos presentes &#127873;'),
 legenda=f"""Pilha botão e ímãs: o perigo escondido nos presentes de Natal 🎁

Estão em brinquedos com luz e som, controles, balanças, chaves de carro e brinquedos com ímãs pequenos.

⚠️ Por que é grave? Uma pilha botão engolida pode queimar o esôfago em poucas horas. Dois ou mais ímãs engolidos podem se atrair dentro do intestino.

🚨 Engoliu ou suspeita que engoliu? Vá ao pronto-socorro agora, mesmo sem sintomas, e não provoque vômito.

Previna:
✔️ só brinquedos com a tampa da pilha presa com parafuso
✔️ pilhas novas e usadas longe do alcance

📌 Mande para quem vai dar presente para crianças neste Natal!

{FIM}

{TAGS} #dezembrovermelho #pilhabotao #brinquedos #natal #segurancainfantil"""),

dict(data='2026-12-19', tipo='carrossel', pasta='2026-12-19-cadeirinha', prefixo='cadeirinha', palavra='CADEIRINHA',
 tema='Viagem de carro: a cadeirinha certa para cada idade',
 capa=('automobile', 'Viagem de carro:', 'a cadeirinha certa', 'para cada idade'),
 telas=[
  ('Até 1 ano', 'aq', [('baby-medium-light', '<b>Bebê conforto</b>, de costas para o movimento (até 13 kg)')]),
  ('De 1 a 4 anos', 'pk', [('child-medium-light', '<b>Cadeirinha</b> com cinto próprio (até 18 kg)')]),
  ('De 4 a 7 anos e meio', 'aq', [('chair', '<b>Assento de elevação</b> com o cinto do carro (até 1,45 m)')]),
  ('Sempre', 'nv', [('backhand-index-pointing-down-medium-light', 'Até 10 anos, no <b>banco de trás</b>'),
                    ('prohibited', '<b>Nunca no colo</b>, nem em trajeto curto'),
                    ('straight-ruler', 'Cinto <b>bem justo</b>: passa o dedo, não a mão')]),
 ],
 legenda=f"""Viagem de carro nas férias? A cadeirinha certa para cada idade 🚗

✔️ Até 1 ano (até 13 kg): bebê conforto, de costas para o movimento
✔️ De 1 a 4 anos (até 18 kg): cadeirinha com cinto próprio
✔️ De 4 a 7 anos e meio (até 1,45 m): assento de elevação com o cinto do carro

Sempre:
⚠️ até 10 anos, no banco de trás
⚠️ nunca no colo, nem em trajeto curto
⚠️ cinto bem justo: passa um dedo, não a mão

Siga também o manual da cadeirinha e o peso indicado nela.

📌 Salve antes de pegar a estrada!

{FIM}

{TAGS} #cadeirinha #viagemcomcrianca #seguranca #ferias #dezembrovermelho"""),

dict(data='2026-12-20', tipo='reels', pasta='reels-22-sarampo', palavra='SARAMPO',
 tema='Sarampo: caderneta em dia antes de viajar',
 capa=('passport-control', 'Vai viajar?', 'Olhe a caderneta', 'Sarampo e vacinas'),
 telas=[
  ('Por quê?', 'pk', [('globe-showing-americas', 'O sarampo voltou a circular <b>nas Américas</b>'),
                      ('microbe', 'É uma das doenças <b>mais contagiosas</b> que existem')]),
  ('A vacina', 'aq', [('syringe', '<b>Tríplice viral</b> aos 12 meses'),
                      ('syringe', '<b>Segunda dose</b> aos 15 meses')]),
  ('Antes de viajar', 'aq', [('page-facing-up', 'Confira a <b>caderneta</b> da família toda'),
                             ('stethoscope', 'Bebê com <b>menos de 1 ano</b>? Pergunte ao pediatra')]),
  ('Sinais', 'nv', [('thermometer', '<b>Febre</b> alta'),
                    ('red-circle', '<b>Manchas</b> que começam no rosto'),
                    ('face-with-head-bandage', 'Tosse, coriza e <b>olhos vermelhos</b>')]),
 ],
 story=('Vai viajar?', 'Olhe a caderneta &#128137;'),
 legenda=f"""Vai viajar nas férias? Olhe a caderneta de vacinação antes! 💉

O sarampo voltou a circular nas Américas, e é uma das doenças mais contagiosas que existem.

A vacina:
✔️ tríplice viral aos 12 meses
✔️ segunda dose aos 15 meses

Antes de viajar, confira a caderneta da família toda. Bebê com menos de 1 ano e viagem marcada? Pergunte ao pediatra se há orientação especial.

Sinais de sarampo: febre alta, manchas vermelhas que começam no rosto, tosse, coriza e olhos vermelhos. Na suspeita, procure atendimento e avise antes de chegar.

{FIM}

{TAGS} #sarampo #vacinacao #caderneta #viagemcomcrianca #ferias"""),

dict(data='2026-12-21', tipo='reels', pasta='reels-23-intoxicacao', palavra='INTOXICAÇÃO',
 tema='Intoxicação em casa: produtos de limpeza e remédios',
 capa=('lotion-bottle', 'Produto de limpeza', 'não é brinquedo', 'Dezembro Vermelho'),
 telas=[
  ('Os vilões', 'pk', [('pill', '<b>Remédios</b> na bolsa ou na mesa'),
                       ('sponge', '<b>Produtos de limpeza</b> e cápsulas de lava-roupa'),
                       ('cup-with-straw', 'Produto em <b>garrafa de refrigerante</b>')]),
  ('Previna', 'aq', [('locked', 'Guarde <b>no alto e trancado</b>'),
                     ('package', 'Sempre na <b>embalagem original</b>')]),
  ('Aconteceu?', 'nv', [('prohibited', '<b>Não provoque vômito</b> nem dê leite'),
                        ('telephone-receiver', 'Ligue <b>0800 722 6001</b> (Disque-Intoxicação)'),
                        ('package', 'Leve a <b>embalagem</b> ao atendimento')]),
 ],
 story=('Produto de limpeza', 'não é brinquedo &#9888;&#65039;'),
 legenda=f"""Produto de limpeza não é brinquedo! ⚠️ Dezembro Vermelho

Os vilões mais comuns:
✔️ remédios esquecidos na bolsa ou na mesa
✔️ produtos de limpeza e cápsulas de lava-roupa
✔️ produto guardado em garrafa de refrigerante

Previna: guarde no alto e trancado, sempre na embalagem original.

🚨 Aconteceu? Não provoque vômito nem dê leite. Ligue para o Disque-Intoxicação 0800 722 6001 e leve a embalagem ao atendimento.

📌 Salve o número!

{FIM}

{TAGS} #dezembrovermelho #intoxicacao #segurancainfantil #primeirossocorros"""),

dict(data='2026-12-22', tipo='carrossel', pasta='2026-12-22-marcos-9-18-24', prefixo='marcos', palavra='MARCOS',
 tema='Desenvolvimento: o que observar aos 9, 18 e 24 meses',
 capa=('baby-medium-light', '9, 18 e 24 meses:', 'o que observar', 'marcos do desenvolvimento'),
 telas=[
  ('9 meses', 'aq', [('chair', '<b>Senta</b> sem apoio'),
                     ('baby-medium-light', '<b>Engatinha</b> ou se arrasta'),
                     ('speech-balloon', 'Fala <b>"mamã", "papá"</b>')]),
  ('18 meses', 'pk', [('footprints', '<b>Anda</b> sozinho'),
                      ('index-pointing-at-the-viewer-medium-light', '<b>Aponta</b> para mostrar o que quer'),
                      ('speech-balloon', 'Fala <b>algumas palavras</b>')]),
  ('24 meses', 'aq', [('person-running-medium-light', '<b>Corre</b>'),
                      ('speech-balloon', '<b>Junta duas palavras</b>: "quer água"'),
                      ('ear', 'Entende <b>pedidos simples</b>')]),
  ('Atenção em qualquer idade', 'nv', [('warning', '<b>Perdeu</b> algo que já fazia'),
                                       ('eyes', 'Pouco <b>contato visual</b> ou não atende pelo nome')]),
 ],
 legenda=f"""9, 18 e 24 meses: o que observar no desenvolvimento 👶

Nessas idades o pediatra olha com atenção especial para o desenvolvimento. Alguns marcos:

9 meses: senta sem apoio, engatinha ou se arrasta, fala "mamã", "papá".
18 meses: anda sozinho, aponta para mostrar o que quer, fala algumas palavras.
24 meses: corre, junta duas palavras ("quer água") e entende pedidos simples.

⚠️ Em qualquer idade, converse com o pediatra se a criança perder algo que já fazia, tiver pouco contato visual ou não atender pelo nome.

Cada criança tem o seu ritmo: os marcos são um guia, não uma prova. 💛

{FIM}

{TAGS} #desenvolvimentoinfantil #marcosdodesenvolvimento #primeirainfancia #puericultura"""),

dict(data='2026-12-23', tipo='reels', pasta='reels-24-vomito', palavra='VÔMITO',
 tema='Vômito na criança: quando se preocupar',
 capa=('face-vomiting', 'Vômito:', 'quando se preocupar?', 'Sinais de alerta'),
 telas=[
  ('Em casa', 'aq', [('spoon', 'Soro em <b>pequenos goles</b>, de pouco em pouco'),
                     ('hourglass-not-done', 'Espere um pouco antes de <b>oferecer comida</b>'),
                     ('baby-bottle', 'Bebê: mantenha o <b>peito</b>')]),
  ('Sinais de alerta', 'nv', [('green-circle', 'Vômito <b>verde</b> ou com <b>sangue</b>'),
                              ('cup-with-straw', 'Não para <b>nem líquido</b>'),
                              ('droplet', 'Pouco xixi e <b>boca seca</b>'),
                              ('sleeping-face', 'Muito <b>sonolenta</b> ou dor de barriga forte')]),
  ('Também é urgente', 'pk', [('face-with-head-bandage', 'Vômito depois de <b>bater a cabeça</b>')]),
 ],
 story=('Vômito na criança?', 'Quando se preocupar &#129314;'),
 legenda=f"""Vômito na criança: quando se preocupar? 🤢

Em casa:
✔️ ofereça soro em pequenos goles, de pouco em pouco
✔️ espere um pouco antes de oferecer comida
✔️ bebê: mantenha o peito

🚨 Sinais de alerta, procure atendimento:
✔️ vômito verde ou com sangue
✔️ não para nem líquido
✔️ pouco xixi e boca seca
✔️ criança muito sonolenta ou com dor de barriga forte
✔️ vômito depois de bater a cabeça

Remédio para vômito, só com orientação médica.

{FIM}

{TAGS} #vomito #saudeinfantil #desidratacao #gastroenterite"""),

dict(data='2026-12-24', tipo='carrossel', pasta='2026-12-24-natal-seguro', prefixo='natal', palavra='NATAL',
 tema='Natal seguro em casa: 5 cuidados',
 capa=('christmas-tree', 'Natal seguro:', '5 cuidados em casa', 'para curtir sem susto'),
 telas=[
  ('5 cuidados', 'aq', [('christmas-tree', 'Árvore <b>firme</b>, enfeites de vidro <b>no alto</b>'),
                        ('light-bulb', 'Pisca-pisca <b>certificado</b> e desligado ao dormir'),
                        ('candle', '<b>Velas</b> longe do alcance e das cortinas'),
                        ('wine-glass', '<b>Copos com bebida</b> fora do alcance'),
                        ('ribbon', 'Fitas e <b>embalagens</b> recolhidas logo')]),
  ('Atenção', 'pk', [('wine-glass', 'Um gole de bebida alcoólica já pode <b>intoxicar uma criança</b>')]),
 ],
 legenda=f"""Natal seguro: 5 cuidados em casa 🎄

1️⃣ árvore firme, com enfeites de vidro no alto
2️⃣ pisca-pisca certificado e desligado ao dormir
3️⃣ velas longe do alcance e das cortinas
4️⃣ copos com bebida fora do alcance
5️⃣ fitas, sacolas e embalagens recolhidas logo

⚠️ Atenção: um gole de bebida alcoólica já pode intoxicar uma criança. Os copos esquecidos na mesa baixa são um risco real nas festas.

Feliz Natal, com saúde e sem susto! 💛

{FIM}

{TAGS} #natal #natalseguro #dezembrovermelho #segurancainfantil"""),

dict(data='2026-12-25', tipo='reels', pasta='reels-25-feliz-natal', palavra='FELIZ NATAL',
 tema='Feliz Natal da Dra. Flávia',
 capa=('christmas-tree', 'Feliz', 'Natal!', 'Com carinho, Dra. Flávia'),
 telas=[
  ('O melhor presente', 'pk', [('people-hugging', '<b>Tempo junto</b>, sem pressa'),
                               ('open-book', 'Uma <b>história</b> antes de dormir'),
                               ('red-heart', 'Muito <b>colo</b> e carinho')]),
  ('Obrigada!', 'aq', [('sparkling-heart', 'Por <b>confiar</b> a saúde dos seus pequenos a mim em 2026')]),
 ],
 story=('Feliz Natal!', 'Com carinho &#127876;'),
 legenda=f"""Feliz Natal! 🎄

O melhor presente para as crianças não vem embrulhado: é tempo junto, sem pressa, uma história antes de dormir e muito colo.

Obrigada por confiar a saúde dos seus pequenos a mim em 2026. Que o seu Natal seja leve, cheio de afeto e com toda a família reunida. 💛

Com carinho,
Dra. Flávia Lopes

{FIM}

{TAGS} #feliznatal #natal #familia"""),

dict(data='2026-12-26', tipo='reels', pasta='reels-26-ouvido-nadador', palavra='OUVIDO',
 tema='Ouvido de nadador: dor de ouvido depois da piscina',
 capa=('ear', 'Dor de ouvido', 'depois da piscina?', 'Pode ser ouvido de nadador'),
 telas=[
  ('O que é?', 'aq', [('droplet', 'Inflamação no <b>canal do ouvido</b> pela água parada'),
                      ('ear', 'Dói ao <b>mexer na orelha</b> e pode coçar')]),
  ('Previna', 'pk', [('roll-of-paper', 'Seque a orelha com a <b>toalha</b>'),
                     ('person-gesturing-ok-medium-light', '<b>Incline a cabeça</b> para a água sair'),
                     ('prohibited', '<b>Nada de cotonete</b> dentro do ouvido')]),
  ('Procure o pediatra se', 'nv', [('face-with-head-bandage', '<b>Dor</b> forte ou que não passa'),
                                   ('droplet', '<b>Secreção</b> saindo do ouvido'),
                                   ('thermometer', '<b>Febre</b>')]),
 ],
 story=('Dor de ouvido depois da piscina?', 'A pediatra explica &#128066;'),
 legenda=f"""Dor de ouvido depois da piscina? Pode ser ouvido de nadador 👂

É uma inflamação no canal do ouvido causada pela água que fica parada ali. Dói ao mexer na orelha e pode coçar.

Previna:
✔️ seque a orelha com a ponta da toalha
✔️ incline a cabeça para a água sair
✔️ nada de cotonete dentro do ouvido

⚠️ Procure o pediatra se houver dor forte ou que não passa, secreção saindo do ouvido ou febre. Gotas só com orientação médica.

{FIM}

{TAGS} #ouvidodenadador #otite #piscina #verao #saudeinfantil"""),

dict(data='2026-12-27', tipo='carrossel', pasta='2026-12-27-mito-sorvete-garganta', prefixo='sorvete', palavra='SORVETE',
 tema='Mito ou verdade: sorvete dá dor de garganta?', mito=True,
 capa=('soft-ice-cream', 'Sorvete', 'dá dor de garganta?', 'mito ou verdade'),
 veredito=('MITO', 'Quem causa a dor de garganta são vírus e bactérias, não o gelado. Sorvete e picolé podem até aliviar a dor.'),
 telas=[
  ('O que protege de verdade', 'aq', [('soap', '<b>Lavar as mãos</b> com frequência'),
                                      ('cup-with-straw', '<b>Copo e garrafinha</b> só dela'),
                                      ('syringe', '<b>Vacinas</b> em dia')]),
  ('Com moderação', 'pk', [('tooth', 'Doce todo dia pesa nos <b>dentes</b>: prefira <b>picolé de fruta</b>')]),
 ],
 legenda=f"""Sorvete dá dor de garganta? 🍦 MITO!

Quem causa a dor de garganta são vírus e bactérias, não o gelado. Sorvete e picolé podem até aliviar a dor quando a garganta está inflamada.

O que protege de verdade:
✔️ lavar as mãos com frequência
✔️ copo e garrafinha só da criança
✔️ vacinas em dia

Com moderação: doce todo dia pesa nos dentes. Prefira picolé de fruta. 😉

{FIM}

{TAGS} #mitoouverdade #sorvete #dordegarganta #verao"""),

dict(data='2026-12-28', tipo='reels', pasta='reels-27-diarreia-verao', palavra='DIARREIA',
 tema='Diarreia no verão: hidratação e sinais de alerta',
 capa=('sun', 'Diarreia', 'no verão?', 'Hidratação em primeiro lugar'),
 telas=[
  ('Hidrate', 'aq', [('cup-with-straw', '<b>Soro de reidratação</b> após cada evacuação'),
                     ('baby-bottle', 'Mantenha o <b>peito</b> e a alimentação'),
                     ('prohibited', 'Evite <b>refrigerante</b> e suco de caixinha')]),
  ('Sinais de alerta', 'nv', [('drop-of-blood', '<b>Sangue</b> nas fezes'),
                              ('droplet', 'Pouco xixi, <b>boca seca</b>, choro sem lágrima'),
                              ('sleeping-face', 'Muito <b>sonolenta</b> ou molinha'),
                              ('face-vomiting', 'Vomita <b>tudo</b> o que bebe')]),
  ('Previna', 'pk', [('soap', '<b>Mãos lavadas</b> antes de comer'),
                     ('potable-water', 'Água <b>filtrada ou fervida</b>')]),
 ],
 story=('Diarreia no verão?', 'Sinais de alerta &#9728;&#65039;'),
 legenda=f"""Diarreia no verão? Hidratação em primeiro lugar ☀️

✔️ ofereça soro de reidratação oral (do posto de saúde ou da farmácia) após cada evacuação
✔️ mantenha o peito e a alimentação, em porções menores
✔️ evite refrigerante, suco de caixinha e bebida isotônica

🚨 Procure atendimento se houver sangue nas fezes, pouco xixi, boca seca, choro sem lágrima, criança muito sonolenta ou molinha, ou se ela vomitar tudo o que bebe.

Previna: mãos lavadas antes de comer, água filtrada ou fervida e alimentos bem lavados. Remédio para diarreia, só com orientação médica.

{FIM}

{TAGS} #diarreia #desidratacao #verao #saudeinfantil"""),

dict(data='2026-12-29', tipo='carrossel', pasta='2026-12-29-kit-viagem', prefixo='viagem', palavra='VIAGEM',
 tema='Kit saúde da criança para a viagem',
 capa=('luggage', 'Kit saúde', 'para a viagem', 'o que não pode faltar na mala'),
 telas=[
  ('Documentos', 'aq', [('page-facing-up', '<b>Caderneta</b> de vacinação'),
                        ('identification-card', 'Carteirinha do <b>plano</b> e documento'),
                        ('mobile-phone', 'Contato do <b>pediatra</b> salvo')]),
  ('Na necessaire', 'pk', [('thermometer', '<b>Termômetro</b>'),
                           ('droplet', '<b>Soro fisiológico</b> para o nariz'),
                           ('lotion-bottle', '<b>Protetor solar</b> e repelente para a idade'),
                           ('pill', 'Remédios de uso contínuo <b>com a receita</b>')]),
  ('Dica', 'nv', [('magnifying-glass-tilted-left', 'Veja antes onde fica o <b>pronto-socorro infantil</b> mais perto do destino')]),
 ],
 legenda=f"""Kit saúde da criança: o que não pode faltar na mala 🧳

Documentos:
✔️ caderneta de vacinação
✔️ carteirinha do plano e documento da criança
✔️ contato do pediatra salvo no celular

Na necessaire:
✔️ termômetro
✔️ soro fisiológico para o nariz
✔️ protetor solar e repelente adequados à idade
✔️ remédios de uso contínuo, com a receita

💡 Dica: veja antes onde fica o pronto-socorro infantil mais perto do destino.

Boa viagem! 💛

{FIM}

{TAGS} #viagemcomcrianca #ferias #malademae #saudeinfantil"""),

dict(data='2026-12-30', tipo='reels', pasta='reels-28-telas-ferias', palavra='TELAS',
 tema='Telas nas férias: quanto tempo por idade',
 capa=('mobile-phone', 'Telas nas férias:', 'quanto tempo?', 'O que a SBP recomenda'),
 telas=[
  ('Por idade', 'aq', [('baby-medium-light', 'Menos de 2 anos: <b>evitar</b>'),
                       ('child-medium-light', '2 a 5 anos: até <b>1 hora por dia</b>'),
                       ('girl-medium-light', '6 a 10 anos: <b>1 a 2 horas</b> por dia'),
                       ('person-medium-light', '11 a 18 anos: <b>2 a 3 horas</b> por dia')]),
  ('Dicas', 'pk', [('crescent-moon', 'Sem telas <b>1 a 2 horas antes de dormir</b>'),
                   ('fork-and-knife', 'Refeição <b>sem tela</b>'),
                   ('soccer-ball', 'Troque por <b>brincadeira ao ar livre</b>')]),
 ],
 story=('Telas nas férias', 'Quanto tempo? &#128241;'),
 legenda=f"""Telas nas férias: quanto tempo por idade? 📱

O que a Sociedade Brasileira de Pediatria recomenda:
✔️ menos de 2 anos: evitar
✔️ 2 a 5 anos: até 1 hora por dia
✔️ 6 a 10 anos: 1 a 2 horas por dia
✔️ 11 a 18 anos: 2 a 3 horas por dia

Dicas:
✔️ sem telas 1 a 2 horas antes de dormir
✔️ refeição sem tela
✔️ troque por brincadeira ao ar livre (com protetor e água!)

Sempre com supervisão de um adulto. 💛

{FIM}

{TAGS} #telas #tempodetela #ferias #sono #desenvolvimentoinfantil"""),

dict(data='2026-12-31', tipo='reels', pasta='reels-29-reveillon', palavra='RÉVEILLON',
 tema='Réveillon seguro: fogos e barulho (Feliz 2027)',
 capa=('fireworks', 'Réveillon', 'sem susto', 'Fogos e crianças'),
 telas=[
  ('Fogos', 'nv', [('prohibited', 'Criança <b>nunca</b> solta fogos'),
                   ('straight-ruler', 'Assista de <b>longe</b>')]),
  ('Barulho', 'aq', [('headphone', '<b>Abafador</b> para bebês e crianças sensíveis'),
                     ('house', 'Um <b>canto calmo</b> para se acalmar')]),
  ('Queimou?', 'pk', [('droplet', '<b>Água corrente</b> por 10 a 20 minutos'),
                      ('prohibited', 'Nada de <b>pasta de dente ou manteiga</b>'),
                      ('eye', 'Atingiu o <b>olho</b>? Pronto-socorro, sem esfregar')]),
  ('Feliz 2027!', 'pk', [('sparkles', 'Um ano novo com <b>saúde</b> para toda a família')]),
 ],
 story=('Réveillon sem susto', 'Feliz 2027! &#127878;'),
 legenda=f"""Réveillon sem susto: fogos e crianças 🎆

Fogos:
✔️ criança nunca solta fogos, nem os "pequenos"
✔️ assista de longe

Barulho:
✔️ abafador de ouvido para bebês e crianças sensíveis ao barulho
✔️ um canto calmo da casa para ela se acalmar

Queimou? Água corrente por 10 a 20 minutos, nada de pasta de dente ou manteiga. Se atingir o olho, pronto-socorro na hora, sem esfregar.

Feliz 2027! Um ano novo com muita saúde para toda a família. 💛

{FIM}

{TAGS} #reveillon #anonovo #fogos #dezembrovermelho #segurancainfantil"""),
]
