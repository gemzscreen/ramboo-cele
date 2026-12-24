// Exam figures: bend of a canal, hanging plate hit by a jet, half-sphere window, footing with an inclined load, fill between a wall and rock, clay liner, pressure tank, pump on a mountain. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const level = (x, y) => poly('fig-ink-fill', [[x - 7, y - 10], [x + 7, y - 10], [x, y]]);

export function figCanalBend({ b, y, R: rad }) {
  const k = Math.min(170 / (rad + b / 2), 24); const [cx, cy] = [40, 206]; const arc = (r) => many(30, (t) => [cx + r * k * Math.sin((t * Math.PI) / 2), cy - r * k * Math.cos((t * Math.PI) / 2)]); const [i, o] = [rad - b / 2, rad + b / 2];
  return svgFigure({ height: 256, label: `Bend of a rectangular canal ${m(b)} m wide, with a radius of ${m(rad)} m to the center line, and its cross-section with a mean depth of ${m(y)} m.`,
    body: poly('fig-water', [...arc(o), ...arc(i).reverse()]) + curve('fig-ink', arc(o)) + curve('fig-ink', arc(i)) + curve('fig-guide', arc(rad)) + line('fig-dim', cx, cy, n(cx + rad * k * 0.7071), n(cy - rad * k * 0.7071)) + circle('fig-ink-fill', cx, cy, 3) + dimText(n(cx + rad * k), 232, `R = ${m(rad)} m to the center line`, 'middle')
      + poly('fig-water', [[330, 128], [470, 112], [470, 180], [330, 180]]) + line('fig-ink', 330, 70, 330, 180) + line('fig-ink', 470, 70, 470, 180) + line('fig-ink', 330, 180, 470, 180) + line('fig-ink', 330, 128, 470, 112) + dimText(322, 100, 'inside', 'end') + dimText(478, 100, 'outside') + dimensionLine({ y: 200, xs: [330, 470], above: [''], below: '' }) + dimText(400, 228, `${m(b)} m`, 'middle') + dimText(400, 154, `mean ${m(y)} m`, 'middle') });
}

export function figJetPlate({ d, V, L, y }) {
  const k = 160 / L; const [x, t] = [300, 34]; const q = (24 * Math.PI) / 180; const jy = t + y * k; const px = x + y * k * Math.tan(q);
  return svgFigure({ height: 232, label: `Plate ${m(L)} m long that hangs from a hinge and is pushed aside by a level jet ${d} mm in diameter at ${V} m/s. The jet is ${m(y)} m below the hinge.`,
    body: ground(x - 30, x + 30, t - 10) + rect('fig-water', 130, n(jy - 5), n(px - 130), 10) + rect('fig-member', 70, n(jy - 12), 60, 24) + line('fig-guide', x, t, x, t + 176) + line('fig-ink', x, t, n(x + L * k * Math.sin(q)), n(t + L * k * Math.cos(q))) + line('fig-ink', x + 5, t, n(x + 5 + L * k * Math.sin(q)), n(t + L * k * Math.cos(q))) + circle('fig-ink-fill', x + 2, t, 6) + dimText(70, n(jy + 34), `jet ${d} mm, ${V} m/s`) + verticalDimension({ x: 262, ys: [t, R(jy)], labels: [`${m(y)} m`], side: 'left' }) + dimText(n(x + 18), n(t + 172), 'θ') + dimText(n(x + 18 + L * k * Math.sin(q)), n(t + L * k * 0.7), `plate ${m(L)} m long`) });
}

export function figBubbleWindow({ D, h }) {
  const k = 170 / (h + D); const [x, t] = [300, 26]; const c = t + h * k; const r = (D / 2) * k;
  return svgFigure({ height: 246, label: `Half-sphere window ${m(D)} m in diameter that bulges into the water of an aquarium. Its center is ${m(h)} m below the surface.`,
    body: rect('fig-water', 60, t, x - 60, 200) + rect('fig-wall', x, t - 14, 14, n(c - r - t + 14)) + rect('fig-wall', x, n(c + r), 14, n(t + 200 - c - r)) + poly('fig-soil', many(30, (s) => [x - r * Math.sin(Math.PI * s), c - r * Math.cos(Math.PI * s)])) + curve('fig-ink', many(30, (s) => [x - r * Math.sin(Math.PI * s), c - r * Math.cos(Math.PI * s)])) + line('fig-ink', 60, t, x, t) + level(100, t) + ground(50, 420, 226) + verticalDimension({ x: 350, ys: [t, R(c)], labels: [`${m(h)} m`] }) + line('fig-guide', x, n(c), 346, n(c)) + dimText(340, n(c + r + 16), `diameter ${m(D)} m`) + dimText(110, 206, 'sea water') });
}

export function figTiltedLoad({ B, D, al }) {
  const k = 150 / Math.max(B, 1.6); const [cx, g] = [260, 100]; const w = B * k; const dep = Math.min(D * k, 96); const q = (al * Math.PI) / 180; const ax = (yy) => cx - (g + dep - yy) * Math.tan(q); const [st, sb] = [g - 20, g + dep - 22];
  return svgFigure({ height: R(g + dep + 74), label: `Strip footing ${m(B)} m wide and ${m(D)} m deep in sand. Its load leans ${al} degrees from the vertical.`,
    body: rect('fig-soil', 60, g, 400, n(dep + 24)) + ground(60, 460, g) + rect('fig-member', n(cx - w / 2), n(g + dep - 22), n(w), 22) + poly('fig-member', [[ax(st) - 14, st], [ax(st) + 14, st], [ax(sb) + 14, sb], [ax(sb) - 14, sb]]) + line('fig-guide', n(ax(st - 2)), 6, n(ax(st - 2)), st) + loadArrow(R(ax(6)), 6, R(ax(st - 2)), st - 2) + dimText(n(ax(st) + 12), 40, `${al}° from the vertical`) + verticalDimension({ x: 440, ys: [g, R(g + dep)], labels: [`${m(D)} m`], side: 'left' }) + dimensionLine({ y: R(g + dep + 40), xs: [R(cx - w / 2), R(cx + w / 2)], above: [''], below: '' }) + dimText(cx, n(g + dep + 64), `${m(B)} m`, 'middle') });
}

export function figNarrowFill({ B, z }) {
  const [x, t, w, H] = [200, 30, 60, 170];
  return svgFigure({ height: 262, label: `Sand fill ${m(B)} m wide between a concrete wall and a face of rock. The point asked for is ${m(z)} m below the top.`,
    body: rect('fig-wall', x - 30, t, 30, H) + rect('fig-soil', x, t, w, H) + rect('fig-member', x + w, t, 130, H) + dimText(x + w / 2, t + 60, 'sand', 'middle') + dimText(x + w + 65, t + 90, 'rock', 'middle') + dimText(x - 15, t - 10, 'wall', 'middle') + ground(x - 60, x + w + 130, t + H) + verticalDimension({ x: 140, ys: [t, t + 140], labels: [`${m(z)} m`], side: 'left' }) + loadArrow(x + 34, t + 140, x + 3, t + 140) + dimensionLine({ y: 222, xs: [x, x + w], above: [''], below: '' }) + dimText(x + w / 2, 250, `${m(B)} m`, 'middle') });
}

export function figClayLiner({ t, h, k }) {
  const s = 110 / Math.max(t, 0.6); const [a, b] = [80, 80 + t * s]; const w = Math.min(46, h * s);
  return svgFigure({ height: R(b + 60), label: `Compacted clay liner ${m(t)} m thick under a landfill, with ${m(h)} m of polluted water on it and gravel below it.`,
    body: rect('fig-water', 70, n(a - w), 300, n(w)) + line('fig-ink', 70, n(a - w), 370, n(a - w)) + level(110, a - w) + rect('fig-member', 70, a, 300, n(t * s)) + rect('fig-soil', 70, n(b), 300, 26) + inkText(220, n((a + b) / 2 + 5), `clay, k = ${k} × 10⁻⁹ m/s`, 'middle') + dimText(220, n(b + 18), 'gravel, open to the air', 'middle') + verticalDimension({ x: 396, ys: [R(a - w), a, R(b)], labels: [`${m(h)} m`, `${m(t)} m`] }) });
}

export function figPressureTank({ V, p0, p1, p2 }) {
  return svgFigure({ height: 236, label: `Closed steel tank of ${V} L with an air bag. The bag is filled to ${p0} kPa. The pump starts at ${p1} kPa and stops at ${p2} kPa.`,
    body: rect('fig-member', 190, 30, 120, 160, 24) + rect('fig-water', 192, 118, 116, 58) + line('fig-ink', 192, 118, 308, 118) + inkText(250, 80, 'air', 'middle') + inkText(250, 152, 'water', 'middle') + line('fig-ink', 60, 206, 460, 206) + line('fig-ink', 250, 190, 250, 206) + circle('fig-member', 100, 206, 14) + dimText(100, 180, 'pump', 'middle') + dimText(464, 194, 'to the taps', 'end') + dimText(326, 60, `tank ${V} L`) + dimText(326, 86, `bag at first ${p0} kPa`) + dimText(326, 112, `pump on ${p1}, off ${p2} kPa`) });
}

export function figMountainPump({ H, T }) {
  return svgFigure({ height: 236, label: `Pump at ${H} m above the sea, where the air has ${T} degrees C.`,
    body: poly('fig-soil', [[40, 200], [150, 190], [250, 96], [460, 96], [460, 200]]) + line('fig-ink', 40, 200, 460, 200) + line('fig-ink', 250, 96, 460, 96) + rect('fig-water', 350, 142, 70, 40) + line('fig-ink', 350, 96, 350, 182) + line('fig-ink', 420, 96, 420, 182) + line('fig-ink', 350, 182, 420, 182) + line('fig-ink', 384, 74, 384, 170) + circle('fig-member', 384, 66, 16) + dimText(410, 62, 'pump') + dimText(66, 222, 'sea level') + verticalDimension({ x: 230, ys: [96, 200], labels: [`${H} m`], side: 'left' }) + dimText(264, 78, `air ${T}°C`) });
}
