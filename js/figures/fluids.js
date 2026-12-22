// Fluid figures: plate on an oil film, jet on a plate, population counts.
// Exam figures: givens only.
import { metres as m, svgFigure, dimText, inkText, line, rect, loadArrow } from './parts.js';

export function figPlateOnFilm({ b, W, theta, t, mu }) {
  const a = (theta * Math.PI) / 180; const x0 = 90; const L = 400; const run = L * Math.cos(a); const rise = L * Math.sin(a);
  const top = 40; const y0 = top + rise + 40;
  // Points on the plane: s along the slope from its foot, n square to it.
  const at = (s, n) => [x0 + s * Math.cos(a) - n * Math.sin(a), y0 - s * Math.sin(a) - n * Math.cos(a)].map((q) => q.toFixed(1)).join(',');
  const [px, py] = at(235, 36).split(',').map(Number);
  const [wx, wy] = at(235, 22).split(',').map(Number);
  const out = [
    `<polygon class="fig-soil" points="${x0},${y0} ${x0 + run},${y0} ${x0 + run},${y0 - rise}"/>`,
    line('fig-ink', x0, y0, x0 + run, y0), line('fig-ink', x0, y0, x0 + run, y0 - rise),
    `<polygon class="fig-water" points="${at(170, 0)} ${at(300, 0)} ${at(300, 10)} ${at(170, 10)}"/>`,
    `<polygon class="fig-member" points="${at(170, 10)} ${at(300, 10)} ${at(300, 34)} ${at(170, 34)}"/>`,
    `<path class="fig-arc" d="M${x0 + 74},${y0} A74,74 0 0 0 ${at(74, 0)}"/>`, dimText(x0 + 86, y0 - 9, `${theta}°`),
    loadArrow(wx, wy, wx, wy + 74, `W = ${W} N`, wx + 12, wy + 72),
    dimText(px - 40, py - 34, `plate ${m(b)} m × ${m(b)} m`, 'end'),
    inkText(x0, y0 + 32, `oil film ${t} mm thick, μ = ${mu} Pa·s`), dimText(x0, y0 + 58, 'Film drawn thicker than scale'),
  ];
  return svgFigure({ height: y0 + 70, label: `Square plate ${m(b)} m on a side, weighing ${W} N, sliding down a ${theta} degree incline on an oil film ${t} mm thick with a viscosity of ${mu} pascal-seconds.`, body: out.join('') });
}

export function figJetOnPlate({ d, V, u }) {
  const y = 130; const px = 390;
  const out = [
    `<polygon class="fig-wall" points="50,${y - 40} 120,${y - 40} 190,${y - 14} 190,${y + 14} 120,${y + 40} 50,${y + 40}"/>`, inkText(105, y - 52, 'nozzle', 'middle'),
    `<path class="fig-water" d="M190,${y - 12} H350 Q374,${y - 16} 376,${y - 84} H${px} V${y + 84} H376 Q374,${y + 16} 350,${y + 12} H190 Z"/>`,
    rect('fig-member', px, y - 96, 16, 192),
    line('fig-ink', 225, y, 290, y), `<polygon class="fig-ink-fill" points="304,${y} 290,${y - 6} 290,${y + 6}"/>`,
    inkText(270, y - 26, `V = ${V} m/s`, 'middle'), dimText(270, y + 40, `jet ${d} mm`, 'middle'),
    line('fig-ink', px + 34, y, px + 84, y), `<polygon class="fig-ink-fill" points="${px + 98},${y} ${px + 84},${y - 6} ${px + 84},${y + 6}"/>`,
    inkText(px + 34, y - 18, `u = ${u} m/s`), dimText(px + 34, y + 30, 'when released'), inkText(px + 26, y - 82, 'plate'),
  ];
  return svgFigure({ height: y + 112, label: `Horizontal water jet ${d} mm in diameter at ${V} m/s striking a flat plate at right angles. When released the plate moves away from the nozzle at ${u} m/s.`, body: out.join('') });
}

const thousands = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ' ');

// Two counts and the design year on a time axis. No curve and no height for
// the design year: the forecast is the question.
export function figPopulation({ P1, P2, n }) {
  const x0 = 90; const axis = 190; const k = 13.5; const h = (P) => (110 * P) / P2;
  const xa = x0 + 20; const xb = xa + 10 * k; const xc = xb + n * k;
  const bar = (x, P) => rect('fig-member', x - 15, axis - h(P), 30, h(P)) + inkText(x, axis - h(P) - 12, thousands(P), 'middle');
  const out = [
    bar(xa, P1), bar(xb, P2), `<rect class="fig-hole-open" stroke-dasharray="5 5" x="${xc - 15}" y="${axis - 140}" width="30" height="140"/>`, inkText(xc, axis - 62, '?', 'middle'),
    line('fig-ink', x0 - 20, axis, xc + 40, axis),
    dimText(xa, axis + 26, '1st census', 'middle'), dimText(xb, axis + 26, '2nd census', 'middle'), dimText(xc, axis + 26, 'design year', 'middle'),
    line('fig-dim', xa, axis + 48, xc, axis + 48),
    ...[xa, xb, xc].map((x) => line('fig-dim', x - 5, axis + 53, x + 5, axis + 43)),
    dimText((xa + xb) / 2, axis + 74, '10 years', 'middle'), dimText((xb + xc) / 2, axis + 74, `${n} years`, 'middle'),
  ];
  out.push(dimText(x0 - 20, axis + 104, 'Not to scale'));
  return svgFigure({ height: axis + 118, label: `Population counts on a time axis: ${P1} people at the first census, ${P2} ten years later, and the unknown design population ${n} years after the second census.`, body: out.join('') });
}
