"""NEWTON PROV · arma los mails mensuales de todos los proveedores.

Uso:
  python3 armar_mes.py <hoja1.txt> <contactos.tsv> <mapeo.json> <novedades.json> <salida_dir>

- hoja1.txt: texto de la hoja 1 del "01 - Informe de Proveedores Newton - MMM AAAA.xlsx"
  tal como lo devuelve read_file_content de Drive (filas separadas por " ,").
- contactos.tsv: proveedor <TAB> mail principal <TAB> otros mails (separados por coma),
  copiado de la planilla "Contactos de proveedores - VIETUR", pestaña Contactos.
- mapeo.json: alias de nombres del informe, grupos (varias líneas, un proveedor) y exclusiones.
- novedades.json: [{"titulo": "...", "texto": "..."}] ya aprobadas por Agustín.
Salida: un .html por proveedor (el logo va como adjunto inline cid:att0), envios.json y reporte.md.
Reglas: decisiones/2026-12-07_1315, _1345 y _1400_newton-prov.md.
"""
import json, os, re, sys, unicodedata

MESES = {"ENE": "enero", "FEB": "febrero", "MAR": "marzo", "ABR": "abril", "MAY": "mayo", "JUN": "junio",
         "JUL": "julio", "AGO": "agosto", "SEP": "septiembre", "OCT": "octubre", "NOV": "noviembre", "DIC": "diciembre"}
UMBRAL = 20  # caso raro: baja contra el mes anterior Y contra el año anterior, con alguna de 20% o más
AZUL = "#0b4f86"; AZUL_OSC = "#08365c"; VERDE = "#1a8f4c"; GRIS = "#6e6e6e"


def miles(n):
    return f"{n:,}".replace(",", ".")


def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def num(x):
    x = x.strip()
    return int(x) if x.isdigit() else None


def corto(rot):  # "OCT 2025" -> "OCT 25"
    m, a = rot.split()
    return f"{m} {a[-2:]}"


def largo(rot):  # "OCT 26" -> "octubre 2026"
    m, a = rot.split()
    a = a if len(a) == 4 else "20" + a
    return f"{MESES[m]} {a}"


def leer_hoja(path):
    txt = open(path, encoding="utf-8").read()
    filas = [f.split(",") for f in txt.split(" ,")]
    head = next(f for f in filas if f and f[0].strip() == "Proveedor")
    meses = [h.strip() for h in head[1:] if re.match(r"^[A-Z]{3} \d{2,4}$", h.strip())]
    datos = {}
    for f in filas:
        nombre = f[0].strip()
        if not nombre or nombre == "Proveedor" or len(f) < len(meses) + 1:
            continue
        datos[nombre] = [num(v) for v in f[1:len(meses) + 1]]
    return meses, datos


def circ(n):
    return "circuito" if n == 1 else "circuitos"


def sus(n):  # Agustín, 23/12/2026
    return "Vuestro circuito publicado al cierre del mes" if n == 1 else "Vuestros circuitos publicados al cierre del mes"


def var(a, b):
    if a is None or not b:
        return None
    return (a - b) / b * 100


def fmt_var(v):
    if v is None:
        return "Sin dato previo", GRIS
    s = ("+" if v > 0 else "") + f"{v:.1f}%".replace(".", ",")
    return s, (VERDE if v > 0 else GRIS)


def tile(rotulo, ant, v):
    txt, color = fmt_var(v)
    pie = f"{miles(ant)} {circ(ant)}" if ant is not None else "&nbsp;"
    return f"""<td width="50%" style="padding:6px;" valign="top">
<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#f1f6fb" style="background-color:#f1f6fb;border-radius:8px;"><tr><td style="padding:14px 16px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:12px;color:#4d5d6a;text-transform:uppercase;letter-spacing:.5px;">{rotulo}</div>
<div style="font-size:22px;font-weight:bold;color:{color};padding-top:4px;">{txt}</div>
<div style="font-size:13px;color:#4d5d6a;padding-top:2px;">{pie}</div>
</td></tr></table></td>"""


def grafico(meses, valores, alto=150):
    vals = [v or 0 for v in valores]
    vmax = max(vals) or 1
    celdas = ""
    for i, (m, v) in enumerate(zip(meses, vals)):
        ult = i == len(vals) - 1
        color = AZUL if ult else "#abd3ee"
        txt = AZUL if ult else GRIS
        peso = "bold" if ult else "normal"
        h = max(2, round(alto * v / vmax))
        celdas += (f'<td valign="bottom" align="center" style="padding:0 1px;font-family:Arial,Helvetica,sans-serif;">'
                   f'<div style="font-size:9px;letter-spacing:-0.3px;color:{txt};font-weight:{peso};padding-bottom:3px;white-space:nowrap;">{miles(v)}</div>'
                   f'<div style="height:{h}px;line-height:{h}px;font-size:1px;background-color:{color};border-radius:3px 3px 0 0;">&nbsp;</div>'
                   f'<div style="font-size:10px;color:{txt};font-weight:{peso};padding-top:5px;line-height:12px;">{m.replace(" ", "<br>")}</div></td>')
    return f'<table width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;"><tr>{celdas}</tr></table>'


def detalle(lineas, rot_ant, rot_aa):
    td = 'style="padding:8px 0;border-bottom:1px solid #e3e8ec;font-family:Arial,Helvetica,sans-serif;font-size:{fs}px;color:{c};{x}"'
    filas = ""
    for rot, serie in lineas:
        a = fmt_var(var(serie[-1], serie[-2]))
        b = fmt_var(var(serie[-1], serie[0]))
        filas += ("<tr>"
                  f'<td {td.format(fs=14, c="#333", x="")}>{rot}</td>'
                  f'<td align="right" {td.format(fs=14, c=AZUL, x="font-weight:bold;")}>{miles(serie[-1] or 0)}</td>'
                  f'<td align="right" {td.format(fs=13, c=a[1], x="")}>{a[0]}</td>'
                  f'<td align="right" {td.format(fs=13, c=b[1], x="")}>{b[0]}</td></tr>')
    th = 'style="padding:0 0 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#4d5d6a;text-transform:uppercase;"'
    return (f'<tr><td style="padding:14px 30px 0 30px;"><table width="100%" cellpadding="0" cellspacing="0">'
            f'<tr><td {th}>Detalle</td><td align="right" {th}>Circuitos</td><td align="right" {th}>vs. {rot_ant}</td>'
            f'<td align="right" {th}>vs. {rot_aa}</td></tr>{filas}</table></td></tr>')


def html(prov, meses13, total, lineas, novedades):
    rot_mes, rot_ant, rot_aa = largo(meses13[-1]), largo(meses13[-2]), largo(meses13[0])
    # Cada novedad en su propia tarjeta numerada (Agustín, 23/12/2026: que no sea todo texto plano).
    nov = "".join(
        f'<tr><td style="padding:0 0 12px 0;">'
        f'<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#f1f6fb" style="background-color:#f1f6fb;border-left:4px solid {AZUL};border-radius:6px;"><tr>'
        f'<td width="34" valign="top" style="padding:14px 0 14px 14px;">'
        f'<div style="width:26px;height:26px;line-height:26px;border-radius:13px;background-color:{AZUL};color:#ffffff;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;">{i}</div></td>'
        f'<td valign="top" style="padding:14px 16px 14px 12px;font-family:Arial,Helvetica,sans-serif;">'
        f'<div style="font-size:15px;font-weight:bold;color:{AZUL};line-height:20px;">{n["titulo"]}</div>'
        f'<div style="font-size:14px;line-height:21px;color:#333;padding-top:4px;">{n["texto"]}</div></td></tr></table></td></tr>'
        for i, n in enumerate(novedades, 1))
    det = detalle(lineas, rot_ant, rot_aa) if len(lineas) > 1 else ""
    return f"""<!doctype html><html><body style="margin:0;padding:0;background-color:#eef2f5;">
<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#eef2f5" style="background-color:#eef2f5;"><tr><td align="center" style="padding:24px 12px;">
<table width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:10px;overflow:hidden;">
<tr><td align="center" bgcolor="{AZUL_OSC}" style="background-color:{AZUL_OSC};padding:24px 20px 22px 20px;">
<img src="cid:att0" width="120" height="120" alt="Newton" style="display:block;border:0;width:120px;height:120px;">
<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#ffffff;letter-spacing:1.5px;text-transform:uppercase;padding-top:12px;">Actualización mensual · {rot_mes}</div>
<div style="font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:bold;color:#ffffff;padding-top:6px;">{prov} en Newton</div>
</td></tr>
<tr><td style="padding:26px 30px 6px 30px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#333;">
Estimado equipo de {prov},<br><br>Les compartimos información de {prov} en Newton y las novedades y mejoras que se han implementado en el buscador en el último mes.
</td></tr>
<tr><td align="center" style="padding:14px 30px 4px 30px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:48px;font-weight:bold;color:{AZUL};line-height:52px;">{miles(total[-1])}</div>
<div style="font-size:14px;color:#4d5d6a;">{sus(total[-1])}</div>
</td></tr>
<tr><td style="padding:12px 24px 0 24px;"><table width="100%" cellpadding="0" cellspacing="0"><tr>
{tile('vs. ' + rot_ant, total[-2], var(total[-1], total[-2]))}{tile('vs. ' + rot_aa, total[0], var(total[-1], total[0]))}
</tr></table></td></tr>
{det}
<tr><td style="padding:22px 30px 0 30px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:13px;color:#4d5d6a;text-transform:uppercase;letter-spacing:.5px;padding-bottom:8px;">Evolución de los últimos 12 meses</div>
{grafico([corto(m) for m in meses13[1:]], total[1:])}
</td></tr>
<tr><td style="padding:26px 30px 6px 30px;"><div style="border-top:1px solid #e3e8ec;"></div></td></tr>
<tr><td style="padding:10px 30px 4px 30px;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:bold;color:{AZUL};">Novedades de Newton</td></tr>
<tr><td style="padding:8px 30px 4px 30px;"><table width="100%" cellpadding="0" cellspacing="0">{nov}</table></td></tr>
<tr><td style="padding:6px 30px 26px 30px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#333;">
Estamos a disposición.<br><br>Cordiales saludos,<br><b>Agustín Koatz</b><br>Director Comercial
</td></tr>
<tr><td align="center" bgcolor="{AZUL_OSC}" style="background-color:{AZUL_OSC};padding:16px 20px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#ffffff;">
Newton: el buscador inteligente de circuitos
</td></tr>
</table></td></tr></table></body></html>"""


def texto_plano(prov, meses13, total, novedades):
    rm, ra, raa = largo(meses13[-1]), largo(meses13[-2]), largo(meses13[0])
    lin = [f"Estimado equipo de {prov},", "",
           f"Les compartimos información de {prov} en Newton y las novedades y mejoras que se han implementado en el buscador en el último mes.", "",
           f"{miles(total[-1])} · {sus(total[-1])}",
           f"Vs. {ra}: {fmt_var(var(total[-1], total[-2]))[0]}",
           f"Vs. {raa}: {fmt_var(var(total[-1], total[0]))[0]}", "", "Novedades de Newton"]
    for i, n in enumerate(novedades, 1):
        lin += ["", f"{i}. {n['titulo']}", n["texto"]]
    lin += ["", "Estamos a disposición.", "", "Cordiales saludos,", "Agustín Koatz", "Director Comercial", "",
            "Newton: el buscador inteligente de circuitos"]
    return "\n".join(lin)


def main(hoja, contactos, mapeo, novedades, out):
    meses, datos = leer_hoja(hoja)
    meses13 = meses[-13:]
    mp = json.load(open(mapeo, encoding="utf-8"))
    nov = json.load(open(novedades, encoding="utf-8"))
    cont = {}
    for linea in open(contactos, encoding="utf-8"):
        p = linea.rstrip("\n").split("\t")
        if len(p) >= 2 and p[1].strip():
            otros = p[2] if len(p) > 2 else ""
            cont[p[0].strip()] = (p[1].strip(), [m.strip() for m in otros.split(",") if m.strip()])
    en_grupo = {n: (g, r) for g, ls in mp["grupos"].items() for n, r in ls}
    provs, sin_contacto = {}, []
    for nombre, serie in datos.items():
        if nombre in mp["excluir"]:
            continue
        s13 = serie[-13:]
        if nombre in en_grupo:
            g, r = en_grupo[nombre]
            provs.setdefault(g, []).append((r, s13))
            continue
        c = mp["alias"].get(nombre, nombre)
        if c not in cont:
            sin_contacto.append(nombre)
            continue
        provs.setdefault(c, []).append((c, s13))
    os.makedirs(out, exist_ok=True)
    envios, sin_circ = [], []
    for prov, lineas in sorted(provs.items()):
        cols = list(zip(*[s for _, s in lineas]))
        total = [sum(x for x in col if x is not None) if any(x is not None for x in col) else None for col in cols]
        if not total[-1]:
            sin_circ.append(prov)
            continue
        f = slug(prov) + ".html"
        open(os.path.join(out, f), "w", encoding="utf-8").write(html(prov, meses13, total, lineas, nov))
        para, cc = cont[prov]
        vm, va = var(total[-1], total[-2]), var(total[-1], total[0])
        revisar = vm is not None and va is not None and vm < 0 and va < 0 and min(vm, va) <= -UMBRAL
        envios.append({"proveedor": prov, "para": [para], "cc": cc, "revisar": revisar,
                       "asunto": f"Newton | Actualización de {largo(meses13[-1])} · {prov}",
                       "html": f, "texto": texto_plano(prov, meses13, total, nov), "circuitos": total[-1]})
    json.dump(envios, open(os.path.join(out, "envios.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    sin_datos = sorted(c for c in cont if c not in provs)
    directos = [e for e in envios if not e["revisar"]]
    raros = [e for e in envios if e["revisar"]]
    rep = [f"# Envío {largo(meses13[-1])}", "", f"Salen directo: {len(directos)} · Casos raros para Agustín: {len(raros)}", ""]
    rep += [f"- {e['proveedor']}: {miles(e['circuitos'])} {circ(e['circuitos'])} · para {e['para'][0]}"
            + (f" · cc {len(e['cc'])}" if e["cc"] else "") for e in directos]
    rep += ["", f"Casos raros (bajan contra el mes anterior y contra el año anterior, alguna {UMBRAL}% o más; no salen sin OK de Agustín):"]
    rep += [f"- {e['proveedor']}: {miles(e['circuitos'])} {circ(e['circuitos'])}" for e in raros] or ["- ninguno"]
    rep += ["", "Sin circuitos este mes (no se les manda): " + (", ".join(sin_circ) or "ninguno"),
            "En el informe sin contacto en la planilla: " + (", ".join(sin_contacto) or "ninguno"),
            "En la planilla sin datos en el informe: " + (", ".join(sin_datos) or "ninguno")]
    open(os.path.join(out, "reporte.md"), "w", encoding="utf-8").write("\n".join(rep) + "\n")
    print("\n".join(rep))


if __name__ == "__main__":
    main(*sys.argv[1:6])
