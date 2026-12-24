// Exam figures: patrol car behind a speeding car, welded girder, model of a valve, clay layer that settles, town with a fire main, beam in a bending test. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const flow = (x1, x2, y) => line('fig-ink', x1, y, x2 - 8, y) + poly('fig-ink-fill', [[x2 - 9, y - 5], [x2 - 9, y + 5], [x2, y]]);

export function figPatrolChase({ V, w, a }) {
  const car = (x, y, cls) => poly(cls, [[x, y - 6], [x, y - 18], [x - 12, y - 20], [x - 20, y - 32], [x - 40, y - 32], [x - 50, y - 19], [x - 58, y - 16], [x - 58, y - 6]]) + dot(x - 14, y - 5, 5) + dot(x - 45, y - 5, 5);
  return svgFigure({ height: 170, label: `A car passes a parked patrol car at ${V} km/h. The patrol car starts ${w} s later with ${a} m/s² of pickup.`,
    body: line('fig-line-ink', 30, 120, 570, 120) + car(130, 120, 'fig-wall') + car(400, 120, 'fig-member') + flow(420, 500, 100) + inkText(460, 84, `${V} km/h`, 'middle') + dimText(100, 72, 'patrol car', 'middle') + inkText(30, 148, `starts after ${w} s, ${m(a)} m/s²`) + dimText(400, 148, 'steady speed', 'middle') });
}

export function figUnequalGirder({ b1, t1, b2, t2, h, w }) {
  const k = Math.min(190 / (h + t1 + t2), 300 / Math.max(b1, b2)); const x = 270; const y = 40; const q = Math.max(4, w * k); const [a, c] = [Math.max(6, t1 * k), Math.max(6, t2 * k)]; const e = y + a + h * k;
  return svgFigure({ height: Math.round(e + c + 34), label: `Girder of three plates: top flange ${b1} by ${t1} mm, web ${h} by ${w} mm, bottom flange ${b2} by ${t2} mm.`,
    body: rect('fig-member', n(x - (b1 * k) / 2), y, n(b1 * k), n(a)) + rect('fig-member', n(x - q / 2), n(y + a), n(q), n(h * k)) + rect('fig-member', n(x - (b2 * k) / 2), n(e), n(b2 * k), n(c)) + inkText(x, y - 14, `${b1} × ${t1} mm`, 'middle') + inkText(x, n(e + c + 24), `${b2} × ${t2} mm`, 'middle') + inkText(n(x + q / 2 + 14), n(y + a + (h * k) / 2 + 5), `web ${h} × ${w} mm`) });
}

export function figValveModel({ n: scale, V, D }) {
  const pipe = (x1, x2, y, r) => line('fig-line-ink', x1, y - r, x2, y - r) + line('fig-line-ink', x1, y + r, x2, y + r) + rect('fig-water', x1, y - r, x2 - x1, 2 * r) + poly('fig-member', [[(x1 + x2) / 2 - r, y - r], [(x1 + x2) / 2 + r, y + r], [(x1 + x2) / 2 + r, y - r], [(x1 + x2) / 2 - r, y + r]]);
  return svgFigure({ height: 190, label: `Real valve in a pipe of ${D} mm with a speed of ${m(V)} m/s, and a model ${scale} times smaller.`,
    body: pipe(50, 310, 90, 34) + pipe(400, 550, 90, 14) + flow(66, 126, 90) + dimText(180, 34, 'real valve', 'middle') + dimText(475, 34, 'model, water', 'middle') + inkText(180, 154, `${D} mm, ${m(V)} m/s`, 'middle') + inkText(475, 154, `1:${scale}`, 'middle') });
}

export function figLateSettlement({ H }) {
  const t = 100; const b = 210;
  return svgFigure({ height: 270, label: `Clay layer ${m(H)} m thick under a sand fill, on dense sand.`,
    body: rect('fig-wall', 60, 50, 460, 50) + rect('fig-member', 60, t, 460, b - t) + rect('fig-wall', 60, b, 460, 40) + line('fig-line-ink', 60, 50, 520, 50) + dimText(290, 80, 'sand fill', 'middle') + inkText(290, 160, 'clay', 'middle') + dimText(290, 235, 'dense sand', 'middle') + verticalDimension({ x: 545, ys: [t, b], labels: [`${m(H)} m`] }) });
}

export function figFireMain({ P, h }) {
  const house = (x, y) => rect('fig-member', x, y, 34, 24) + poly('fig-wall', [[x - 5, y], [x + 17, y - 18], [x + 39, y]]);
  return svgFigure({ height: 210, label: `Tank above a town of ${P},000 people. The main must carry the use of the town and a fire flow for ${h} hours.`,
    body: ground(40, 560, 180) + rect('fig-water', 90, 60, 90, 40) + line('fig-line-ink', 90, 48, 90, 100) + line('fig-line-ink', 180, 48, 180, 100) + line('fig-line-ink', 90, 100, 180, 100) + line('fig-line-ink', 104, 100, 104, 180) + line('fig-line-ink', 166, 100, 166, 180) + line('fig-line-ink', 135, 100, 135, 172) + line('fig-line-ink', 135, 172, 350, 172) + flow(200, 270, 160) + house(360, 156) + house(420, 156) + house(480, 156) + inkText(440, 112, `${P},000 people`, 'middle') + dimText(135, 40, 'tank', 'middle') + dimText(235, 146, 'main', 'middle') });
}

export function figBeamBreak({ b, d, L, x }) {
  const k = 330 / L; const x0 = 110; const x1 = x0 + 330; const y = 90; const s = d * k; const [p, q] = [x0 + 110, x0 + 220]; const c = p - x * k;
  return svgFigure({ height: Math.round(y + s + 78), label: `Concrete beam ${b} mm wide and ${d} mm deep on a span of ${L} mm, loaded at the third points. The second beam broke ${x} mm outside the middle third.`,
    body: rect('fig-member', x0 - 24, y, 378, n(s)) + loadArrow(p, 40, p, y - 2) + loadArrow(q, 40, q, y - 2) + inkText(p, 30, 'P/2', 'middle') + inkText(q, 30, 'P/2', 'middle') + poly('fig-ink-fill', [[x0, y + s], [x0 - 9, y + s + 16], [x0 + 9, y + s + 16]]) + poly('fig-ink-fill', [[x1, y + s], [x1 - 9, y + s + 16], [x1 + 9, y + s + 16]]) + line('fig-guide', n(c), y, n(c), n(y + s)) + dimText(n(c - 8), n(y + s / 2 + 5), 'second break', 'end') + dimensionLine({ y: Math.round(y + s + 34), xs: [x0, p, q, x1], above: [], below: '' }) + inkText((x0 + x1) / 2, Math.round(y + s + 62), `3 × ${L / 3} mm`, 'middle') + inkText(486, n(y + s / 2 + 5), `${b} × ${d} mm`) });
}
