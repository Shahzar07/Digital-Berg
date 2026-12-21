"""Generates the isometric server-rack SVG used in the "Why DigitalBerg" section.
Run: python3 tools/rack.py > assets/rack.svg   (index.html inlines the same markup)
Faces are drawn as groups with an isometric matrix, so details are plain rects
in (width, height) coordinates. Painter's order: back to front, bottom to top."""
import math, random
random.seed(7)
S = 176                      # scale: 1 unit = S px
C = math.cos(math.radians(30))
OX, OY = 300, 96            # screen origin (back-bottom corner of the rack at z=0)
W, D, H = 1.0, 1.05, 2.55    # rack width (x), depth (y), height (z)
out = []
def m_front(Y):  return f"matrix({C*S:.3f} {0.5*S:.3f} 0 {-S} {OX - Y*C*S:.3f} {OY + Y*0.5*S + H*S:.3f})"
def m_top(Z):    return f"matrix({C*S:.3f} {0.5*S:.3f} {-C*S:.3f} {0.5*S:.3f} {OX} {OY + (H - Z)*S:.3f})"
def m_side(X):   return f"matrix({-C*S:.3f} {0.5*S:.3f} 0 {-S} {OX + X*C*S:.3f} {OY + X*0.5*S + H*S:.3f})"
def P(x, y, z):  return (OX + (x - y)*C*S, OY + (x + y)*0.5*S + (H - z)*S)
def poly(pts, cls): out.append('<path class="%s" d="M%s Z"/>' % (cls, " L".join("%.1f %.1f" % P(*p) for p in pts)))
def g(mat, inner, cls=""): out.append(f'<g transform="{mat}"{" class=%s" % chr(34)+cls+chr(34) if cls else ""}>{inner}</g>')
def r(x, y, w, h, cls="f"): return f'<rect class="{cls}" x="{x:.3f}" y="{y:.3f}" width="{w:.3f}" height="{h:.3f}"/>'
def led(x, y, i): return f'<rect class="led l{i%5}" x="{x:.3f}" y="{y:.3f}" width=".03" height=".03"/>'

P_ = 0.06   # post size
# back posts + back rails
for (x, y) in [(0, 0)]:
    poly([(x, y, 0), (x + P_, y, 0), (x + P_, y, H), (x, y, H)], "f")
for z in (0.05, H - 0.05):
    pass
# floor plate (open base: rack sits on a plinth, leaving a small gap under the last unit)
poly([(0, 0, 0), (W, 0, 0), (W, D, 0), (0, D, 0)], "f dim")
# back panel lines
g(m_front(0), "".join(r(0.08, z, W - 0.16, 0.002, "ln") for z in [0.4 + i*0.25 for i in range(8)]))

# units: (height, pull-out, kind)
units = [(0.16, 0.00, "psu"), (0.12, 0.10, "drives"), (0.20, 0.00, "gpu"), (0.10, 0.28, "drives"),
         (0.10, 0.00, "switch"), (0.24, 0.05, "gpu"), (0.12, 0.00, "drives"), (0.12, 0.16, "drives"),
         (0.10, 0.00, "switch"), (0.16, 0.00, "blank"), (0.12, 0.00, "drives"), (0.20, 0.12, "gpu"),
         (0.10, 0.00, "switch"), (0.12, 0.00, "drives")]
z = 0.34   # first unit sits above the plinth: the rack is not full to the floor
li = 0
for (h, pull, kind) in units:
    y1 = D + pull
    x0, x1 = 0.04, W - 0.04
    # top face of the unit
    g(m_top(z + h), r(x0, 0.02, x1 - x0, y1 - 0.02))
    # right side face
    g(m_side(x1), r(0.02, z, y1 - 0.02, h, "f side") + (r(0.1, z + h*0.45, y1 - 0.2, 0.002, "ln") if h > 0.11 else ""))
    # front face with details
    d = r(x0, z, x1 - x0, h)
    if kind == "drives":
        n = 6
        bw = (x1 - x0 - 0.2) / n
        for i in range(n):
            bx = x0 + 0.05 + i*bw
            d += r(bx, z + 0.025, bw - 0.02, h - 0.05, "f bay")
            d += led(bx + 0.02, z + h - 0.055, li); li += 1
        d += r(x1 - 0.12, z + 0.03, 0.07, h - 0.06, "f")
    elif kind == "gpu":
        for i in range(7):
            bx = x0 + 0.06 + i*0.12
            hot = i in (1, 4) or (kind == "gpu" and i == 6 and h > 0.2)
            d += r(bx, z + 0.03, 0.07, h - 0.06, "f acc" + (" pulse p%d" % (i % 3) if hot else "") if hot else "f bay")
    elif kind == "switch":
        for i in range(14):
            bx = x0 + 0.06 + i*0.058
            d += r(bx, z + 0.035, 0.04, 0.03, "f bay")
            d += led(bx + 0.005, z + h - 0.03, li); li += 1
    elif kind == "psu":
        for i in range(2):
            cx = x0 + 0.2 + i*0.45
            d += f'<circle class="f" cx="{cx:.3f}" cy="{z + h/2:.3f}" r="{h*0.36:.3f}"/>'
            d += f'<circle class="ln" cx="{cx:.3f}" cy="{z + h/2:.3f}" r="{h*0.18:.3f}"/>'
        d += r(x1 - 0.18, z + 0.04, 0.1, 0.03, "f acc")
    else:
        for i in range(16):
            d += r(x0 + 0.08 + i*0.052, z + 0.04, 0.02, h - 0.08, "ln")
    g(m_front(y1), d)
    z += h + 0.012

# rails and front posts drawn last so they sit in front of the units
for (x, y) in [(W - P_, 0)]:
    poly([(x, y, 0), (x + P_, y, 0), (x + P_, y, H), (x, y, H)], "f")
g(m_side(W), r(0, H - 0.06, D, 0.06) + r(0, 0, D, 0.06) + r(0, 0.28, D, 0.012, "ln"))
g(m_front(D), r(0, 0, P_, H) + r(W - P_, 0, P_, H) + r(0, 0, W, 0.06) + r(0, 0.28, W, 0.012, "ln")
  + "".join(r(0.012, 0.36 + i*0.11, 0.035, 0.012, "ln") for i in range(19)))
g(m_side(W), r(D - P_, 0, P_, H))
# roof with a slow fan
roof = r(0, 0, W, D) + r(0.06, 0.06, W - 0.12, D - 0.12, "ln")
roof += '<circle class="f" cx=".5" cy=".52" r=".27"/><circle class="ln" cx=".5" cy=".52" r=".22"/>'
blades = "".join(f'<path class="f blade" d="M.5 .52 C .53 .44 .6 .36 .69 .34 L .66 .43 Z" transform="rotate({a} .5 .52)"/>' for a in range(0, 360, 45))
roof += f'<g class="fan">{blades}<circle class="f" cx=".5" cy=".52" r=".05"/></g>'
g(m_top(H), roof)

print('<svg class="rack" viewBox="60 60 480 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Server rack illustration">')
print('<g class="rack__art">' + "\n".join(out) + '</g></svg>')
