// Exam figures: flood barrier, shaft spillway, triaxial sample with closed drains, pile with a rock socket, footing above two clays, dam with a clay core, bank below a lake, pipe spun in a form. Givens only.
import { svgFigure, dimText, inkText, line, rect, verticalDimension, dimensionLine, ground, loadArrow, metres as m } from './parts.js';

const n = (x) => Number(x.toFixed(1));
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const poly = (cls, list) => `<polygon class="${cls}" points="${list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
const span = (y, x1, x2, text) => dimensionLine({ y, xs: [n(x1), n(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), y + 24, text, 'middle');

export function figFloodPanel({ H, B, G }) {
  const k = 100; const y = 206; const x = 440; const x1 = x - 5 - B * k; const top = y - H * k;
  return svgFigure({ height: 262, label: `L-shaped flood barrier with ${m(H)} m of water on its wet side. Its base is ${m(B)} m long and lies under the water. The barrier weighs ${G} kN per meter.`,
    body: rect('fig-water', 30, n(top), x - 30, n(H * k)) + ground(20, 560, y) + rect('fig-member', n(x1), y - 8, n(B * k), 8) + rect('fig-member', x - 5, n(top - 18), 10, n(y - top + 18)) + verticalDimension({ x: x + 24, ys: [n(top), y], labels: [`${m(H)} m`] }) + span(y + 24, x1, x - 5, `${m(B)} m`) + dimText(x + 24, 28, `${G} kN for each meter`, 'middle') + dimText(x + 24, y + 34, 'dry street') });
}

export function figShaftSpill({ D, h, d, z }) {
  const x = 290; const y = 84; const R = 100; const q = Math.max(16, (d / D) * 100); const yt = 226; const w = 34; const lip = (s) => `<path class="fig-line-ink" fill="none" d="M ${x + s * R} ${y} C ${x + s * (q + 8)} ${y} ${x + s * q} ${y + 40} ${x + s * q} ${yt} L ${x + s * q} 280"/>`;
  return svgFigure({ height: 316, label: `Section of a round shaft spillway. The rim has a diameter of ${m(D)} m, the water stands ${m(h)} m above it, and the throat of ${m(d)} m lies ${m(z)} m lower.`,
    body: rect('fig-water', 30, y - w, 520, w) + rect('fig-water', 30, y, x - R - 30, 60) + rect('fig-water', x + R, y, 550 - x - R, 60) + lip(-1) + lip(1) + line('fig-line-shear', 30, y - w, 550, y - w) + dimensionLine({ y: 26, xs: [x - R, x + R], above: [''], below: '' }) + dimText(x, 18, `rim ${m(D)} m`, 'middle')
      + verticalDimension({ x: 440, ys: [y - w, y], labels: [`${m(h)} m`] }) + verticalDimension({ x: 440, ys: [y, yt], labels: [`${m(z)} m`] }) + line('fig-guide', n(x + q), yt, 446, yt) + dimText(n(x - q - 12), yt + 6, `throat ${m(d)} m`, 'end') + loadArrow(x, 236, x, 300) + dimText(x + 40 + q, 296, 'to the tunnel') });
}

export function figSkempton({ s, u, t }) {
  const [x, y] = [230, 60]; const W = 80; const H = 150;
  return svgFigure({ height: 290, label: `Clay sample in a triaxial cell with closed drains. The cell pressure of ${t} kPa is raised by ${s} kPa, and the pore pressure rises by ${u} kPa.`,
    body: rect('fig-water', x - 80, 34, W + 160, 204) + rect('fig-wall', x - 92, 34, 12, 204) + rect('fig-wall', x + W + 80, 34, 12, 204) + rect('fig-wall', x - 92, 22, W + 184, 12) + rect('fig-wall', x - 92, 238, W + 184, 14) + rect('fig-soil', x, y, W, H) + rect('fig-member', x, y - 10, W, 10) + rect('fig-member', x, y + H, W, 28) + line('fig-ink', x, y, x, y + H) + line('fig-ink', x + W, y, x + W, y + H) + rect('fig-member', x + W / 2 - 6, 2, 12, 48)
      + [0.3, 0.7].map((q) => loadArrow(x - 60, y + H * q, x - 4, y + H * q) + loadArrow(x + W + 60, y + H * q, x + W + 4, y + H * q)).join('') + dimText(x + W + 106, 90, `cell ${t} kPa,`) + dimText(x + W + 106, 114, `then ${s} kPa more`) + dimText(x + W + 106, 190, 'pore pressure') + dimText(x + W + 106, 214, `rises by ${u} kPa`) + line('fig-guide', x + W / 2, y + H - 30, x + W + 100, 200) + dimText(x + W / 2, 278, 'drains closed', 'middle') });
}

export function figRockSocket({ P, D, l }) {
  const x = 260; const k = 24; const w = Math.max(20, D * 26); const top = 60; const rock = 150; const y = rock + l * k;
  return svgFigure({ height: n(Math.max(270, y + 44)), label: `Drilled concrete pile ${m(D)} m in diameter through soft soil with a socket of ${m(l)} m in rock, loaded with ${P} kN.`,
    body: rect('fig-soil', 70, top + 10, 380, rock - top - 10) + rect('fig-wall', 70, rock, 380, n(y + 34 - rock)) + ground(70, 450, top + 10) + rect('fig-member', n(x - w / 2), top, n(w), n(y - top)) + loadArrow(x, 8, x, top - 2) + inkText(x + 14, 30, `${P.toLocaleString('en-US')} kN`) + verticalDimension({ x: 470, ys: [rock, n(y)], labels: [`${m(l)} m`] }) + line('fig-guide', n(x + w / 2), n(y), 464, n(y)) + dimText(84, 110, 'soft soil') + inkText(84, rock + 26, 'rock') + dimText(n(x + w / 2 + 10), 110, `${m(D)} m in diameter`) });
}

export function figTwoClays({ P, B, t, a, b }) {
  const x = 240; const k = 22; const y0 = 80; const y1 = y0 + Math.max(24, t * k); const y2 = y1 + Math.max(34, a * k); const y3 = y2 + Math.max(50, b * k); const w = (B * k) / 2;
  return svgFigure({ height: n(y3 + 26), label: `Square footing of ${m(B)} m with ${P} kN at the ground, above ${m(t)} m of sand, ${m(a)} m of clay and ${m(b)} m of firmer clay on rock.`,
    body: rect('fig-member', 60, y0, 360, n(y1 - y0)) + rect('fig-soil', 60, n(y1), 360, n(y2 - y1)) + rect('fig-soil', 60, n(y2), 360, n(y3 - y2)) + rect('fig-wall', 60, n(y3), 360, 16) + [y0, y1, y2, y3].map((y) => line('fig-ink', 60, n(y), 420, n(y))).join('') + rect('fig-wall', n(x - w), y0 - 12, n(2 * w), 12) + loadArrow(x, 20, x, y0 - 14) + inkText(x + 14, 38, `${P.toLocaleString('en-US')} kN`) + dimText(n(x - w - 10), y0 - 10, `${m(B)} m square`, 'end')
      + verticalDimension({ x: 440, ys: [y0, n(y1), n(y2), n(y3)], labels: [`${m(t)} m`, `${m(a)} m`, `${m(b)} m`] }) + dimText(74, n((y0 + y1) / 2 + 6), 'sand') + dimText(74, n((y1 + y2) / 2 + 6), 'clay') + dimText(74, n((y2 + y3) / 2 + 6), 'firmer clay') + dimText(434, n(y3 + 20), 'rock') });
}

export function figClayCore({ H, h, w }) {
  const k = 150 / H; const y = 206; const c = w * 9; const x = 290; const [x1, x2] = [x - c / 2, x + c / 2]; const top = y - 150; const crest = top - 14;
  return svgFigure({ height: 256, label: `Rock-fill dam with an upright clay core ${m(w)} m thick on rock. The water stands ${m(H)} m high on one side and ${m(h)} m on the other.`,
    body: poly('fig-water', [[30, top], [x1 - 40, top], [x1 - 240 + 20, y], [30, y]]) + poly('fig-water', [[x2 + 20 + 200, y], [560, y], [560, y - h * k], [x2 + 220 - h * k * 1.2, y - h * k]]) + poly('fig-member', [[x1 - 220, y], [x1 - 18, crest], [x2 + 18, crest], [x2 + 220, y]]) + rect('fig-soil', n(x1), crest, n(c), n(y - crest)) + line('fig-ink', n(x1), crest, n(x1), y) + line('fig-ink', n(x2), crest, n(x2), y) + rect('fig-wall', 30, y, 530, 12) + verticalDimension({ x: 50, ys: [top, y], labels: [`${m(H)} m`] }) + verticalDimension({ x: 568, ys: [n(y - h * k), y], labels: [''] }) + dimText(568, n(y - h * k - 10), `${m(h)} m`, 'middle') + span(y + 22, x1, x2, `core ${m(w)} m`) + line('fig-guide', n(x1 - 150), top, n(x1), top) + line('fig-guide', n(x2), n(y - h * k), 520, n(y - h * k)) + dimText(n(x2 + 26), 150, 'rock fill') + dimText(n(x1 - 26), 150, 'rock fill', 'end') });
}

export function figDrawdown({ z, b }) {
  const t = Math.tan((b * Math.PI) / 180); const [x1, x2] = [70, 450]; const y = (x) => 218 - (x - x1) * t * 0.9; const d = 16 * z; const s = Math.min(0, y(x2) - 50); const Y = (q) => n(q - s);
  return svgFigure({ height: Y(236 + d + 34), label: `Long bank at ${b} degrees with a layer of soil ${m(z)} m thick, measured vertically, on rock. The bank lies below the water of a lake.`,
    body: rect('fig-water', 40, Y(y(x2) - 40), 410, Y(218) - Y(y(x2) - 40)) + poly('fig-member', [[x1, Y(y(x1))], [x2, Y(y(x2))], [x2, Y(y(x2) + d)], [x1, Y(y(x1) + d)]]) + poly('fig-wall', [[x1, Y(y(x1) + d)], [x2, Y(y(x2) + d)], [x2, Y(218 + d + 34)], [x1, Y(218 + d + 34)]]) + line('fig-line-shear', 40, Y(y(x2) - 40), 450, Y(y(x2) - 40)) + verticalDimension({ x: 476, ys: [Y(y(x2)), Y(y(x2) + d)], labels: [`${m(z)} m of soil`] }) + dimText(110, Y(y(x2) - 14), 'lake before the drop') + inkText(380, Y(218 + d + 20), 'rock') + line('fig-guide', x1, Y(y(x1) + d), x1 + 120, Y(y(x1) + d)) + dimText(x1 + 126, Y(y(x1) + d + 5), `${b}°`) });
}

export function figSpunPipe({ D, t, n: speed, s }) {
  const [x, y] = [200, 128]; const R = 100; const c = (2 * t * R) / D; const a = [-0.9, 0.35].map((q) => [x + (R + 16) * Math.cos(q), y + (R + 16) * Math.sin(q)]);
  return svgFigure({ height: 256, label: `Section of a round steel form ${D} mm in inside diameter and ${s} mm thick that turns at ${speed} rpm with a layer of concrete ${t} mm thick on its inside.`,
    body: circle('fig-wall', x, y, R + 5) + circle('fig-soil', x, y, R) + circle('fig-member', x, y, R - c) + circle('fig-ink-fill', x, y, 3) + `<path class="fig-ink-line" fill="none" d="M ${n(a[1][0])} ${n(a[1][1])} A ${R + 16} ${R + 16} 0 0 0 ${n(a[0][0])} ${n(a[0][1])}"/>` + poly('fig-ink-fill', [[a[0][0] - 9, a[0][1] - 9], [a[0][0] + 7, a[0][1] - 1], [a[0][0] - 2, a[0][1] + 7]]) + dimText(336, 70, `${speed} rpm`) + dimText(336, 108, `form ${D} mm inside,`) + dimText(336, 132, `steel ${s} mm`) + dimText(336, 170, `concrete ${t} mm`) + line('fig-guide', n(x + R - c / 2), y + 20, 330, 164) });
}
