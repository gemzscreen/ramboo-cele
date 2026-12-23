// Exam figures: braced cut in clay, heave beside a sheet pile, vibrated sand, settling jar, drop, bubble and plates,
// oil press, cantilever wall, laminar pipe, inverted U-tube and sluice gate. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const surface = (x1, x2, y) => line('fig-shear', n(x1), n(y), n(x2), n(y)) + line('fig-shear', n((x1 + x2) / 2 - 9), n(y + 6), n((x1 + x2) / 2 + 9), n(y + 6));

export function figClayCut({ H, c, g, s }) {
  return svgFigure({ height: 270, label: `Braced cut ${m(H)} m deep in clay between two rows of sheet piles with three struts.`,
    body: rect('fig-soil', 30, 50, 110, 200) + rect('fig-soil', 320, 50, 110, 200) + rect('fig-soil', 140, 210, 180, 40) + ground(30, 138, 50) + ground(322, 430, 50) + line('fig-ink', 140, 210, 320, 210) + line('fig-line-ink', 140, 40, 140, 236) + line('fig-line-ink', 320, 40, 320, 236)
      + [72, 118, 164].map((y) => rect('fig-wall', 142, y, 176, 10)).join('') + verticalDimension({ x: 450, ys: [50, 210], labels: [`${m(H)} m`] }) + inkText(85, 120, 'clay', 'middle') + inkText(85, 150, `c ${c} kPa`, 'middle') + inkText(85, 180, `${g} kN/m³`, 'middle') + dimText(230, 28, `struts ${m(s)} m apart along the cut`, 'middle') });
}

export function figSheetHeave({ H, D, m: mean, gs }) {
  const k = 200 / (H + D); const pit = 40 + H * k; const tip = pit + D * k; const w = (D / 2) * k;
  return svgFigure({ height: 290, label: `Sheet pile between a river ${m(H)} m higher and a pit in sand. The pile reaches ${m(D)} m below the pit.`,
    body: rect('fig-water', 30, 40, 190, n(pit - 30 - 40)) + rect('fig-soil', 30, n(pit - 30), 190, n(280 - pit + 30)) + rect('fig-soil', 220, n(pit), 200, n(280 - pit)) + surface(30, 220, 40) + line('fig-ink', 30, n(pit - 30), 220, n(pit - 30)) + line('fig-ink', 220, n(pit), 420, n(pit)) + line('fig-line-ink', 220, 24, 220, n(tip)) + `<rect class="fig-thin" fill="none" x="222" y="${n(pit)}" width="${n(w)}" height="${n(tip - pit)}"/>`
      + inkText(n(230 + w), n((pit + tip) / 2 + 6), 'block') + verticalDimension({ x: 440, ys: [40, pit, tip], labels: [`${m(H)} m`, `${m(D)} m`] }) + dimText(230, 34, `mean head under the block ${mean}% of H`) + dimText(40, 268, `sand ${gs} kN/m³`) });
}

export function figVibroSand({ gd, Gs, emax, emin, H, Dr2 }) {
  return svgFigure({ height: 236, label: `Sand layer ${m(H)} m thick, dry unit weight ${gd} kN/m³, with a vibrating probe.`,
    body: rect('fig-soil', 40, 70, 330, 130) + ground(40, 370, 70) + rect('fig-wall', 196, 24, 18, 132, 4) + path('fig-guide', 'M176,120 Q166,136 176,152') + path('fig-guide', 'M160,112 Q144,136 160,160') + path('fig-guide', 'M234,120 Q244,136 234,152') + path('fig-guide', 'M250,112 Q266,136 250,160') + line('fig-line-ink', 40, 200, 370, 200) + verticalDimension({ x: 390, ys: [70, 200], labels: [`${m(H)} m`] })
      + inkText(56, 184, `dry ${gd} kN/m³`) + dimText(40, 226, `target relative density ${Dr2}%`) + lines(480, 80, [`Gs ${Gs}`, `loosest ${emax}`, `densest ${emin}`]) });
}

export function figStokesJar({ mu, Gs, L, t }) {
  const grains = [[118, 120], [150, 150], [178, 104], [132, 176], [196, 168], [164, 196], [112, 208], [188, 214], [142, 218]];
  return svgFigure({ height: 256, label: `Jar of water with soil grains settling. One grain is ${L} mm below the surface after ${t} minutes.`,
    body: rect('fig-water', 90, 50, 130, 180) + path('fig-ink', 'M90,28 V230 H220 V28') + surface(90, 220, 50) + grains.map(([x, y], i) => ring('fig-ink-fill', x, y, 2 + (i % 3))).join('') + ring('fig-ink-fill', 206, 136, 5) + verticalDimension({ x: 240, ys: [50, 136], labels: [`${L} mm`] }) + dimText(251, 122, `after ${t} min`) + lines(400, 90, [`water ${m(mu)} × 10⁻³ Pa·s`, `grains Gs ${Gs}`]) });
}

export function figDropPlates({ st, d, sb, db, g }) {
  return svgFigure({ height: 250, label: `A water drop ${m(d)} mm across, a soap bubble ${db} mm across and two glass plates ${m(g)} mm apart in water.`,
    body: ring('fig-water', 90, 90, 24) + ring('fig-ink', 90, 90, 24).replace('/>', ' fill="none"/>') + inkText(90, 160, 'drop', 'middle') + dimText(90, 188, `${m(d)} mm`, 'middle') + ring('fig-ink', 240, 86, 48).replace('/>', ' fill="none"/>') + ring('fig-thin', 240, 86, 43).replace('/>', ' fill="none"/>') + inkText(240, 160, 'bubble', 'middle') + dimText(240, 188, `${db} mm`, 'middle')
      + rect('fig-water', 360, 150, 180, 70) + rect('fig-water', 442, 86, 16, 66) + rect('fig-wall', 430, 34, 12, 160) + rect('fig-wall', 458, 34, 12, 160) + line('fig-shear', 360, 150, 430, 150) + line('fig-shear', 470, 150, 540, 150) + line('fig-shear', 442, 86, 458, 86) + dimText(450, 22, `gap ${m(g)} mm`, 'middle') + dimText(40, 236, `clean water ${st.toFixed(3)} N/m, soap water ${sb.toFixed(3)} N/m`) });
}

export function figPressCylinder({ d, L, F, K, s }) {
  return svgFigure({ height: 220, label: `Cylinder ${d} mm in diameter with ${m(L)} m of oil, pushed by a piston with ${F} kN.`,
    body: rect('fig-water', 60, 76, 250, 60) + path('fig-line-ink', 'M390,70 H54 V142 H390') + rect('fig-wall', 310, 76, 24, 60) + rect('fig-wall', 334, 98, 56, 16) + loadArrow(452, 106, 394, 106, `${F} kN`, 404, 88) + dimensionLine({ y: 168, xs: [60, 310], above: [], below: `oil ${m(L)} m` }) + dimText(60, 52, `inside diameter ${d} mm`) + lines(490, 76, [`K ${K} GPa`, `sp. gr. ${s}`]) });
}

export function figCantileverWall({ H, B, a, g, phi, q, mu }) {
  const k = Math.min(200 / H, 250 / B); const x = 90; const base = 256; const top = base - H * k; const tb = base - 0.5 * k; const x1 = x + a * k; const x2 = x1 + 0.4 * k; const x3 = x + B * k;
  return svgFigure({ height: 316, label: `Cantilever wall ${m(H)} m high on a base ${m(B)} m wide with soil on the heel and a load of ${q} kPa behind it.`,
    body: rect('fig-soil', n(x2), n(top), n(420 - x2), n(tb - top)) + rect('fig-soil', n(x3), n(tb), n(420 - x3), n(base - tb)) + rect('fig-wall', n(x1), n(top), n(x2 - x1), n(tb - top)) + rect('fig-wall', x, n(tb), n(x3 - x), n(base - tb)) + line('fig-ink', 30, base, x, base) + line('fig-ink', n(x2), n(top), 420, n(top)) + line('fig-guide', n(x3), n(top), n(x3), base)
      + Array.from({ length: 4 }, (_, i) => { const p = x3 + 6 + ((408 - x3) * i) / 3; return loadArrow(n(p) * 1, n(top - 28) * 1, n(p) * 1, n(top - 2) * 1); }).join('') + inkText(414, n(top - 34), `${q} kPa`, 'end') + dimensionLine({ y: 282, xs: [x, x1, x3], above: [`${m(a)}`, ''], below: `${m(B)} m` }) + verticalDimension({ x: 440, ys: [top, base], labels: [`${m(H)} m`] })
      + lines(530, 110, [`${g} kN/m³`, `φ ${phi}°`, `base μ ${mu}`]) });
}

export function figLaminarPipe({ D, Q, nu, L }) {
  const p = Array.from({ length: 5 }, (_, i) => { const y = 74 + i * 14; const len = 90 * (1 - ((y - 102) / 38) ** 2); return loadArrow(170, y, n(170 + len) * 1, y); }).join('');
  return svgFigure({ height: 210, label: `Level pipe ${D} mm in diameter and ${L} m long carrying ${Q} L/s of heavy oil.`,
    body: rect('fig-wall', 50, 64, 380, 76) + line('fig-line-ink', 50, 64, 430, 64) + line('fig-line-ink', 50, 140, 430, 140) + line('fig-ink', 170, 64, 170, 140) + p + path('fig-guide', 'M170,64 Q350,102 170,140') + dimText(50, 48, `inside diameter ${D} mm`) + inkText(400, 108, `${Q} L/s`, 'end') + dimensionLine({ y: 168, xs: [50, 430], above: [], below: `${L} m` }) + lines(462, 96, [`${nu} × 10⁻⁶`, 'm²/s']) });
}

export function figInvertedGauge({ s, R, z }) {
  const yA = 262; const yB = 214; const a = 110; const b = 330; const wa = 96; const wb = 148;
  return svgFigure({ height: 316, label: `Inverted U-tube with oil on top between A and B of a sloping pipe. B is ${z} mm higher, and the water on the side of A stands ${R} mm higher.`,
    body: poly('fig-water', [[60, 282], [390, 210], [390, 184], [60, 256]].map(([x, y]) => [x, y + 12])) + line('fig-ink', 60, 268, 390, 196) + line('fig-ink', 60, 294, 390, 222) + rect('fig-water', a - 8, wa, 16, yA - wa + 4) + rect('fig-water', b - 8, wb, 16, yB - wb + 4) + rect('fig-soil', a - 8, 40, 16, wa - 40) + rect('fig-soil', b - 8, 40, 16, wb - 40) + rect('fig-soil', a - 8, 30, b - a + 16, 16)
      + path('fig-ink', `M${a - 8},${yA - 6} V30 H${b + 8} V${yB - 8}`) + path('fig-ink', `M${a + 8},${yA - 10} V46 H${b - 8} V${yB - 4}`) + line('fig-shear', a - 8, wa, a + 8, wa) + line('fig-shear', b - 8, wb, b + 8, wb) + line('fig-guide', a + 8, wa, 396, wa) + verticalDimension({ x: 380, ys: [wa, wb], labels: [`${R} mm`] })
      + inkText(a, yA + 40, 'A', 'middle') + inkText(b + 16, yB + 38, 'B') + inkText(220, 74, `oil, ${s}`, 'middle') + inkText(220, 180, 'water', 'middle') + dimText(416, 226, `B is ${z} mm`) + dimText(416, 252, 'above A') });
}

export function figSluiceGate({ y1, y2, b }) {
  const k = 150 / y1; const bed = 214; const u = bed - y1 * k; const d = bed - y2 * k; const gate = bed - y2 * k * 1.5;
  return svgFigure({ height: 252, label: `Sluice gate in a channel ${m(b)} m wide. Water ${m(y1)} m deep upstream and a jet ${m(y2)} m deep downstream.`,
    body: `<path class="fig-water" d="M40,${n(u)} H240 V${n(gate)} C270,${n(gate + 4)} 280,${n(d)} 320,${n(d)} H440 V${bed} H40 Z"/>` + surface(40, 240, u) + path('fig-line-shear', `M252,${n(gate)} C276,${n(gate + 6)} 284,${n(d)} 320,${n(d)} H440`) + rect('fig-wall', 240, n(u - 26), 12, n(gate - u + 26)) + line('fig-line-ink', 40, bed, 440, bed) + verticalDimension({ x: 70, ys: [u, bed], labels: [`${m(y1)} m`] }) + verticalDimension({ x: 460, ys: [d, bed], labels: [`${m(y2)} m`] })
      + loadArrow(150, 170, 204, 170) + inkText(300, 90, `${m(b)} m wide`) });
}
