"""Arma el mail diario "BRIEFING + ARRANQUE DEL DÍA" con el formato HTML original del briefing.

Lo usa GMAIL en la tarea "Arranque del día" (y en la pasada de las 11:20 si el briefing llegó tarde).
No usa la red: el briefing ya viene verificado por BRIEFING. Reusa la plantilla de briefing.py
(mismos estilos, tarjetas y tipografía), para que todo el mail tenga el formato original.

Uso:
  python3 mail_arranque.py --arranque arranque.md --dia "MIÉRCOLES 09/12" [--briefing estado/briefing/AAAA-MM-DD.json] [--out /tmp/arranque]
  python3 mail_arranque.py --solo-briefing --briefing estado/briefing/AAAA-MM-DD.json [--out /tmp/arranque]

arranque.md: el texto del Arranque en Markdown simple, como ya lo escribe GMAIL.
  ### Título de sección   -> encabezado de sección (la que empieza con "0)" va en recuadro destacado)
  #### Subtítulo          -> subtítulo
  * ítem / - ítem         -> viñeta (con 2 o más espacios adelante, viñeta anidada)
  *negrita* o **negrita** -> negrita
  [texto](https://...)    -> link
  línea suelta            -> párrafo
Salida: <out>/mail.html (htmlBody), <out>/mail.txt (body) y la línea del asunto.
"""
import sys, os, re, json, html

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from briefing import A, PIE, rep, E  # plantilla original del briefing (22/11/2026)

FONDO = '<body style="margin:0;padding:22px 10px;background:#f4f5f3;font-family:Arial,Helvetica,sans-serif;color:#202428">'
TARJETA = '<div style="max-width:680px;margin:auto;background:#fff;border:1px solid #e1e3e4;border-radius:10px;padding:28px">'
ROTULO = '<div style="font-size:10px;color:#767e83;letter-spacing:1.4px;font-weight:bold">%s</div>'
PARTE = '<div style="font-size:11px;color:#22272a;letter-spacing:2px;font-weight:700;margin:0 0 14px">%s</div>'
H2 = '<h2 style="font-size:23px;margin:6px 0">%s</h2>'
CORTE_FINO = '<div style="border-top:2px solid #22272a;margin:22px 0 18px"></div>'
CORTE_GRUESO = '<div style="border-top:3px solid #202428;margin:32px 0 19px"></div>'
LINK = '<a href="%s" style="color:#285b80;text-decoration:underline">%s</a>'


def inline(t):
    """Escapa y convierte links y negritas del Markdown simple."""
    partes, out, pos = [], '', 0
    for m in re.finditer(r'\[([^\]]*)\]\((https?://[^)\s]+)\)', t):
        out += fmt(t[pos:m.start()]) + LINK % (html.escape(m.group(2), quote=True), fmt(m.group(1)) or 'link')
        pos = m.end()
    return out + fmt(t[pos:])


def fmt(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*([^*\n]+?)\*(?![\w*])', r'<strong>\1</strong>', s)
    return s


def arranque_html(md):
    """Markdown simple del Arranque -> bloques con los estilos del briefing."""
    out, lista, seccion_abierta = [], [], None  # lista: pila de niveles abiertos

    def cerrar_listas(hasta=0):
        while len(lista) > hasta:
            lista.pop()
            out.append('</li></ul>')

    def cerrar_seccion():
        nonlocal seccion_abierta
        cerrar_listas()
        if seccion_abierta == 'destacado':
            out.append('</div>')
        seccion_abierta = None

    for raw in md.splitlines():
        line = raw.rstrip()
        if not line.strip():
            continue
        if re.fullmatch(r'\s*-{3,}\s*', line):
            continue
        m = re.match(r'#{2,3}\s+(.*)', line)
        if m:
            cerrar_seccion()
            titulo = m.group(1).strip()
            out.append('<div style="border-top:1px solid #e1e3e4;margin:24px 0 14px"></div>')
            if re.match(r'0\)', titulo):
                out.append('<div style="background:#f4f5f3;border:1px solid #d6d9da;border-left:4px solid #22272a;border-radius:8px;padding:14px 16px;margin:6px 0 4px">')
                seccion_abierta = 'destacado'
            else:
                seccion_abierta = 'normal'
            out.append('<h3 style="font-size:18px;line-height:1.28;margin:0 0 8px;color:#1d2328">%s</h3>' % inline(titulo))
            continue
        m = re.match(r'#{4,}\s+(.*)', line)
        if m:
            cerrar_listas()
            out.append('<p style="font-size:13px;font-weight:700;color:#596168;margin:12px 0 6px">%s</p>' % inline(m.group(1).strip()))
            continue
        m = re.match(r'(\s*)[*-]\s+(.*)', line)
        if m:
            nivel = 1 + len(m.group(1).replace('\t', '   ')) // 2
            nivel = min(nivel, len(lista) + 1)
            if nivel > len(lista):
                out.append('<ul style="margin:4px 0 8px;padding-left:20px;font-size:14px;line-height:1.5;color:#30363a">')
                lista.append(nivel)
            else:
                cerrar_listas(nivel)
                out.append('</li>')
            out.append('<li style="margin:0 0 6px">' + inline(m.group(2).strip()))
            continue
        cerrar_listas()
        out.append('<p style="font-size:14px;line-height:1.5;margin:0 0 8px;color:#30363a">%s</p>' % inline(line.strip()))
    cerrar_seccion()
    return ''.join(out)


def briefing_html(j):
    """Cuerpo del briefing exactamente con los bloques de la plantilla original."""
    bl = {}
    for k, F, L in [('infobae', 'INFOBAE', 'Por qué importa'), ('ladevi', 'LADEVI', 'Lectura comercial')]:
        bl[k] = ''.join(rep(A, {'N': str(i), 'F': F, 'D': E(n['fecha']), 'T': E(n['titulo']), 'R': E(n['resumen']),
                                'L': L, 'X': E(n['analisis']), 'U': E(n['url'])}) for i, n in enumerate(j[k], 1))
    return (ROTULO % 'BLOQUE 1' + H2 % 'Actualidad | Infobae' + bl['infobae'] + CORTE_GRUESO
            + ROTULO % 'BLOQUE 2' + H2 % 'Radar del turismo y la competencia | Ladevi' + bl['ladevi']
            + '<div style="padding:22px 0 8px"><strong>En el radar</strong><p style="font-size:13px;line-height:1.5;color:#596168">%s</p></div>' % E(j['radar'])
            + '<div style="border-top:1px solid #e1e3e4;margin-top:6px;padding-top:15px;color:#858b90;font-size:11px;line-height:1.5">%s</div>' % PIE)


def briefing_txt(j):
    t = ['BRIEFING | INFOBAE + LADEVI', j['fecha'], '']
    for k, F, L in [('infobae', 'INFOBAE', 'Por qué importa'), ('ladevi', 'LADEVI', 'Lectura comercial')]:
        for i, n in enumerate(j[k], 1):
            t += [f"{F} #{i} · {n['titulo'].strip()}", n['resumen'].strip(), f"{L}: {n['analisis'].strip()}", n['url'].strip(), '']
    return t + ['EN EL RADAR', j['radar'].strip(), '', PIE]


def doc(cuerpo):
    return ('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>'
            + FONDO + TARJETA + cuerpo + '</div></body></html>')


def arg(a, k, d=None):
    return a[a.index(k) + 1] if k in a else d


def main(a):
    out = arg(a, '--out', '/tmp/arranque')
    os.makedirs(out, exist_ok=True)
    bpath = arg(a, '--briefing')
    j = json.load(open(bpath)) if bpath and os.path.exists(bpath) else None
    err = []
    if j:
        for k in ('fecha', 'infobae', 'ladevi', 'radar'):
            if k not in j:
                err.append(f'briefing sin el campo {k}')

    if '--solo-briefing' in a:
        if not j:
            sys.exit('ERROR: --solo-briefing necesita --briefing con un JSON que exista')
        cuerpo = ('<div style="font-size:10px;letter-spacing:2px;font-weight:700;color:#777d82">BRIEFING PERSONALIZADO · INFOBAE + LADEVI</div>'
                  '<h1 style="font-size:29px;line-height:1.13;margin:12px 0 8px">Lo importante de hoy</h1>'
                  '<div style="font-size:13px;color:#697177">%s · Lectura estimada: 5–7 minutos</div>' % E(j['fecha'])
                  + '<p style="font-size:13px;line-height:1.5;color:#596268;margin:16px 0">Una selección de noticias importantes y movimientos de la competencia, con contexto breve y enlaces originales.</p>'
                  + CORTE_FINO + briefing_html(j))
        asunto = 'Briefing diario | Infobae + Ladevi | %s' % j['fecha']
        txt = briefing_txt(j)
    else:
        md = open(arg(a, '--arranque')).read()
        dia = arg(a, '--dia', '').upper()
        asunto = ('BRIEFING + ARRANQUE DEL DÍA | %s' % dia).strip(' |')
        cuerpo = ('<div style="font-size:10px;letter-spacing:2px;font-weight:700;color:#777d82">BRIEFING + ARRANQUE DEL DÍA</div>'
                  '<h1 style="font-size:29px;line-height:1.13;margin:12px 0 8px">Lo importante de hoy</h1>'
                  '<div style="font-size:13px;color:#697177">%s</div>' % E(dia))
        if j:
            cuerpo += ('<p style="font-size:13px;line-height:1.5;color:#596268;margin:16px 0">Primero el briefing de Infobae y Ladevi. Después, el arranque del día.</p>'
                       + CORTE_FINO + PARTE % 'PARTE 1 · BRIEFING' + briefing_html(j))
            txt = briefing_txt(j) + ['', '=' * 40, '']
        else:
            cuerpo += CORTE_FINO + '<p style="font-size:14px;line-height:1.5;color:#596168;margin:0">Briefing no disponible hoy.</p>'
            txt = ['Briefing no disponible hoy.', '', '=' * 40, '']
        cuerpo += CORTE_GRUESO + PARTE % 'PARTE 2 · ARRANQUE' + H2 % 'Arranque del día' + arranque_html(md)
        txt += ['ARRANQUE DEL DÍA', ''] + [l for l in md.splitlines()]

    h = doc(cuerpo)
    if h.count('<div') != h.count('</div>'):
        err.append('divs desbalanceados')
    if h.count('<ul') != h.count('</ul>'):
        err.append('listas desbalanceadas')
    if re.search(r'%[A-Z]+%', h):
        err.append('marcador sin reemplazar')
    open(out + '/mail.html', 'w').write(h)
    open(out + '/mail.txt', 'w').write('\n'.join(txt))
    print(f'ASUNTO: {asunto}\nHTML: {out}/mail.html ({len(h)} caracteres)\nTXT: {out}/mail.txt')
    print('ERRORES:\n' + '\n'.join(err) if err else 'OK: sin errores')


if __name__ == '__main__':
    main(sys.argv[1:])
