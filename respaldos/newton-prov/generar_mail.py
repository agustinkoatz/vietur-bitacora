"""NEWTON PROV · genera el mail mensual de un proveedor (HTML + gráfico PNG).

Uso: python3 generar_mail.py datos.json salida_dir
datos.json:
{
  "proveedor": "Europamundo", "saludo_nombre": "Agustín",
  "mes": "OCT 2026", "mes_largo": "octubre 2026",
  "meses": ["NOV 25", ..., "OCT 26"],        # 13 rótulos, el último es el mes informado
  "valores": [2911, ..., 3224],              # 13 valores (mismo mes del año anterior primero)
  "novedades": [{"titulo": "...", "texto": "..."}]
}
Salida: mail.html (img src cid:att0 = logo; el gráfico va en HTML puro).
"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont

AZUL = (6, 95, 155); AZUL_CLARO = (171, 211, 238); GRIS = (110, 110, 110); VERDE = "#1a8f4c"
FONT = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
FONT_B = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

def miles(n):
    return f"{n:,}".replace(",", ".")

def variacion(act, ant):
    if not ant:
        return None
    return (act - ant) / ant * 100

def grafico(meses, valores, path):
    W, H, S = 560, 250, 2
    im = Image.new("RGB", (W * S, H * S), "white"); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(FONT, 11 * S); fb = ImageFont.truetype(FONT_B, 11 * S)
    top, bot, left, right = 30, 40, 10, 10
    n = len(valores); slot = (W - left - right) / n; bw = slot * 0.62
    vmax = max(valores) or 1
    for i, (m, v) in enumerate(zip(meses, valores)):
        x0 = left + i * slot + (slot - bw) / 2
        h = (H - top - bot) * v / vmax
        y0 = H - bot - h
        ultimo = i == n - 1
        d.rounded_rectangle([x0 * S, y0 * S, (x0 + bw) * S, (H - bot) * S], radius=3 * S,
                            fill=AZUL if ultimo else AZUL_CLARO)
        t = miles(v); fnt = fb if ultimo else f
        tw = d.textlength(t, font=fnt)
        d.text(((x0 + bw / 2) * S - tw / 2, (y0 - 16) * S), t, font=fnt, fill=AZUL if ultimo else GRIS)
        mw = d.textlength(m, font=fnt)
        d.text(((x0 + bw / 2) * S - mw / 2, (H - bot + 8) * S), m, font=fnt, fill=AZUL if ultimo else GRIS)
    d.line([left * S, (H - bot) * S, (W - right) * S, (H - bot) * S], fill=(220, 220, 220), width=S)
    im.save(path, optimize=True)

def grafico_html(meses, valores, alto=150):
    vmax = max(valores) or 1
    celdas = ""
    for i, (m, v) in enumerate(zip(meses, valores)):
        ult = i == len(valores) - 1
        color = "#065f9b" if ult else "#abd3ee"
        txt = "#065f9b" if ult else "#6e6e6e"
        peso = "bold" if ult else "normal"
        h = max(2, round(alto * v / vmax))
        celdas += (f'<td valign="bottom" align="center" style="padding:0 1px;font-family:Arial,Helvetica,sans-serif;">'
                   f'<div style="font-size:9px;letter-spacing:-0.3px;color:{txt};font-weight:{peso};padding-bottom:3px;white-space:nowrap;">{miles(v)}</div>'
                   f'<div style="height:{h}px;line-height:{h}px;font-size:1px;background:{color};border-radius:3px 3px 0 0;">&nbsp;</div>'
                   f'<div style="font-size:10px;color:{txt};font-weight:{peso};padding-top:5px;line-height:12px;">{m.replace(' ', '<br>')}</div></td>')
    return f'<table width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;"><tr>{celdas}</tr></table>'

def tile(rotulo, valor_ant, var):
    if var is None:
        txt, color = "sin dato", "#6e6e6e"
    else:
        signo = "+" if var > 0 else ""
        txt = f"{signo}{var:.1f}%".replace(".", ",")
        color = VERDE if var > 0 else "#6e6e6e"
    return f"""<td width="50%" style="padding:6px;" valign="top">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f8fc;border-radius:8px;"><tr><td style="padding:14px 16px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:12px;color:#5b6b78;text-transform:uppercase;letter-spacing:.5px;">{rotulo}</div>
<div style="font-size:22px;font-weight:bold;color:{color};padding-top:4px;">{txt}</div>
<div style="font-size:13px;color:#5b6b78;padding-top:2px;">{miles(valor_ant) if valor_ant else '-'} circuitos</div>
</td></tr></table></td>"""

def html(dat):
    m, v = dat["meses"], dat["valores"]
    act = v[-1]
    var_m = variacion(act, v[-2]); var_a = variacion(act, v[0])
    nov = "".join(f"""<tr><td style="padding:0 0 14px 0;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:15px;font-weight:bold;color:#065f9b;">{n['titulo']}</div>
<div style="font-size:14px;line-height:21px;color:#333;padding-top:3px;">{n['texto']}</div></td></tr>""" for n in dat["novedades"])
    return f"""<!doctype html><html><body style="margin:0;padding:0;background:#eef2f5;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f5;"><tr><td align="center" style="padding:24px 12px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;">
<tr><td align="center" style="background:#065f9b;padding:22px 20px 18px 20px;">
<img src="cid:att0" width="120" height="120" alt="Newton" style="display:block;border:0;width:120px;height:120px;">
<div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#cfe6f6;letter-spacing:1.5px;text-transform:uppercase;padding-top:10px;">Actualización mensual · {dat['mes_largo']}</div>
<div style="font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:bold;color:#ffffff;padding-top:4px;">{dat['proveedor']} en Newton</div>
</td></tr>
<tr><td style="padding:26px 30px 6px 30px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#333;">
{dat['intro_html']}
</td></tr>
<tr><td align="center" style="padding:14px 30px 4px 30px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:48px;font-weight:bold;color:#065f9b;line-height:52px;">{miles(act)}</div>
<div style="font-size:14px;color:#5b6b78;">circuitos publicados en {dat['mes_largo']}</div>
</td></tr>
<tr><td style="padding:12px 24px 0 24px;"><table width="100%" cellpadding="0" cellspacing="0"><tr>
{tile('vs. ' + dat['mes_anterior_largo'], v[-2], var_m)}{tile('vs. ' + dat['mes_anio_anterior_largo'], v[0], var_a)}
</tr></table></td></tr>
<tr><td style="padding:22px 30px 0 30px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:13px;color:#5b6b78;text-transform:uppercase;letter-spacing:.5px;padding-bottom:8px;">Evolución de los últimos 12 meses</div>
{grafico_html(m[1:], v[1:])}
</td></tr>
<tr><td style="padding:26px 30px 6px 30px;"><div style="border-top:1px solid #e3e8ec;"></div></td></tr>
<tr><td style="padding:10px 30px 4px 30px;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:bold;color:#065f9b;">Novedades de Newton</td></tr>
<tr><td style="padding:8px 30px 4px 30px;"><table width="100%" cellpadding="0" cellspacing="0">{nov}</table></td></tr>
<tr><td style="padding:6px 30px 26px 30px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#333;">
{dat['cierre_html']}
</td></tr>
<tr><td align="center" style="background:#f3f8fc;padding:14px 20px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#7a8a96;">
Newton · el buscador de circuitos de VIETUR para agencias de viajes
</td></tr>
</table></td></tr></table></body></html>"""

if __name__ == "__main__":
    dat = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    open(os.path.join(out, "mail.html"), "w").write(html(dat))
    print("ok")
