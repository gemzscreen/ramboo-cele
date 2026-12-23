// Exam figures: can of brine, liquid limit trials, set of sieves, seam in soil, inclined gate, weir,
// pile group and lined channel. Givens only.
import { metres as m, svgFigure, dimensionLine, verticalDimension, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const water = (x1, x2, y) => line('fig-shear', x1, y, x2, y) + line('fig-shear', (x1 + x2) / 2 - 9, y + 6, (x1 + x2) / 2 + 9, y + 6);
const lines = (x, y, texts, step = 32) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');

export function figBottle({ W0, Ww, Wb, st }) {
  const can = (x, fill) => (fill ? rect('fig-water', x, 64, 90, 106) : '') + path('fig-ink', `M${x},52 V170 H${x + 90} V52`) + ground(x - 16, x + 106, 170);
  return svgFigure({ height: 252, label: `The same can weighed three times: empty ${W0} N, full of water ${Ww} N, full of brine ${Wb} N. The brine is then diluted to a specific gravity of ${st}.`,
    body: [['empty', W0, 70], ['water', Ww, 255], ['brine', Wb, 440]].map(([t, W, x], i) => can(x, i > 0) + inkText(x + 45, 36, t, 'middle') + inkText(x + 45, 212, `${W} N`, 'middle')).join('') + inkText(300, 242, `diluted to a specific gravity of ${st}`, 'middle') });
}

export function figLiquidLimit({ N1, w1, N2, w2, PL }) {
  const px = (N) => 90 + (260 * Math.log(N / 10)) / Math.log(5); const lo = w2 - 4; const py = (w) => 200 - (150 * (w - lo)) / (w1 - w2 + 8);
  return svgFigure({ height: 266, label: `Water content against the logarithm of blows, with two points: ${N1} blows at ${w1} percent and ${N2} blows at ${w2} percent. Plastic limit ${PL} percent.`,
    body: line('fig-ink', 90, 36, 90, 200) + line('fig-ink', 90, 200, 360, 200) + [10, 20, 30, 40, 50].map((N) => line('fig-guide', n(px(N)), 200, n(px(N)), 36)).join('') + [10, 20, 50].map((N) => inkText(n(px(N)), 224, String(N), 'middle')).join('') + inkText(225, 254, 'blows, log scale', 'middle') + line('fig-shear', n(px(N1)), n(py(w1)), n(px(N2)), n(py(w2)))
      + [[N1, w1], [N2, w2]].map(([N, w]) => `<circle class="fig-ink-fill" cx="${n(px(N))}" cy="${n(py(w))}" r="6"/>`).join('') + inkText(78, 30, 'w', 'end')
      + lines(396, 74, [`${N1} blows: ${w1}%`, `${N2} blows: ${w2}%`, `plastic limit: ${PL}%`], 38) });
}

export function figSieves({ m4, m10, m40, m100, m200 }) {
  const rows = [['No. 4', m4], ['No. 10', m10], ['No. 40', m40], ['No. 100', m100], ['No. 200', m200], ['Pan', '?']];
  return svgFigure({ height: 290, label: `Set of sieves with the mass kept on each: No. 4 ${m4} g, No. 10 ${m10} g, No. 40 ${m40} g, No. 100 ${m100} g, No. 200 ${m200} g, and the pan.`,
    body: loadArrow(280, 8, 280, 34) + inkText(300, 26, '500 g') + rows.map(([t, g], i) => { const y = 42 + i * 40; return rect('fig-member', 200, y, 160, 34) + (i < 5 ? line('fig-guide', 200, y + 28, 360, y + 28) : rect('fig-soil', 201, y + 20, 158, 13)) + inkText(184, y + 24, t, 'end') + inkText(378, y + 24, g === '?' ? g : `${g} g`); }).join('') });
}

export function figSoilPlane({ s1, s3, a, c, phi }) {
  const [x, y, w] = [170, 74, 130]; const [cx, cy] = [x + w / 2, y + w / 2]; const q = (a * Math.PI) / 180; const half = Math.min(w / 2 / Math.cos(q), w / 2 / Math.sin(q)); const dx = half * Math.cos(q); const dy = half * Math.sin(q);
  return svgFigure({ height: 278, label: `Soil element with ${s1} kPa vertical and ${s3} kPa horizontal, crossed by a seam at ${a} degrees from the horizontal. Cohesion ${c} kPa, friction angle ${phi} degrees.`,
    body: rect('fig-soil', x, y, w, w) + path('fig-ink', `M${x},${y} h${w} v${w} h${-w} Z`) + line('fig-shear', n(cx - dx), n(cy + dy), n(cx + dx), n(cy - dy)) + line('fig-guide', cx, cy, cx + 60, cy) + path('fig-dim', `M${cx + 34},${cy} A34,34 0 0 0 ${n(cx + 34 * Math.cos(q))},${n(cy - 34 * Math.sin(q))}`)
      + loadArrow(cx, 32, cx, y - 4) + loadArrow(cx, y + w + 42, cx, y + w + 4) + loadArrow(x - 44, cy, x - 4, cy) + loadArrow(x + w + 44, cy, x + w + 4, cy) + inkText(cx, 24, `${s1} kPa`, 'middle') + inkText(x - 50, cy + 7, `${s3} kPa`, 'end')
      + lines(400, 96, [`seam at ${a}°`, `c = ${c} kPa`, `φ = ${phi}°`], 38) });
}

export function figInclinedGate({ b, L, y, th }) {
  const q = (th * Math.PI) / 180; const k = Math.min(34, 190 / (y + L * Math.sin(q))); const top = 34; const [hx, hy] = [330, top + y * k]; const [bx, by] = [hx - L * k * Math.cos(q), hy + L * k * Math.sin(q)];
  const sx = hx + (y * k) / Math.tan(q); const bot = by + 24; const ex = bx - 24 / Math.tan(q);
  return svgFigure({ height: bot + 34, label: `Gate ${m(b)} m wide and ${m(L)} m long on a face at ${th} degrees, hinged at its top edge ${m(y)} m below the water surface.`,
    body: poly('fig-water', [[60, top], [sx, top], [ex, bot], [60, bot]]) + water(60, sx, top) + line('fig-ink', n(sx + 10 / Math.tan(q)), top - 10, n(hx), n(hy)) + line('fig-ink', n(bx), n(by), n(ex), n(bot)) + ground(60, 420, n(bot)) + poly('fig-ink-fill', [[hx - 3 * Math.sin(q), hy - 3 * Math.cos(q)], [hx + 3 * Math.sin(q), hy + 3 * Math.cos(q)], [bx + 3 * Math.sin(q), by + 3 * Math.cos(q)], [bx - 3 * Math.sin(q), by - 3 * Math.cos(q)]]) + `<circle class="fig-ink-fill" cx="${n(hx)}" cy="${n(hy)}" r="6"/>` + inkText(n(hx + 16), n(hy + 16), 'hinge')
      + verticalDimension({ x: 150, ys: [top, hy], labels: [`${m(y)} m`] }) + line('fig-guide', 150, n(hy), n(hx), n(hy))
      + lines(452, top + 40, [`${m(L)} m long`, `${m(b)} m wide`, `slope ${th}°`]) });
}

export function figWeir({ L, H1, H2, A }) {
  const k = 190; const crest = 150; const top = crest - H1 * k;
  return svgFigure({ height: 254, label: `Reservoir of ${A} m² emptying over a weir ${m(L)} m long. The head is ${m(H1)} m at first and ${m(H2)} m later.`,
    body: rect('fig-water', 50, top, 250, 210 - top) + water(50, 300, top) + line('fig-guide', 212, crest - H2 * k, 296, crest - H2 * k) + rect('fig-wall', 300, crest, 10, 60) + path('fig-ink', `M300,${n(top + 6)} C340,${n(top + 8)} 356,150 360,206`) + ground(40, 420, 210) + line('fig-guide', 196, crest, 300, crest) + verticalDimension({ x: 200, ys: [top, crest], labels: [`${m(H1)} m`], side: 'left' }) + inkText(170, 238, `area ${A.toLocaleString('en-US')} m²`, 'middle')
      + lines(420, 74, [`crest ${m(L)} m long`, `head falls to`, `${m(H2)} m`]) });
}

export function figPileGroup({ nx, ny, s, d, L, cu, al }) {
  const k = Math.min(44, 210 / ((nx - 1) * s + d)); const B1 = ((nx - 1) * s + d) * k; const B2 = ((ny - 1) * s + d) * k; const [x, y] = [70, 40];
  return svgFigure({ height: Math.max(B2 + 110, 232), label: `Plan of ${nx} by ${ny} square piles ${m(d)} m on a side, ${m(s)} m apart, ${L} m long. Undrained cohesion ${cu} kPa, adhesion factor ${al}.`,
    body: `<rect class="fig-guide" fill="none" x="${x}" y="${y}" width="${n(B1)}" height="${n(B2)}"/>` + Array.from({ length: nx * ny }, (_, i) => rect('fig-member', n(x + (i % nx) * s * k), n(y + Math.floor(i / nx) * s * k), n(d * k), n(d * k))).join('') + dimensionLine({ y: y + B2 + 26, xs: [x + (d * k) / 2, x + (s + d / 2) * k], above: [], below: `${m(s)} m` }) + inkText(x, 26, 'Plan')
      + lines(360, 58, [`piles ${m(d)} × ${m(d)} m`, `length ${L} m`, `${m(s)} m apart both ways`, `cohesion ${cu} kPa`, `adhesion factor ${al}`], 34) });
}

export function figBestChannel({ Q, n: rough, S }) {
  return svgFigure({ height: 226, label: `Rectangular channel of unknown width and depth for ${Q} m³/s, roughness ${rough}, fall ${S} m in 1000 m.`,
    body: rect('fig-water', 90, 60, 220, 110) + water(90, 310, 60) + path('fig-ink', 'M90,34 V170 H310 V34') + ground(66, 334, 172) + verticalDimension({ x: 338, ys: [60, 170], labels: ['y = ?'] }) + dimensionLine({ y: 194, xs: [90, 310], above: [], below: 'b = ?' })
      + lines(424, 74, [`Q = ${Q} m³/s`, `n = ${rough}`, `fall ${S} m`, 'in 1000 m']) });
}
