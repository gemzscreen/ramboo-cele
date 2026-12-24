// Exam figures: beam with a king post and rods, braced frame, band brake, glued slanting joint, plates of a moment connection, corbel, plank with a topping, footing in uplift. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', x1, y1, n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figKingPost({ L, a, w, b, d }) {
  const [x1, x2, y] = [80, 480, 100]; const c = 280; const e = y + 9 + Math.round((a / L) * 400);
  return svgFigure({ height: e + 74, label: `Timber beam of ${m(L)} m with ${w} kN/m, a post of ${m(a)} m below its middle and two steel rods.`,
    body: rect('fig-member', x1, y, x2 - x1, 18) + line('fig-line-ink', x1, y - 34, x2, y - 34) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => loadArrow(x1 + i * 50, y - 34, x1 + i * 50, y - 2)).join('') + inkText(c, y - 46, `${w} kN/m`, 'middle') + rect('fig-wall', c - 6, y + 18, 12, e - y - 18) + line('fig-line-ink', x1, y + 9, c, e) + line('fig-line-ink', c, e, x2, y + 9) + poly('fig-wall', [[x1, y + 18], [x1 - 12, y + 40], [x1 + 12, y + 40]]) + poly('fig-wall', [[x2, y + 18], [x2 - 12, y + 40], [x2 + 12, y + 40]]) + line('fig-guide', c, e, 520, e) + verticalDimension({ x: 516, ys: [y + 9, e], labels: [`${m(a)} m`] }) + dimensionLine({ y: e + 26, xs: [x1, c, x2], above: ['', ''], below: '' }) + dimText(c, e + 54, `${m(L)} m, post at the middle; beam ${b} by ${d} mm`, 'middle') });
}

export function figBracedFrame({ H, b, h, A }) {
  const k = Math.min(300 / b, 190 / h); const [x, g] = [130, 270]; const [r, t] = [x + b * k, g - h * k];
  return svgFigure({ height: 330, label: `Frame ${m(b)} m wide and ${m(h)} m high with one brace and ${H} kN at the top.`,
    body: ground(90, n(r + 50) * 1, g + 8) + line('fig-line-ink', x, g, x, n(t)) + line('fig-line-ink', n(r), g, n(r), n(t)) + line('fig-line-ink', x, n(t), n(r), n(t)) + line('fig-line-ink', x, g, n(r), n(t)) + [[x, g], [r, g], [x, t], [r, t]].map(([p, q]) => circle('fig-member', p, q, 6)).join('') + loadArrow(x - 66, n(t) * 1, x - 8, n(t) * 1) + inkText(x - 60, n(t - 12), `${H} kN`) + dimText(n((x + r) / 2 + 14), n((g + t) / 2 + 28), `brace ${A} mm²`) + verticalDimension({ x: Math.round(r + 40), ys: [Math.round(t), g], labels: [`${m(h)} m`] }) + dimensionLine({ y: g + 28, xs: [x, Math.round(r)], above: [''], below: '' }) + dimText(n((x + r) / 2), g + 52, `${m(b)} m`, 'middle') });
}

export function figBandBrake({ D, beta, a, L, T }) {
  const [x, y, r] = [250, 110, 66]; const f = ((beta - 180) * Math.PI) / 180; const g = 236; const p = [x - r, y]; const s = [x + r * Math.cos(f), y + r * Math.sin(f)]; const w = 190; const q = s[0] + ((w - s[1]) * -Math.sin(f)) / Math.cos(f); const e = 520;
  return svgFigure({ height: 320, label: `Drum of ${D} mm with a band over ${beta}°. The band is fixed at the pivot and joined to a lever of ${L} mm, ${a} mm from the pivot.`,
    body: circle('fig-member', x, y, r) + circle('fig-ink-fill', x, y, 5) + `<path class="fig-line-ink" fill="none" d="M ${p[0]} ${g} L ${p[0]} ${y} A ${r} ${r} 0 ${beta > 180 ? 1 : 0} 1 ${n(s[0])} ${n(s[1])} L ${n(q)} ${w} L ${n(q)} ${g}"/>` + circle('fig-member', q + 7, w + 3, 6) + rect('fig-wall', p[0] - 8, g - 5, e - p[0] + 8, 10) + circle('fig-member', p[0], g, 7) + circle('fig-ink-fill', q, g, 4) + poly('fig-wall', [[p[0], g + 6], [p[0] - 12, g + 26], [p[0] + 12, g + 26]]) + loadArrow(e - 8, g - 62, e - 8, g - 8) + inkText(e - 20, g - 46, 'P', 'end') + `<path class="fig-ink" fill="none" d="M ${x + 34} ${y - 22} A 40 40 0 0 0 ${x - 34} ${y - 22}"/>` + poly('fig-ink-fill', [[x + 38, y - 14], [x + 40, y - 28], [x + 28, y - 22]]) + inkText(x, y + 28, `${T} N·m`, 'middle') + dimText(x - r - 14, y - 40, `drum ${D} mm`, 'end') + dimText(x + r + 24, y - 20, `band over ${beta}°`) + dimensionLine({ y: g + 40, xs: [p[0], Math.round(q)], above: [''], below: '' }) + dimText(n((p[0] + q) / 2), g + 64, `${a} mm`, 'middle') + dimText(x + r + 60, g + 30, `lever ${L} mm`) });
}

export function figScarfJoint({ P, b, h, q }) {
  const [t, B] = [90, 170]; const c = 280; const dx = 40 / Math.tan((q * Math.PI) / 180);
  return svgFigure({ height: 250, label: `Timber of ${b} by ${h} mm with a glued joint at ${q}° with its length, pulled with ${P} kN.`,
    body: poly('fig-member', [[90, t], [c + dx, t], [c - dx, B], [90, B]]) + poly('fig-wall', [[470, t], [c + dx, t], [c - dx, B], [470, B]]) + line('fig-line-ink', n(c + dx), t, n(c - dx), B) + arrow(84, 130, 34, 130) + arrow(476, 130, 526, 130) + inkText(34, 114, `${P} kN`) + inkText(526, 114, `${P} kN`, 'end') + dimText(n(c + 10), B + 30, `joint at ${q}° with the length`, 'middle') + dimText(280, 60, `${b} mm by ${h} mm`, 'middle') + verticalDimension({ x: 544, ys: [t, B], labels: [`${h}`] }) });
}

export function figFlangePlates({ M, d, bp, a }) {
  const [y, x] = [90, 130]; const H = 130;
  return svgFigure({ height: 300, label: `Beam ${d} mm deep on a column, with a plate on each flange, ${bp} mm wide, and a moment of ${M} kN·m.`,
    body: rect('fig-wall', x - 60, 30, 14, 240) + rect('fig-wall', x - 14, 30, 14, 240) + rect('fig-member', x - 46, 30, 32, 240) + rect('fig-wall', x + 6, y, 344, 10) + rect('fig-wall', x + 6, y + H - 10, 344, 10) + rect('fig-member', x + 6, y + 10, 344, H - 20) + rect('fig-ink-fill', x, y - 9, 150, 9) + rect('fig-ink-fill', x, y + H, 150, 9) + dimText(x + 8, y - 18, `plate ${bp} mm wide, ${a} mm welds on both sides`) + `<path class="fig-ink" fill="none" d="M 500 ${y + 12} A 60 60 0 0 1 500 ${y + H - 12}"/>` + poly('fig-ink-fill', [[494, y + H - 8], [508, y + H - 8], [504, y + H - 21]]) + inkText(470, y + H + 38, `${M} kN·m`, 'middle') + verticalDimension({ x: 340, ys: [y, y + H], labels: [`${d} mm`] }) + dimText(x + 10, y + H + 38, 'same plate below') });
}

export function figCorbel({ V, N, a, d, h, b }) {
  const [x, y] = [190, 90]; const k = 0.34; const w = Math.max(a * k + 60, 100);
  return svgFigure({ height: 350, label: `Corbel ${b} mm wide with ${V} kN down and ${N} kN outward, ${a} mm from the column.`,
    body: rect('fig-member', x - 90, 20, 90, 270) + poly('fig-member', [[x, y], [x + w, y], [x + w, y + h * k * 0.5], [x, y + h * k]]) + line('fig-line-ink', x - 70, y + (h - d) * k, n(x + w - 8), y + (h - d) * k) + line('fig-line-ink', x - 70, y + (h - d) * k, x - 70, y + h * k) + rect('fig-wall', n(x + a * k - 14), y - 8, 28, 8) + loadArrow(n(x + a * k) * 1, 34, n(x + a * k) * 1, y - 10) + inkText(n(x + a * k + 12), 48, `${V} kN`) + arrow(n(x + w + 6) * 1, y - 4, n(x + w + 56) * 1, y - 4) + inkText(n(x + w + 62), y + 1, `${N} kN`) + line('fig-guide', n(x + w) * 1, y + (h - d) * k, 420, y + (h - d) * k) + line('fig-guide', x, y + h * k, 420, y + h * k) + verticalDimension({ x: 416, ys: [Math.round(y + (h - d) * k), Math.round(y + h * k)], labels: [`d = ${d} mm`] }) + dimensionLine({ y: Math.round(y + h * k + 24), xs: [x, Math.round(x + a * k)], above: [''], below: '' }) + dimText(x + 8, n(y + h * k + 48), `a = ${a} mm`) + dimText(x + w + 26, n(y + h * k + 48), `corbel ${b} mm wide, ${h} mm deep`) });
}

export function figToppedPlank({ P, e, h, t, b, L }) {
  const k = 0.5; const w = 360; const [x, y] = [90, 80]; const [T, H] = [t * k, h * k];
  return svgFigure({ height: Math.round(y + T + H + 100), label: `Precast plank ${b} mm wide and ${h} mm deep with a topping of ${t} mm. The tendons lie ${e} mm below its center.`,
    body: rect('fig-member', x, y, w, n(T)) + rect('fig-wall', x, n(y + T), w, n(H)) + [0, 1, 2, 3, 4, 5].map((i) => circle('fig-ink-fill', x + 30 + i * 60, y + T + H / 2 + e * k, 4)).join('') + line('fig-guide', x - 16, n(y + T + H / 2), x + w + 90, n(y + T + H / 2)) + line('fig-guide', x + w - 30, n(y + T + H / 2 + e * k), x + w + 90, n(y + T + H / 2 + e * k)) + dimText(x + w + 96, n(y + T + H / 2 + (e * k) / 2 + 5), `${e} mm`) + verticalDimension({ x: 64, ys: [y, Math.round(y + T), Math.round(y + T + H)], labels: [`${t}`, `${h}`], side: 'left' }) + dimText(x + w / 2, y - 14, 'topping cast on the plank', 'middle') + dimText(x + w / 2, n(y + T + H + 30), `${b} mm wide, span ${m(L)} m`, 'middle') + inkText(x + w / 2, n(y + T + H + 56), `prestress ${P} kN`, 'middle') });
}

export function figUpliftFooting({ T, b, t, c, D, g }) {
  const k = Math.min(200 / D, 260 / b); const [x, y] = [260, 90]; const B = y + D * k; const s = t * k;
  return svgFigure({ height: Math.round(B + 62), label: `Footing ${m(b)} m square and ${m(t)} m thick, ${m(D)} m deep, pulled up with ${T} kN.`,
    body: rect('fig-soil', 60, y, 400, n(B - y)) + ground(60, n(x - (c * k) / 2) * 1, y) + ground(n(x + (c * k) / 2) * 1, 460, y) + rect('fig-wall', n(x - (b * k) / 2), n(B - s), n(b * k), n(s)) + rect('fig-wall', n(x - (c * k) / 2), y, n(c * k), n(B - s - y)) + arrow(x, y, x, 30) + inkText(x + 12, 44, `${T} kN`) + dimText(74, y + 28, `soil ${g} kN/m³`) + verticalDimension({ x: 490, ys: [y, Math.round(B - s), Math.round(B)], labels: ['', `${m(t)} m`] }) + dimText(500, n((y + B - s) / 2 + 5), '') + verticalDimension({ x: 40, ys: [y, Math.round(B)], labels: [`${m(D)} m`] }) + dimensionLine({ y: Math.round(B + 18), xs: [Math.round(x - (b * k) / 2), Math.round(x + (b * k) / 2)], above: [''], below: '' }) + dimText(x, n(B + 42), `${m(b)} m square`, 'middle') + dimText(n(x + (c * k) / 2 + 10), y + 28, `pedestal ${m(c)} m square`) });
}
