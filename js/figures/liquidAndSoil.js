// Exam figures: half-sphere cover, long water main, lifted tank, oil pipe and its model, flow net under a dam,
// two triaxial tests, footing on clay, sand cone, clay between sands and floating cylinder. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const surface = (x1, x2, y) => line('fig-shear', x1, n(y), x2, n(y)) + line('fig-shear', (x1 + x2) / 2 - 9, n(y + 6), (x1 + x2) / 2 + 9, n(y + 6));

export function figDomeCover({ R, h, F }) {
  const k = Math.min(190 / h, 90 / R); const x = 230; const fl = 40 + h * k; const r = R * k;
  return svgFigure({ height: n(fl + 60) * 1, label: `Tank with water ${m(h)} m deep over a half-sphere cover of radius ${m(R)} m on its floor.`,
    body: rect('fig-water', 60, 40, 340, n(h * k)) + surface(60, 400, 40) + `<path class="fig-hole" d="M${n(x - r)},${n(fl)} A${n(r)},${n(r)} 0 0 1 ${n(x + r)},${n(fl)} Z"/>` + path('fig-line-ink', `M${n(x - r)},${n(fl)} A${n(r)},${n(r)} 0 0 1 ${n(x + r)},${n(fl)}`)
      + path('fig-ink', `M60,24 V${n(fl)} H${n(x - r)} M${n(x + r)},${n(fl)} H400 V24`) + line('fig-guide', x, n(fl), n(x + r * 0.71), n(fl - r * 0.71)) + dot(x, fl, 3)
      + inkText(x, n(fl + 36), `R = ${m(R)} m, dry inside`, 'middle') + verticalDimension({ x: 424, ys: [40, fl], labels: [`${m(h)} m`] }) + lines(500, 70, ['limit', `${F} kN`]) });
}

export function figLongMain({ D, Q, L, C, Co }) {
  return svgFigure({ height: 220, label: `Water main ${D} mm in diameter and ${L} m long carrying ${Q} L/s.`,
    body: rect('fig-water', 60, 84, 380, 44) + line('fig-line-ink', 60, 84, 440, 84) + line('fig-line-ink', 60, 128, 440, 128) + loadArrow(90, 106, 170, 106, `${Q} L/s`, 184, 113) + verticalDimension({ x: 38, ys: [84, 128], labels: [''] }) + dimText(60, 66, `${D} mm`)
      + dimensionLine({ y: 156, xs: [60, 440], above: [], below: `${L} m` }) + lines(478, 96, [`C new ${C}`, `C old ${Co}`]) });
}

export function figLiftedTank({ h, a, th }) {
  const t = (th * Math.PI) / 180; const x1 = 270; const x2 = 540; const y = 230; const up = (x) => y - (x - x1) * Math.tan(t); const at = (d, q) => [x1 + 70 + d * Math.cos(t) - q * Math.sin(t), y - (70 + d) * Math.sin(t) - q * Math.cos(t)];
  const w = 110; const box = [at(0, 78), at(0, 0), at(w, 0), at(w, 78)];
  return svgFigure({ height: 280, label: `Open tank with water ${m(h)} m deep, lifted and lowered, then pulled up a ramp of ${th} degrees, starting at ${m(a)} m/s² each time.`,
    body: rect('fig-water', 90, 134, 100, 66) + path('fig-ink', 'M90,112 V200 H190 V112') + line('fig-ink', 140, 40, 140, 78) + line('fig-ink', 90, 112, 140, 78) + line('fig-ink', 190, 112, 140, 78) + surface(90, 190, 134) + loadArrow(222, 176, 222, 122) + loadArrow(58, 122, 58, 176) + dimText(140, 228, `water ${m(h)} m deep`, 'middle')
      + poly('fig-soil', [[x1, y], [x2 + 60, up(x2 + 60)], [x2 + 60, y]]) + line('fig-line-ink', x1, y, x2 + 60, n(up(x2 + 60))) + line('fig-ink', x1, y, x2 + 60, y) + path('fig-ink', `M${box.map((p) => p.map(n).join(',')).join(' L')}`) + loadArrow(...at(w + 10, 30).map((q) => n(q) * 1), ...at(w + 66, 30).map((q) => n(q) * 1))
      + inkText(x1 + 6, y + 30, `ramp ${th}°`) + inkText(300, 60, `each start: ${m(a)} m/s²`) });
}

export function figPipeModel({ D1, V1, n1, s, D2, dp }) {
  const r = Math.max(9, (60 * D2) / D1);
  return svgFigure({ height: 260, label: `Oil pipe ${D1} mm in diameter at ${m(V1)} m/s, and a model ${D2} mm in diameter tested with water.`,
    body: rect('fig-wall', 40, 44, 330, 60) + `<ellipse class="fig-hole" cx="370" cy="74" rx="10" ry="30"/>` + loadArrow(70, 74, 140, 74) + inkText(410, 62, `oil, ${D1} mm, ${m(V1)} m/s`) + dimText(410, 92, `${n1} × 10⁻⁶ m²/s, s = ${s}`)
      + rect('fig-water', 40, n(190 - r / 2), 180, n(r)) + line('fig-ink', 40, n(190 - r / 2), 220, n(190 - r / 2)) + line('fig-ink', 40, n(190 + r / 2), 220, n(190 + r / 2)) + inkText(260, 180, `model, water, ${D2} mm`) + dimText(260, 210, `1.0 × 10⁻⁶ m²/s, drop ${dp} kPa`) });
}

export function figDamNet({ H, k, nf, nd, a, b, D, B }) {
  const s = Math.min(230 / B, 140 / H); const x1 = 210; const w = B * s; const x2 = x1 + w; const g = 170; const v = Math.min(36, Math.max(26, D * s)); const wl = g - H * s; const c = x1 + w / 2; const rock = 270; const arcs = Array.from({ length: nf - 1 }, (_, j) => { const i = ((j + 1) * 4) / nf; const rx = w / 2 + i * 24; const ry = i * 22; return path('fig-guide', `M${n(c - rx)},${g} C${n(c - rx)},${n(g + v + ry * 1.5)} ${n(c + rx)},${n(g + v + ry * 1.5)} ${n(c + rx)},${g}`); }).join('');
  return svgFigure({ height: 318, label: `Concrete dam with a base ${B} m wide, ${m(D)} m below the ground, holding ${m(H)} m of water above the ground, with a flow net of ${nf} channels and ${nd} drops.`,
    body: rect('fig-soil', 20, g, 560, rock - g) + rect('fig-water', 20, n(wl), n(x1 - 20), n(g - wl)) + poly('fig-wall', [[x1, wl - 16], [x1 + 26, wl - 16], [x2, g - 12], [x2, g + v], [x1, g + v]]) + surface(20, x1, wl) + line('fig-ink', 20, g, x1, g) + line('fig-ink', n(x2), g, 580, g) + line('fig-shear', n(x2 + 12), g - 3, 580, g - 3) + arcs + line('fig-line-ink', 20, rock, 580, rock)
      + verticalDimension({ x: 60, ys: [wl, g], labels: [`${m(H)} m`] }) + dot(x1, g + v) + dot(x2, g + v) + inkText(x1 + 10, g + v - 9, `after ${a}`) + inkText(n(x2 - 10), g + v - 9, `after ${b}`, 'end')
      + inkText(20, 304, `k = ${k} × 10⁻³ mm/s, ${nf} channels, ${nd} drops, base ${B} m`) + dimText(n(x2 + 20), g - 40, `base ${m(D)} m down`) });
}

export function figTwoCircles({ s1, d1, s2, d2, s3 }) {
  const cell = (x, t, s, d) => rect('fig-wall', x, 90, 66, 108) + loadArrow(x + 33, 34, x + 33, 86, `+${d}`, x + 46, 58) + loadArrow(x - 46, 144, x - 4, 144) + loadArrow(x + 112, 144, x + 70, 144) + inkText(x + 33, 228, `${t}: cell ${s}`, 'middle');
  return svgFigure({ height: 270, label: `Two drained triaxial tests. Cell pressure ${s1} kPa with ${d1} kPa added, and ${s2} kPa with ${d2} kPa added.`,
    body: cell(90, 'first', s1, d1) + cell(330, 'second', s2, d2) + dimText(243, 258, 'stresses in kPa, at failure', 'middle') + lines(476, 120, ['third:', `cell ${s3}`]) });
}

export function figClayBase({ c, D, B, y, n: sf }) {
  const k = 78; const x = 210; const w = B * k; const gl = 80; const base = gl + D * 62;
  return svgFigure({ height: n(base + 64) * 1, label: `Square footing ${m(B)} m wide with its base ${m(D)} m deep in clay of ${c} kPa.`,
    body: ground(40, x - 18, gl) + ground(x + 18, 380, gl) + rect('fig-wall', x - 16, 56, 32, n(base - 26 - 56)) + rect('fig-wall', n(x - w / 2), n(base - 26), n(w), 26) + loadArrow(x, 8, x, 52) + dimensionLine({ y: n(base + 22) * 1, xs: [x - w / 2, x + w / 2], above: [], below: `${m(B)} m` }) + verticalDimension({ x: 396, ys: [gl, base], labels: [`${m(D)} m`] })
      + lines(482, 76, ['clay', `c = ${c} kPa`, `${y} kN/m³`, `safety ${sf}`]) });
}

export function figSandCone({ M, Mc, p, W, w }) {
  const x = 170;
  return svgFigure({ height: 280, label: `Sand-cone test. ${M} kg of sand runs out, ${Mc} kg of it into the cone. The soil from the hole weighs ${W} kg moist.`,
    body: rect('fig-soil', 40, 178, 260, 80) + `<path class="fig-hole" d="M${x - 40},178 C${x - 44},226 ${x - 26},244 ${x},244 C${x + 26},244 ${x + 44},226 ${x + 40},178 Z"/>` + line('fig-ink', 40, 178, x - 40, 178) + line('fig-ink', x + 40, 178, 300, 178) + rect('fig-wall', x - 80, 170, 40, 8) + rect('fig-wall', x + 40, 170, 40, 8)
      + poly('fig-wall', [[x - 8, 110], [x + 8, 110], [x + 44, 170], [x - 44, 170]]) + rect('fig-wall', x - 38, 26, 76, 72, 10) + rect('fig-wall', x - 8, 96, 16, 16)
      + lines(340, 58, [`sand used ${M} kg`, `in the cone ${Mc} kg`, `sand ${p} kg/L`, `soil from the hole ${W} kg`, `water ${w}%`]) });
}

export function figClayTime({ H, cv, Sc, t }) {
  const x1 = 50; const x2 = 370;
  return svgFigure({ height: 270, label: `Clay ${m(H)} m thick between two sand layers under a new fill.`,
    body: Array.from({ length: 6 }, (_, i) => loadArrow(x1 + 25 + i * 54, 16, x1 + 25 + i * 54, 48)).join('') + rect('fig-soil', x1, 52, x2 - x1, 38) + rect('fig-wall', x1, 90, x2 - x1, 118) + rect('fig-soil', x1, 208, x2 - x1, 40) + inkText(x1 + 16, 78, 'sand') + inkText(x1 + 16, 155, 'clay') + inkText(x1 + 16, 236, 'sand') + verticalDimension({ x: x2 + 20, ys: [90, 208], labels: [`${m(H)} m`] })
      + lines(480, 90, [`${m(cv)} m²/year`, `final ${Sc} mm`, `after ${t} ${t === 1 ? 'year' : 'years'}?`]) });
}

export function figFloatingLog({ D, h, s }) {
  const k = Math.min(230 / D, 150 / h); const w = D * k; const H = h * k; const x = 220; const wl = 110; const top = wl - H * (1 - s); const e = Math.min(12, w * 0.07);
  return svgFigure({ height: n(Math.max(wl + H * s + 70, 230)) * 1, label: `Wooden cylinder ${m(D)} m in diameter and ${m(h)} m high floating upright, specific gravity ${s}.`,
    body: rect('fig-water', 40, wl, 360, n(Math.max(H * s + 34, 90))) + `<path class="fig-wall" d="M${n(x - w / 2)},${n(top)} V${n(top + H)} A${n(w / 2)},${n(e)} 0 0 0 ${n(x + w / 2)},${n(top + H)} V${n(top)} Z"/>` + `<ellipse class="fig-wall" cx="${x}" cy="${n(top)}" rx="${n(w / 2)}" ry="${n(e)}"/>` + line('fig-shear', 40, wl, n(x - w / 2), wl) + line('fig-shear', n(x + w / 2), wl, 400, wl) + line('fig-guide', x, n(top - 34), x, n(top + H + 24))
      + dimText(x + 10, n(Math.max(18, top - 24)), `${m(D)} m across`) + verticalDimension({ x: 426, ys: [top, top + H], labels: [`${m(h)} m`] }) + inkText(500, 70, `wood ${s}`) });
}
