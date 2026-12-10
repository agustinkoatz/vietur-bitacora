"""Convierte el HTML del resumen semanal de Newton en los pedidos de update_doc para sumar la semana al final del Doc historial.

Uso: python3 -I html2docs.py RESUMEN.html INDICE_FINAL_MENOS_1 REVISION_ID SALIDA.json "Semana DD/MM al DD/MM/AAAA"
- INDICE_FINAL_MENOS_1: "body end" menos 1, que da docs_index.py outline (skill google-workspace) sobre el read_doc guardado.
- REVISION_ID: el revisionId de ese mismo read_doc.
- SALIDA.json: documentId, requests y writeControl, listos para mcp__Google_Docs__update_doc.
Procesa h2/h3/p/ul/ol/li/b/i/a. Ignora estilos inline, asi que sirve con el diseno nuevo: las barras de seccion
pasan a titulos H3 y los cuadros de numeros y las pastillas se omiten.
"""
import sys, json, re
from html.parser import HTMLParser
html, at, rev, out, titulo = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5]
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.paras=[]; s.cur=None; s.fmt=[]; s.link=None; s.depth=0; s.stack=[]; s.skip=0; s.divs=[]
    def start_para(s,kind,level=0):
        s.end_para(); s.cur={'kind':kind,'level':level,'runs':[]}
    def end_para(s):
        if s.cur and ''.join(r[0] for r in s.cur['runs']).strip():
            s.cur['runs'][0][0]=s.cur['runs'][0][0].lstrip(); s.cur['runs'][-1][0]=s.cur['runs'][-1][0].rstrip()
            s.paras.append(s.cur)
        s.cur=None
    def handle_starttag(s,t,a):
        a=dict(a); st=(a.get('style') or '').replace(' ','')
        if t=='table' or (t=='span' and 'border-radius:999px' in st): s.skip+=1; return
        if t=='div':
            bar=('background-color:#1e3a8a' in st or 'background-color:#991b1b' in st)
            s.divs.append(bar)
            if bar: s.start_para('h3')
            return
        if t in('h2','h3','p'): s.start_para(t)
        elif t in('ul','ol'): s.depth+=1; s.end_para()
        elif t=='li': s.start_para('li',s.depth-1)
        elif t=='b': s.fmt.append('b')
        elif t=='i': s.fmt.append('i')
        elif t=='a': s.link=a.get('href')
        elif t=='br': s.data(' ')
    def handle_endtag(s,t):
        if t=='table' or (t=='span' and s.skip and s.cur is None): s.skip=max(0,s.skip-1); return
        if t=='span' and s.skip: s.skip-=1; return
        if t=='div':
            if s.divs and s.divs.pop(): s.end_para()
            return
        if t in('h2','h3','p','li'): s.end_para()
        elif t in('ul','ol'): s.depth-=1; s.end_para()
        elif t in('b','i'):
            if t in s.fmt: s.fmt.reverse(); s.fmt.remove(t); s.fmt.reverse()
        elif t=='a': s.link=None
    def data(s,d):
        if s.skip: return
        if s.cur is None:
            if not d.strip(): return
            s.cur={'kind':'p','level':0,'runs':[]}
        d=re.sub(r'\s+',' ',d)
        s.cur['runs'].append([d,'b' in s.fmt,'i' in s.fmt,s.link])
    def handle_data(s,d): s.data(d)
p=P(); p.feed(open(html).read()); p.end_para()
paras=p.paras
paras[0]['runs']=[[titulo,False,False,None]]  # el primer parrafo (titulo del mail) pasa a ser el H2 de la semana
def u16(x): return len(x.encode('utf-16-le'))//2
text=''; styles=[]; heads=[]; lists=[]; cur_list=None
pos=at+1  # after leading newline
for pr in paras:
    tabs='\t'*pr['level'] if pr['kind']=='li' else ''
    start=pos; line=tabs; pos+=u16(tabs)
    for r in pr['runs']:
        t=r[0]
        if not t: continue
        s=pos; line+=t; pos+=u16(t)
        if r[1] or r[2] or r[3]: styles.append((s,pos,r[1],r[2],r[3]))
    text+='\n'+line if text else line
    pend=pos; pos+=1  # newline
    if pr['kind'] in('h2','h3'): heads.append((start,pend,'HEADING_2' if pr['kind']=='h2' else 'HEADING_3'))
    if pr['kind']=='li':
        if cur_list and cur_list[1]==start-1: cur_list[1]=pend
        else:
            cur_list=[start,pend]; lists.append(cur_list)
    else: cur_list=None
full='\n'+text
end=at+u16(full)
reqs=[{'insertText':{'location':{'index':at},'text':full}},
      {'updateParagraphStyle':{'range':{'startIndex':at+1,'endIndex':end},'paragraphStyle':{'namedStyleType':'NORMAL_TEXT'},'fields':'namedStyleType'}},
      {'updateTextStyle':{'range':{'startIndex':at+1,'endIndex':end},'textStyle':{},'fields':'bold,italic,link'}}]
for s,e,n in heads: reqs.append({'updateParagraphStyle':{'range':{'startIndex':s,'endIndex':e},'paragraphStyle':{'namedStyleType':n},'fields':'namedStyleType'}})
for s,e,b,i,l in styles:
    ts={}; f=[]
    if b: ts['bold']=True; f.append('bold')
    if i: ts['italic']=True; f.append('italic')
    if l: ts['link']={'url':l}; f.append('link')
    reqs.append({'updateTextStyle':{'range':{'startIndex':s,'endIndex':e},'textStyle':ts,'fields':','.join(f)}})
for s,e in reversed(lists): reqs.append({'createParagraphBullets':{'range':{'startIndex':s,'endIndex':e},'bulletPreset':'BULLET_DISC_CIRCLE_SQUARE'}})
json.dump({'documentId':'1zr_57QoClJHvNZ9syn2tXRy0QJKRB4nik1gDjIYKX5w','requests':reqs,'writeControl':{'requiredRevisionId':rev}},open(out,'w'),ensure_ascii=False)
# createParagraphBullets borra los tabs iniciales de cada viñeta anidada: el fin real del documento queda corrido
tabs_quitados=sum(pr['level'] for pr in paras if pr['kind']=='li')
proximo_at=end-tabs_quitados
print(len(paras),'paras',len(reqs),'reqs',len(lists),'lists','end',end)
print('proximo_at',proximo_at)
print(full[:600])
