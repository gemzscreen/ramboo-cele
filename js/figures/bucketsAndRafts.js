// Exam figures: bucket swung in a circle, logs in slots, leak of a main, bamboo raft, pumped sand fill, sand on a plastic sheet, crane foot on gravel, consolidation ring. Givens only.
import { svgFigure, dimText, inkText, line, rect, verticalDimension, dimensionLine, loadArrow, metres as m } from './parts.js';

const n = (x) => Number(x.toFixed(1));
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const poly = (cls, list) => `<polygon class="${cls}" points="${list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
const span = (y, x1, x2, text) => dimensionLine({ y, xs: [n(x1), n(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), y + 24, text, 'middle');
const whole = (x) => x.toLocaleString('en-US');

export function figBucket({ a, h, n: speed }) {
  const [x, y] = [250, 176]; const k = 118 / 1.55; const R1 = a * k; const R2 = (a + h) * k; const w = 13;
  const bucket = (s) => rect('fig-water', x - w + 2, n(s > 0 ? y + R1 : y - R2), 2 * w - 4, n(R2 - R1)) + line('fig-ink', x - w, n(y + s * (R1 - 14)), x - w, n(y + s * R2)) + line('fig-ink', x + w, n(y + s * (R1 - 14)), x + w, n(y + s * R2)) + line('fig-ink', x - w, n(y + s * R2), x + w, n(y + s * R2)) + line('fig-thin', x, y, x, n(y + s * (R1 - 14)));
  return svgFigure({ height: 352, label: `Bucket swung in an upright circle, drawn at its highest and lowest point. The water surface is ${m(a)} m from the center and the water is ${m(h)} m deep. The speed is ${speed} rpm.`,
    body: circle('fig-guide', x, y, R2).replace('<circle ', '<circle fill="none" ') + bucket(1) + bucket(-1) + circle('fig-ink-fill', x, y, 5) + line('fig-guide', x + 8, y, x + 128, y) + line('fig-guide', x + w, n(y + R1), x + 128, n(y + R1)) + line('fig-guide', x + w, n(y + R2), x + 128, n(y + R2)) + verticalDimension({ x: x + 134, ys: [y, n(y + R1), n(y + R2)], labels: [`${m(a)} m`, `${m(h)} m`] }) + dimText(x + 24, n(y - R2 - 4), 'highest point') + dimText(x - 24, n(y + R2 + 14), 'lowest point', 'end') + dimText(x + 134, y - 40, `${speed} rpm`) + dimText(x - 150, y + 6, 'center', 'middle') + line('fig-guide', x - 118, y, x - 8, y) });
}

export function figStopLogs({ b, H, c }) {
  const k = 40; const y2 = 216; const top = y2 - H * k; const x = 170; const step = (c / 1000) * k; const count = Math.ceil(H / (c / 1000)) + 1; const logs = [...Array(count)].map((_, i) => rect('fig-member', x, n(y2 - (i + 1) * step), 14, n(step))).join('');
  const w = 170; const x3 = 360; const front = [...Array(count)].map((_, i) => rect(i === 0 ? 'fig-shear' : 'fig-member', x3, n(y2 - (i + 1) * step), w, n(step))).join('');
  return svgFigure({ height: 278, label: `Section and front view of timber logs ${c} mm high in slots, in an opening ${m(b)} m wide, with ${m(H)} m of water on one side.`,
    body: rect('fig-water', 40, n(top), x - 40, n(H * k)) + rect('fig-wall', 30, y2, 220, 14) + logs + verticalDimension({ x: 76, ys: [n(top), y2], labels: [`${m(H)} m`] }) + dimText(214, y2 - 14, 'dry') + rect('fig-wall', x3 - 22, 14, 30, y2 - 14) + rect('fig-wall', x3 + w - 8, 14, 30, y2 - 14) + front + rect('fig-wall', x3 - 22, y2, w + 44, 14) + span(y2 + 32, x3 + 8, x3 + w - 8, `${m(b)} m, logs of ${c} mm`) });
}

export function figPipeLeak({ d, p }) {
  const y = 120; return svgFigure({ height: 176, label: `Water main with a round hole ${d} mm in diameter and a gauge pressure of ${p} kPa inside. A jet leaves the hole.`,
    body: rect('fig-water', 60, y - 34, 440, 68) + line('fig-line-ink', 60, y - 34, 274, y - 34) + line('fig-line-ink', 286, y - 34, 500, y - 34) + line('fig-line-ink', 60, y + 34, 500, y + 34) + poly('fig-shear', [[276, y - 34], [284, y - 34], [288, 24], [272, 24]]) + inkText(150, y + 7, `${p} kPa`, 'middle') + loadArrow(356, y, 416, y) + dimText(300, 46, `hole of ${d} mm`) });
}

export function figBambooRaft({ L, D, n: q, m: load }) {
  const [x, y] = [280, 126]; const count = 13; const r = 13; const x1 = x - count * r;
  return svgFigure({ height: 216, label: `End view of a raft of ${q} bamboo poles ${D} mm in diameter and ${m(L)} m long, with a load of ${load} kg, floating in a river.`,
    body: rect('fig-water', 40, y, 480, 60) + [...Array(count)].map((_, i) => circle('fig-member', x1 + r + 2 * r * i, y - 2, r) + circle('fig-thin', x1 + r + 2 * r * i, y - 2, r - 4).replace('<circle ', '<circle fill="none" ')).join('') + line('fig-line-shear', 40, y, x1 - 2, y) + line('fig-line-shear', x + count * r + 2, y, 520, y) + rect('fig-wall', x - 54, y - 59, 108, 42) + inkText(x, y - 32, `${load} kg`, 'middle') + dimText(x, 28, `${q} poles (not all drawn), each ${m(L)} m long`, 'middle') + dimText(x, y + 42, `${D} mm in diameter`, 'middle') });
}

export function figDredge({ r, q, V }) {
  const g = 150; return svgFigure({ height: 226, label: `Sand and water with a density of ${r} t per cubic meter are pumped from a river at ${q} cubic meters an hour to a fill of ${V} cubic meters.`,
    body: rect('fig-water', 30, g - 12, 140, 46) + rect('fig-soil', 30, g + 34, 500, 26) + rect('fig-soil', 170, g, 360, 34) + rect('fig-wall', 72, g - 28, 60, 18) + line('fig-line-ink', 90, g - 10, 78, g + 34) + `<path class="fig-ink-line" fill="none" d="M 118 ${g - 28} L 118 82 L 330 82 L 330 104"/>` + poly('fig-member', [[270, g], [330, 112], [470, 112], [520, g]]) + inkText(396, 138, `${whole(V)} m³`, 'middle') + loadArrow(190, 70, 262, 70) + dimText(226, 52, `mix ${r} t/m³, ${whole(q)} m³/h`, 'middle') + dimText(132, g + 24, 'river', 'middle') });
}

export function figLinerSlip({ s, t, b }) {
  const a = (b * Math.PI) / 180; const [x0, y0] = [300, 190]; const L = 230; const at = (d, u) => [x0 + d * Math.cos(a) + -u * Math.sin(a), y0 - d * Math.sin(a) - u * Math.cos(a)];
  return svgFigure({ height: 252, label: `Shear box with sand on a plastic sheet under ${s} kPa, which slides at ${t} kPa, and a sand cover on the sheet on a slope of ${b} degrees.`,
    body: rect('fig-soil', 60, 86, 120, 46) + line('fig-line-shear', 40, 134, 200, 134) + rect('fig-wall', 40, 137, 160, 16) + rect('fig-member', 60, 74, 120, 12) + [80, 120, 160].map((x) => loadArrow(x, 40, x, 72)).join('') + inkText(120, 28, `${s} kPa`, 'middle') + loadArrow(196, 112, 236, 112) + dimText(120, 182, `slides at ${t} kPa`, 'middle')
      + poly('fig-wall', [[x0, y0], at(L, 0), [at(L, 0)[0], y0]]) + poly('fig-soil', [at(6, 2), at(L, 2), at(L, 24), at(6, 24)]) + `<path class="fig-line-shear" fill="none" d="M ${x0} ${y0} L ${n(at(L, 0)[0])} ${n(at(L, 0)[1])}"/>` + dimText(x0 + 84, y0 + 22, `${b}°`) + dimText(n(at(L, 0)[0] + 10), n(at(L, 0)[1] + 8), 'sheet') + dimText(n(at(L / 2, 38)[0]), n(at(L / 2, 38)[1]), 'sand', 'middle') });
}

export function figCranePad({ P, a, t }) {
  const k = 70; const x = 280; const w = (a * k) / 2; const y = 104; const c = y + t * k;
  return svgFigure({ height: 286, label: `Crane foot with a load of ${P} kN on a square mat of ${m(a)} m over ${m(t)} m of gravel and clay.`,
    body: rect('fig-soil', 60, y, 400, n(c - y)) + line('fig-ink', 60, y, 460, y) + line('fig-ink', 60, n(c), 460, n(c)) + rect('fig-water', 60, n(c), 400, 44).replace('fig-water', 'fig-thin').replace('<rect ', '<rect fill="none" ') + rect('fig-member', n(x - w), y - 14, n(2 * w), 14) + rect('fig-wall', x - 24, y - 26, 48, 12) + rect('fig-wall', x - 8, y - 62, 16, 36) + loadArrow(x, 8, x, y - 64) + inkText(x + 14, 26, `${P} kN`)
      + line('fig-guide', n(x - w), y, n(x - w - (c - y) / 2), n(c)) + line('fig-guide', n(x + w), y, n(x + w + (c - y) / 2), n(c)) + verticalDimension({ x: 482, ys: [y, n(c)], labels: [`${m(t)} m`] }) + dimText(72, n((y + c) / 2 + 6), 'gravel') + dimText(72, n(c + 28), 'clay') + span(n(c + 64), x - w, x + w, `mat ${m(a)} m by ${m(a)} m`) });
}

export function figRootTime({ h, t }) {
  const [x1, x2, y] = [70, 210, 176]; const [gx, gy] = [320, 206]; const T = Math.sqrt(t); const X = (s) => gx + (s / (1.7 * T)) * 190; const U = (s) => { const q = (0.848 * s * s) / t; let u = 1; for (let i = 0; i < 40; i++) { const M = (Math.PI * (2 * i + 1)) / 2; u -= (2 / (M * M)) * Math.exp(-M * M * q); } return u; }; const curve = [...Array(41)].map((_, i) => { const s = (1.7 * T * i) / 40; return `${n(X(s))},${n(60 + 130 * U(s))}`; }).join(' ');
  return svgFigure({ height: 262, label: `Clay sample ${h} mm high in a ring between two drains, and the plot of its settlement against the square root of time. 90 percent is reached after ${t} minutes.`,
    body: rect('fig-wall', x1 - 12, 78, 12, y - 62) + rect('fig-wall', x2, 78, 12, y - 62) + rect('fig-soil', x1, 96, x2 - x1, y - 96) + rect('fig-member', x1, 82, x2 - x1, 14) + rect('fig-member', x1, y, x2 - x1, 16) + [110, 170].map((x) => loadArrow(x, 40, x, 78)).join('') + dimText(140, n((96 + y) / 2 + 6), `clay, ${h} mm`, 'middle') + dimText(140, y + 42, 'drains above and below', 'middle')
      + line('fig-dim', gx, 50, gx, gy) + line('fig-dim', gx, 50, gx + 200, 50) + `<polyline class="fig-line-shear" fill="none" points="${curve}"/>` + line('fig-guide', n(X(T)), 50, n(X(T)), n(60 + 117)) + circle('fig-ink-fill', X(T), 60 + 117, 5) + dimText(n(X(T)), 38, `${t} min`, 'middle') + dimText(n(X(T) + 6), 60 + 148, '90%', 'middle') + dimText(gx + 100, gy + 34, 'settlement, against root of time', 'middle') });
}
