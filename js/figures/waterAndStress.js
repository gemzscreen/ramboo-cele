// Exam figures: mercury U-tube, round gate, partition wall, capillary zone, lowered water table,
// footing with a spreading load, triaxial cell, sampling tube, siphon and pipes in series. Givens only.
import { metres as m, sub, svgFigure, verticalDimension, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const water = (x1, x2, y) => line('fig-shear', x1, n(y), x2, n(y)) + line('fig-shear', (x1 + x2) / 2 - 9, n(y + 6), (x1 + x2) / 2 + 9, n(y + 6));
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const round = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"${cls === 'fig-guide' ? ' fill="none"' : ''}/>`;

export function figMercury({ a, h, dp }) {
  const k = 130; const y0 = 116; const low = y0 + a * k; const high = low - h * k; const floor = low + 46; const [x1, x2, w] = [130, 250, 18]; const lip = Math.min(64, high - 34);
  return svgFigure({ height: floor + 46, label: `U-tube with mercury on a water pipe. The mercury is ${m(a)} m below the pipe center in one leg and ${m(h)} m higher in the open leg.`,
    body: rect('fig-water', x1, y0, w, n(low - y0)) + rect('fig-member', x1, n(low), w, n(floor + w - low)) + rect('fig-member', x2, n(high), w, n(floor + w - high)) + rect('fig-member', x1, n(floor), x2 - x1 + w, w)
      + path('fig-ink', `M${x1},${y0} V${n(floor + w)} H${x2 + w} V${n(lip)}`) + path('fig-ink', `M${x1 + w},${y0} V${n(floor)} H${x2} V${n(lip)}`) + round('fig-water', x1 + w / 2, y0, 27) + round('fig-guide', x1 + w / 2, y0, 27) + round('fig-ink-fill', x1 + w / 2, y0, 3)
      + line('fig-guide', 92, y0, x1 + w / 2, y0) + line('fig-guide', 92, n(low), x1, n(low)) + verticalDimension({ x: 96, ys: [y0, low], labels: [`${m(a)} m`], side: 'left' })
      + line('fig-guide', x1 + w, n(low), 306, n(low)) + line('fig-guide', x2 + w, n(high), 306, n(high)) + verticalDimension({ x: 300, ys: [high, low], labels: [`${m(h)} m`] })
      + inkText(x1 + w / 2, y0 - 40, 'water pipe', 'middle') + inkText(x2 + w / 2, n(lip - 10), 'open', 'middle') + lines(406, 110, ['mercury, s = 13.6', 'pressure then', `rises ${dp} kPa`]) });
}

export function figRoundGate({ D, y }) {
  const k = 170 / (y + D / 2); const top = 40; const c = top + y * k; const R = (D / 2) * k; const floor = top + 190;
  return svgFigure({ height: 266, label: `Round gate ${m(D)} m in diameter in a vertical wall, on a shaft ${m(y)} m below the water surface. Side view and front view.`,
    body: rect('fig-water', 106, top, 104, floor - top) + water(106, 210, top) + rect('fig-wall', 210, 22, 12, n(c - R - 22)) + rect('fig-wall', 210, n(c + R), 12, n(floor - c - R)) + rect('fig-member', 212, n(c - R), 8, n(2 * R)) + round('fig-ink-fill', 216, c, 5) + ground(70, 250, floor)
      + line('fig-guide', 80, n(c), 212, n(c)) + line('fig-guide', 80, top, 106, top) + verticalDimension({ x: 86, ys: [top, c], labels: [`${m(y)} m`], side: 'left' })
      + round('fig-member', 340, c, R) + round('fig-guide', 340, c, R) + line('fig-ink', n(340 - R - 14), n(c), n(340 + R + 14), n(c)) + inkText(340, 28, 'front view', 'middle') + lines(436, 100, [`diameter ${m(D)} m`, 'shaft across', 'the middle']) });
}

export function figPartition({ b, h1, h2 }) {
  const k = 42; const floor = 236; const y = (h) => floor - h * k; const top = y(h1) - 14;
  return svgFigure({ height: 270, label: `Partition wall ${b} m long, fixed to the floor, with water ${m(h1)} m deep on the left and ${m(h2)} m deep on the right.`,
    body: rect('fig-water', 90, n(y(h1)), 146, n(h1 * k)) + rect('fig-water', 254, n(y(h2)), 126, n(h2 * k)) + water(90, 236, y(h1)) + water(254, 380, y(h2)) + rect('fig-wall', 236, n(top), 18, n(floor - top)) + rect('fig-wall', 90, floor, 290, 12) + ground(60, 410, floor + 12)
      + verticalDimension({ x: 80, ys: [y(h1), floor], labels: [`${m(h1)} m`], side: 'left' }) + verticalDimension({ x: 392, ys: [y(h2), floor], labels: [`${m(h2)} m`] }) + lines(436, 60, ['partition', `${b} m long`]) });
}

export function figCapillary({ gd, gs, d, hc, z }) {
  const k = 200 / (d + z); const top = 34; const zone = top + (d - hc) * k; const wt = top + d * k; const A = wt + z * k; const end = A + 26;
  return svgFigure({ height: end + 22, label: `Sand with the water table ${m(d)} m deep and capillary water ${m(hc)} m above it. Unit weight ${gd} above that zone and ${gs} kN/m³ below. Point A is ${m(z)} m below the water table.`,
    body: rect('fig-soil', 110, top, 230, n(end - top)) + rect('fig-water', 110, n(zone), 230, n(end - zone)) + ground(110, 340, top) + line('fig-guide', 110, n(zone), 340, n(zone)) + water(110, 340, wt) + round('fig-ink-fill', 290, A, 5) + inkText(302, n(A + 7), 'A')
      + verticalDimension({ x: 98, ys: [top, wt, A], labels: [`${m(d)} m`, `${m(z)} m`], side: 'left' }) + verticalDimension({ x: 352, ys: [zone, wt], labels: [`${m(hc)} m`] })
      + inkText(478, 48, `dry: ${gd} kN/m³`, 'middle') + inkText(478, n(Math.max(A - 24, wt + 34)), `saturated: ${gs} kN/m³`, 'middle') });
}

export function figDrawdown({ g, gs, gc, d1, d2, H1, H2, mv }) {
  const k = 214 / (H1 + H2); const top = 34; const y = (z) => top + z * k; const mid = y(H1 + H2 / 2);
  return svgFigure({ height: 284, label: `Sand ${H1} m thick over clay ${H2} m thick, over rock. The water table falls from ${m(d1)} m to ${m(d2)} m below the ground. Point A is at the middle of the clay.`,
    body: rect('fig-soil', 100, top, 220, n(H1 * k)) + rect('fig-member', 100, n(y(H1)), 220, n(H2 * k)) + ground(100, 320, top) + ground(100, 320, n(y(H1 + H2)) * 1) + line('fig-ink', 100, n(y(H1)), 320, n(y(H1))) + water(100, 320, y(d1)) + line('fig-shear', 100, n(y(d2)), 320, n(y(d2))) + loadArrow(240, n(y(d1) + 4), 240, n(y(d2) - 3))
      + round('fig-ink-fill', 150, mid, 5) + inkText(162, n(mid + 7), 'A') + verticalDimension({ x: 88, ys: [top, y(H1), y(H1 + H2)], labels: [`${H1} m`, `${H2} m`], side: 'left' }) + verticalDimension({ x: 332, ys: [top, y(d1), y(d2)], labels: [`${m(d1)} m`, ''] })
      + lines(414, 66, ['sand, above and', `below water: ${g}`, `and ${gs} kN/m³`], 28) + inkText(414, 176, `water falls to ${m(d2)} m`) + lines(414, 216, [`clay: ${gc} kN/m³`, `${sub('m', 'v')}= ${mv} m²/MN`], 30) });
}

export function figSpread({ B, L, Q, z, p }) {
  const k = Math.min(36, 170 / (z + 1)); const [cx, base] = [205, 84]; const w = (B * k) / 2; const A = base + z * k; const wa = w + (z * k) / 2;
  return svgFigure({ height: Math.max(A + 44, 210), label: `Footing ${m(B)} by ${m(L)} m with a load of ${Q} kN spreading at 2 to 1. Level A is ${m(z)} m below the base.`,
    body: poly('fig-soil', [[cx - w, base], [cx + w, base], [cx + wa, A], [cx - wa, A]]) + rect('fig-member', n(cx - w), base - 20, n(2 * w), 20) + loadArrow(cx, 22, cx, base - 22) + inkText(cx + 14, 40, `${Q.toLocaleString('en-US')} kN`) + line('fig-ink', n(cx - wa - 24), n(A), n(cx + wa + 24), n(A)) + inkText(n(cx + wa + 32), n(A + 7), 'A')
      + line('fig-guide', n(cx - wa - 24), base, n(cx - w), base) + verticalDimension({ x: n(cx - wa - 16) * 1, ys: [base, A], labels: [`${m(z)} m`], side: 'left' }) + lines(400, 84, [`${m(B)} m by ${m(L)} m`, 'spread 2 to 1', `level B: ${p} kPa`]) });
}

export function figUndrained({ s3, dd, uf }) {
  return svgFigure({ height: 262, label: `Clay specimen in a triaxial cell at ${s3} kPa with ${dd} kPa added on top at failure. The drain is closed and the pore pressure is ${uf} kPa.`,
    body: rect('fig-water', 110, 60, 190, 150) + path('fig-ink', 'M110,210 V60 H300 V210') + ground(90, 320, 210) + rect('fig-soil', 175, 92, 60, 118) + path('fig-ink', 'M175,210 V92 H235 V210') + rect('fig-member', 175, 82, 60, 10) + line('fig-ink', 205, 82, 205, 60) + loadArrow(205, 20, 205, 58) + inkText(220, 40, `${dd} kPa added`)
      + loadArrow(125, 150, 171, 150) + loadArrow(285, 150, 239, 150) + lines(350, 104, [`cell pressure ${s3} kPa`, 'drain closed', `pore pressure ${uf} kPa`]) + inkText(205, 246, 'at failure', 'middle') });
}

export function figTube({ V, M, Md, Gs }) {
  return svgFigure({ height: 226, label: `Soil in a tube of ${V} cubic centimetres. Moist mass ${M} g, dry mass ${Md} g, specific gravity of the solids ${Gs}.`,
    body: rect('fig-soil', 100, 40, 90, 140) + path('fig-ink', 'M100,40 V180 M190,40 V180') + line('fig-thin', 100, 40, 190, 40) + line('fig-thin', 100, 180, 190, 180) + inkText(145, 214, `${V} cm³`, 'middle')
      + lines(270, 74, [`moist: ${M.toLocaleString('en-US')} g`, `dry: ${Md.toLocaleString('en-US')} g`, `solids: specific gravity ${Gs.toFixed(2)}`], 40) });
}

export function figSiphon({ d, h1, h2, k1, k2 }) {
  const k = 200 / (h1 + h2); const top = 36; const ws = top + h1 * k; const out = ws + h2 * k;
  return svgFigure({ height: out + 34, label: `Siphon ${d} mm in bore over an embankment. The summit is ${m(h1)} m above the water and the outlet is ${m(h2)} m below it.`,
    body: rect('fig-water', 40, n(ws), 110, n(out - ws)) + water(40, 150, ws) + poly('fig-soil', [[150, out], [150, ws - 4], [186, top + 14], [246, top + 14], [318, out]]) + path('fig-ink', `M120,${n(ws + 40)} L120,${n(ws)} L178,${top} L256,${top} L340,${n(out)}`) + path('fig-ink', `M108,${n(ws + 40)} L108,${n(ws - 4)} L173,${top - 11} L262,${top - 11} L352,${n(out)}`)
      + line('fig-guide', 262, top - 5, 392, top - 5) + line('fig-guide', 150, n(ws), 392, n(ws)) + line('fig-guide', 346, n(out), 392, n(out)) + verticalDimension({ x: 386, ys: [top - 5, ws, out], labels: [`${m(h1)} m`, `${m(h2)} m`] })
      + lines(466, 66, [`bore ${d} mm`, 'losses', `${k1} and ${k2}`, 'velocity heads'], 32) });
}

export function figSeries({ D1, L1, D2, L2, f, H }) {
  return svgFigure({ height: 262, label: `Two reservoirs with a level difference of ${H} m, joined by a ${D1} mm pipe ${L1} m long and then a ${D2} mm pipe ${L2} m long. Friction factor ${f}.`,
    body: rect('fig-water', 40, 60, 90, 120) + path('fig-ink', 'M40,40 V180 H130 V160 M130,144 V40') + water(40, 130, 60) + rect('fig-water', 440, 120, 90, 80) + path('fig-ink', 'M530,90 V200 H440 V158 M440,148 V90') + water(440, 530, 120)
      + rect('fig-water', 130, 144, 160, 16) + rect('fig-water', 290, 148, 150, 9) + line('fig-ink', 130, 144, 290, 144) + line('fig-ink', 130, 160, 290, 160) + line('fig-ink', 290, 148, 440, 148) + line('fig-ink', 290, 157, 440, 157) + line('fig-ink', 290, 144, 290, 160)
      + line('fig-guide', 130, 60, 390, 60) + line('fig-guide', 376, 120, 440, 120) + verticalDimension({ x: 384, ys: [60, 120], labels: [`${H} m`], side: 'left' })
      + lines(210, 192, [`${D1} mm`, `${L1} m`], 28).replace(/text-anchor="start"/g, 'text-anchor="middle"') + lines(364, 192, [`${D2} mm`, `${L2} m`], 28).replace(/text-anchor="start"/g, 'text-anchor="middle"') + inkText(286, 250, `friction factor ${f}`, 'middle') });
}
