// Exam figures: winch with gears, timber and steel beam side by side, lattice tower, beam with bars that stop, prestressed section with bars, pipe welded to a plate, block of a guy wire, rebound hammer. Givens only.
import { svgFigure, dimText, inkText, line, rect, verticalDimension, dimensionLine, ground, loadArrow, metres as m } from './parts.js';

const n = (x) => Number(x.toFixed(1));
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const poly = (cls, list) => `<polygon class="${cls}" points="${list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
const span = (y, x1, x2, text) => dimensionLine({ y, xs: [n(x1), n(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), y + 24, text, 'middle');
const pin = (x, y) => poly('fig-wall', [[x, y], [x - 11, y + 18], [x + 11, y + 18]]) + ground(Math.round(x - 22), Math.round(x + 22), y + 18);

export function figGearWinch({ n: speed, a, b, c, d, D, W }) {
  const y = 142; const [ra, rb, rc, rd] = [a, b, c, d]; const x1 = 110; const x2 = x1 + ra + rb; const x3 = x2 + rc + rd; const rr = Math.min(rd - 10, D * 0.16); const x = n(x3 + rr);
  return svgFigure({ height: 346, label: `Winch with a motor of ${speed} rpm, a first pair of gears with ${a} and ${b} teeth and a second pair with ${c} and ${d} teeth. The drum has a diameter of ${D} mm and lifts ${W} kN.`,
    body: circle('fig-member', x1, y, ra) + circle('fig-member', x2, y, rb) + circle('fig-wall', x2, y, rc) + circle('fig-member', x3, y, rd) + circle('fig-wall', x3, y, rr) + [x1, x2, x3].map((z) => circle('fig-ink-fill', z, y, 4)).join('') + line('fig-ink', x, y, x, 270) + rect('fig-wall', n(x - 38), 270, 76, 34) + inkText(x, 293, `${W} kN`, 'middle')
      + dimText(x1, 28, `motor, ${speed} rpm`, 'middle') + line('fig-guide', x1, 36, x1, n(y - ra - 2)) + dimText(24, 280, `first pair: ${a} and ${b} teeth`) + dimText(24, 306, `second pair: ${c} and ${d} teeth`) + dimText(24, 332, `rope on the drum: ${D} mm in diameter`) });
}

export function figSideBeams({ b, h, L, w }) {
  const [x1, x2] = [50, 330]; const y = 80; const k = 0.42; const [bx, by] = [436, 190]; const [bw, bh] = [b * k, h * k];
  return svgFigure({ height: 246, label: `Timber beam ${b} mm by ${h} mm and a steel beam side by side on a span of ${m(L)} m with ${w} kN/m on both together.`,
    body: rect('fig-member', x1, y, x2 - x1, 20) + [...Array(8)].map((_, i) => loadArrow(x1 + 4 + ((x2 - x1 - 8) * i) / 7, 46, x1 + 4 + ((x2 - x1 - 8) * i) / 7, y - 2)).join('') + line('fig-ink', x1, 46, x2, 46) + inkText(190, 34, `${w} kN/m on both`, 'middle') + pin(x1 + 8, y + 20) + pin(x2 - 8, y + 20) + span(y + 66, x1 + 8, x2 - 8, `${m(L)} m`)
      + rect('fig-soil', bx - 34, n(by - bh - 12), 160, 12) + rect('fig-member', bx, n(by - bh), n(bw), n(bh)) + rect('fig-wall', n(bx + bw + 8), n(by - bh), 34, 6) + rect('fig-wall', n(bx + bw + 8), n(by - 0.35 * bh - 6), 34, 6) + rect('fig-wall', n(bx + bw + 22), n(by - bh + 6), 6, n(0.65 * bh - 12)) + verticalDimension({ x: bx - 14, ys: [n(by - bh), by], labels: [''] }) + dimText(bx - 24, n(by - bh / 2 + 6), `${h} mm`, 'end') + dimText(n(bx + bw / 2 - 6), by + 24, `${b} mm`, 'middle') + dimText(n(bx + bw + 38), by + 48, 'timber and steel', 'end') });
}

export function figLatticeTower({ F, h, b, a, G }) {
  const y2 = 330; const H = 270; const k = H / h; const w = Math.max(26, b * k); const x = 220; const count = Math.max(4, Math.round(h / a)); const p = H / count; const top = y2 - H; const bars = [...Array(count)].map((_, i) => { const y = y2 - i * p; return line('fig-thin', x, n(y), n(x + w), n(y - p)) + line('fig-thin', x, n(y - p), n(x + w), n(y - p)); }).join('');
  const [px, py, s] = [420, 232, 44]; return svgFigure({ height: 392, label: `Square lattice tower ${m(h)} m high with legs ${m(b)} m apart, pushed at its top with ${F} kN. It weighs ${G} kN.`,
    body: ground(150, 330, y2) + line('fig-ink', x, y2, x, top) + line('fig-ink', n(x + w), y2, n(x + w), top) + bars + loadArrow(x - 74, top, x - 4, top) + inkText(x - 80, top + 6, `${F} kN`, 'end') + verticalDimension({ x: 180, ys: [top, y2], labels: [''] }) + dimText(170, 200, `${m(h)} m`, 'end') + span(y2 + 26, x, x + w, `${m(b)} m`) + dimText(n(x + w + 20), 120, `weight ${G} kN`)
      + rect('fig-thin', px, py, s, s).replace('<rect ', '<rect fill="none" ') + [[px, py], [px + s, py], [px, py + s], [px + s, py + s]].map(([u, v]) => circle('fig-ink-fill', u, v, 4)).join('') + loadArrow(px - 50, py + s / 2, px - 8, py + s / 2) + dimText(px + s / 2, py + s + 28, 'legs from above', 'middle') + dimText(px - 30, py + s / 2 - 12, 'wind', 'middle') });
}

export function figBarCut({ L, w, d, q }) {
  const [x1, x2] = [70, 510]; const [y, H] = [80, 70]; const cut = 52;
  return svgFigure({ height: 256, label: `Simple concrete beam with a span of ${m(L)} m under ${w} kN/m. Some of the ${q} mm bottom bars stop before the supports. The effective depth is ${d} mm.`,
    body: line('fig-ink', x1 - 14, 42, x2 + 14, 42) + [...Array(11)].map((_, i) => loadArrow(x1 - 10 + ((x2 - x1 + 20) * i) / 10, 42, x1 - 10 + ((x2 - x1 + 20) * i) / 10, y - 2)).join('') + inkText(290, 30, `${w} kN/m`, 'middle') + rect('fig-member', x1 - 14, y, x2 - x1 + 28, H) + line('fig-ink', x1 - 8, y + H - 10, x2 + 8, y + H - 10) + line('fig-line-shear', x1 + cut, y + H - 18, x2 - cut, y + H - 18) + pin(x1, y + H) + pin(x2, y + H)
      + verticalDimension({ x: 496, ys: [y, y + H - 14], labels: [''] }) + dimText(486, y + 26, `${d} mm`, 'end') + dimText(290, y + H - 28, 'bars that stop, not to scale', 'middle') + span(y + H + 48, x1, x2, `${m(L)} m`) });
}

export function figMixedSteel({ b, p, S, A: bars }) {
  const k = 200 / (p + 100); const [x, y] = [200, 20]; const w = b * k; const H = (p + 100) * k; const ys = y + p * k; const yb = y + (p + 50) * k; const strands = [0.24, 0.42, 0.58, 0.76].map((t) => circle('fig-shear', x + w * t, ys, 4)).join(''); const rods = [0.16, 0.5, 0.84].map((t) => circle('fig-ink-fill', x + w * t, yb, 5)).join('');
  return svgFigure({ height: 268, label: `Prestressed beam ${b} mm wide with strands of ${S} mm² at a depth of ${p} mm and bars of ${bars} mm² 50 mm lower.`,
    body: rect('fig-member', x, y, n(w), n(H)) + strands + rods + verticalDimension({ x: 176, ys: [y, n(ys)], labels: [''] }) + dimText(166, n((y + ys) / 2 + 6), `${p} mm`, 'end') + dimText(166, n(yb + 4), 'and 50 mm', 'end') + line('fig-guide', 172, n(yb), x, n(yb)) + span(n(y + H + 14), x, x + w, `${b} mm`)
      + line('fig-guide', n(x + w * 0.76 + 6), n(ys), n(x + w + 22), n(ys - 22)) + dimText(n(x + w + 28), n(ys - 18), `strands ${S} mm²`) + line('fig-guide', n(x + w * 0.84 + 7), n(yb), n(x + w + 22), n(yb + 6)) + dimText(n(x + w + 28), n(yb + 12), `bars ${bars} mm²`) });
}

export function figRingWeld({ D, P, e }) {
  const k = 300 / 900; const [x, y] = [120, 116]; const H = Math.max(34, D * k); const x2 = x + e * k; const [cx, r] = [506, 34];
  return svgFigure({ height: 246, label: `Steel pipe ${D} mm in diameter, welded all around to an upright plate, with ${P} kN at ${e} mm from the plate.`,
    body: rect('fig-wall', x - 16, 30, 16, 176) + rect('fig-member', x, n(y - H / 2), n(x2 - x + 14), n(H)) + poly('fig-ink-fill', [[x, y - H / 2], [x, y - H / 2 - 9], [x + 9, y - H / 2]]) + poly('fig-ink-fill', [[x, y + H / 2], [x, y + H / 2 + 9], [x + 9, y + H / 2]]) + loadArrow(n(x2), 30, n(x2), n(y - H / 2 - 2)) + inkText(n(x2 + (e > 700 ? -12 : 12)), 40, `${P} kN`, e > 700 ? 'end' : 'start') + span(n(y + H / 2 + 34), x, x2, `${e} mm`)
      + circle('fig-member', cx, y, r) + `<circle class="fig-line-ink" fill="none" cx="${cx}" cy="${y}" r="${r + 3}"/>` + dimText(cx, y + 64, `pipe ${D} mm`, 'middle') + dimText(cx, y + 90, 'weld all around', 'middle') });
}

export function figGuyBlock({ T, o, a, h }) {
  const k = 64; const g = 210; const x = 330; const w = (a * k) / 2; const t = (o * Math.PI) / 180; const L = 150; const [ex, ey] = [x - L * Math.cos(t), g - h * k - L * Math.sin(t)]; const top = g - h * k; const s = Math.min(0, ey - 24); const Y = (v) => v - s; const at = (d) => [x - d * Math.cos(t), top - d * Math.sin(t)];
  return svgFigure({ height: n(Y(272)), label: `Square concrete block ${m(a)} m wide and ${m(h)} m thick on the ground. A guy wire pulls at the middle of its top with ${T} kN at ${o} degrees from the horizontal.`,
    body: ground(140, 500, n(Y(g))) + rect('fig-member', n(x - w), n(Y(top)), n(2 * w), n(h * k)) + line('fig-ink', x, n(Y(top)), n(at(70)[0]), n(Y(at(70)[1]))) + loadArrow(n(at(66)[0]), n(Y(at(66)[1])), n(ex), n(Y(ey))) + inkText(n(ex - 12), n(Y(ey + 14)), `${T} kN`, 'end') + line('fig-guide', n(x - 90), n(Y(top)), n(x - w), n(Y(top))) + line('fig-guide', n(Math.min(x - w, x - 100)), n(Y(top)), 190, n(Y(top))) + dimText(n(x - 100 - w * 0.2), n(Y(top - 10)), `${o}°`, 'middle') + verticalDimension({ x: n(x + w + 18), ys: [n(Y(top)), n(Y(g))], labels: [`${m(h)} m`] }) + span(n(Y(g + 26)), x - w, x + w, `${m(a)} m square`) });
}

export function figRebound({ p, q, R, f, Q, e, X }) {
  const [x0, y0, W, H] = [90, 206, 270, 170]; const [r1, r2] = [28, 48]; const top = 60; const PX = (r) => x0 + (W * (r - r1)) / (r2 - r1); const PY = (s) => y0 - (H * s) / top; const c = (r) => p * r - q; const rs = [...Array(21)].map((_, i) => r1 + i).filter((r) => c(r) >= 0 && c(r) <= top);
  const mark = (r, s, i) => circle('fig-ink-fill', PX(r), PY(s), 5) + inkText(n(PX(r) + 9), n(PY(s) + 18), `${i}`) + dimText(x0 + W + 24, 70 + 28 * i, `core ${i}: ${s} MPa at ${r}`);
  return svgFigure({ height: 256, label: `Curve of a rebound hammer, strength equal to ${p} times the reading less ${q}. Core 1 has ${f} MPa at a reading of ${R}, and core 2 has ${e} MPa at a reading of ${Q}. A third place has a reading of ${X}.`,
    body: line('fig-dim', x0, y0, x0 + W, y0) + line('fig-dim', x0, y0, x0, y0 - H) + `<polyline class="fig-ink-line" fill="none" points="${rs.map((r) => `${n(PX(r))},${n(PY(c(r)))}`).join(' ')}"/>` + [30, 35, 40, 45].map((r) => line('fig-dim', n(PX(r)), y0, n(PX(r)), y0 + 5) + dimText(n(PX(r)), y0 + 24, `${r}`, 'middle')).join('') + [20, 40, 60].map((s) => line('fig-dim', x0 - 5, n(PY(s)), x0, n(PY(s))) + dimText(x0 - 10, n(PY(s) + 6), `${s}`, 'end')).join('') + (R <= Q ? mark(R, f, 1) + mark(Q, e, 2) : mark(Q, e, 2) + mark(R, f, 1)) + dimText(x0 + W / 2, y0 + 46, 'reading R', 'middle') + dimText(x0 + 12, y0 - H + 6, 'strength, MPa') });
}
