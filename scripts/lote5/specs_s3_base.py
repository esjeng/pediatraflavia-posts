from specs_base import flavia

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
