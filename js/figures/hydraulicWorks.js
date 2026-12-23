// Figures of dams, tanks, channels, orifices and pipes in parallel. Exam figures: givens only.
import { metres as m, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground } from './parts.js';

const surface = (x, y) => `<polygon class="fig-member" points="${x - 8},${y - 13} ${x + 8},${y - 13} ${x},${y - 2}"/>`;

export function figGravityDam({ H, a, B, d }) {
  const k = Math.min(230 / H, 260 / B); const top = 50; const bot = top + H * k; const x = 230; const wl = bot - d * k;
  const out = [
    rect('fig-water', 60, wl, x - 60, d * k), line('fig-ink', 60, wl, x, wl), surface(90, wl),
    `<polygon class="fig-wall" points="${x},${top} ${x + a * k},${top} ${x + B * k},${bot} ${x},${bot}"/>`,
    ground(40, x + B * k + 60, bot),
    verticalDimension({ x: 130, ys: [wl, bot], labels: [`${m(d)} m`] }),
    verticalDimension({ x: x + B * k + 24, ys: [top, bot], labels: [`${m(H)} m`] }),
    line('fig-dim', x, top - 12, x + a * k, top - 12), line('fig-dim', x - 5, top - 7, x + 5, top - 17), line('fig-dim', x + a * k - 5, top - 7, x + a * k + 5, top - 17),
    dimText(x + a * k + 14, top - 7, `${m(a)} m`),
    dimensionLine({ y: bot + 28, xs: [x, x + B * k], above: [], below: `${m(B)} m` }),
    dimText(x - 8, bot + 34, 'heel', 'end'), dimText(x + B * k + 14, bot + 34, 'toe'),
  ];
  return svgFigure({ height: bot + 66, label: `Section of a concrete gravity dam ${m(H)} m high with a vertical upstream face, ${m(a)} m wide at the crest and ${m(B)} m wide at the base, holding ${m(d)} m of water.`, body: out.join('') });
}

export function figLayeredTank({ pa, s, h1, h2 }) {
  const k = 200 / (h1 + h2); const x = 210; const w = 210; const top = 34; const oil = top + 56; const mid = oil + h1 * k; const bot = mid + h2 * k;
  const out = [
    rect('fig-soil', x, oil, w, h1 * k), rect('fig-water', x, mid, w, h2 * k),
    line('fig-ink', x, oil, x + w, oil), line('fig-ink', x, mid, x + w, mid),
    rect('fig-hole-open', x, top, w, bot - top),
    inkText(x + w / 2, top + 34, `air, ${pa} kPa gauge`, 'middle'), inkText(x + w / 2, (oil + mid) / 2 + 6, `oil, SG = ${s}`, 'middle'), inkText(x + w / 2, (mid + bot) / 2 + 6, 'water', 'middle'),
    verticalDimension({ x: x + w + 24, ys: [oil, mid, bot], labels: [`${m(h1)} m`, `${m(h2)} m`] }),
  ];
  return svgFigure({ height: bot + 24, label: `Closed tank with air at ${pa} kilopascals gauge above ${m(h1)} m of oil of specific gravity ${s} above ${m(h2)} m of water.`, body: out.join('') });
}

export function figQuarterPlate({ r, b, d }) {
  const k = 230 / (d + r); const x = 200; const top = 40; const p = top + d * k; const bot = top + (d + r) * k; const R = r * k; const xr = 520;
  const out = [
    `<path class="fig-water" d="M${x},${top} V${p} A${R},${R} 0 0 0 ${x + R},${bot} H${xr} V${top} Z"/>`, line('fig-ink', x, top, xr, top), surface(xr - 40, top),
    `<path class="fig-hole-open" d="M${x},${top - 18} V${p} A${R},${R} 0 0 0 ${x + R},${bot} H${xr}"/>`,
    `<circle class="fig-ink-fill" cx="${x}" cy="${p}" r="4"/>`, `<circle class="fig-ink-fill" cx="${x + R}" cy="${bot}" r="4"/>`,
    inkText(x + 12, p + 6, 'A'), inkText(x + R + 4, bot - 12, 'B'),
    verticalDimension({ x: x - 26, ys: [top, p, bot], labels: [`${m(d)} m`, `r = ${m(r)} m`], side: 'left' }),
    dimText(xr, bot + 28, `plate ${m(b)} m long, into the page`, 'end'),
  ];
  return svgFigure({ height: bot + 44, label: `Section of a tank whose vertical wall meets the floor through a quarter-circle plate AB of radius ${m(r)} m. The top edge A is ${m(d)} m below the water surface. The plate is ${m(b)} m long.`, body: out.join('') });
}

export function figRectChannel({ b, y, S, n }) {
  const k = Math.min(300 / b, 130 / y); const w = b * k; const x = 320 - w / 2; const top = 50; const wl = top + 26; const bot = wl + y * k;
  const out = [
    rect('fig-water', x, wl, w, y * k), line('fig-ink', x, wl, x + w, wl), surface(x + w / 2, wl),
    `<path class="fig-wall" d="M${x - 16},${top} H${x} V${bot} H${x + w} V${top} H${x + w + 16} V${bot + 16} H${x - 16} Z"/>`,
    verticalDimension({ x: x + w + 38, ys: [wl, bot], labels: [`${m(y)} m`] }),
    dimensionLine({ y: bot + 40, xs: [x, x + w], above: [], below: `${m(b)} m` }),
    dimText(320, bot + 92, `slope ${S} m in 1000 m, n = ${n}`, 'middle'),
  ];
  return svgFigure({ height: bot + 106, label: `Rectangular concrete channel ${m(b)} m wide with water ${m(y)} m deep, bed slope ${S} m in 1000 m, Manning n ${n}.`, body: out.join('') });
}

export function figTankOrifice({ D, d, h, y }) {
  const k = 250 / (h + y); const x = 120; const w = 150; const top = 40; const o = top + h * k; const bot = o + y * k;
  const out = [
    rect('fig-water', x, top, w, bot - top), line('fig-ink', x, top, x + w, top), surface(x + 40, top),
    `<path class="fig-hole-open" d="M${x},${top - 16} V${bot} H${x + w} V${top - 16}"/>`,
    line('fig-ink', x + w, o, x + w + 58, o), `<polygon class="fig-ink-fill" points="${x + w + 70},${o} ${x + w + 57},${o - 6} ${x + w + 57},${o + 6}"/>`,
    inkText(x + w + 80, o + 6, `${d} mm orifice`), ground(60, 600, bot),
    verticalDimension({ x: 515, ys: [top, o, bot], labels: [`${m(h)} m`, `${m(y)} m`] }), line('fig-guide', x + w, top, 515, top),
    dimText(x + w / 2, bot + 34, `tank ${m(D)} m in diameter`, 'middle'),
  ];
  return svgFigure({ height: bot + 48, label: `Open tank ${m(D)} m in diameter with a ${d} mm orifice in its side, ${m(h)} m below the water surface and ${m(y)} m above the ground.`, body: out.join('') });
}

export function figParallelPipes({ Q, L1, D1, L2, D2 }) {
  const y = 130; const a = 170; const b = 470;
  const loop = (dy) => `<path class="fig-hole-open" d="M${a},${y} V${y + dy} H${b} V${y}"/>`;
  const tip = (x) => `<polygon class="fig-ink-fill" points="${x},${y} ${x - 13},${y - 6} ${x - 13},${y + 6}"/>`;
  const out = [
    loop(-62), loop(62), line('fig-ink', 60, y, a, y), line('fig-ink', b, y, 580, y), tip(130), tip(552),
    `<circle class="fig-ink-fill" cx="${a}" cy="${y}" r="5"/>`, `<circle class="fig-ink-fill" cx="${b}" cy="${y}" r="5"/>`,
    inkText(a - 12, y + 28, 'A', 'end'), inkText(b + 12, y + 28, 'B'), inkText(60, y - 18, `${Q} L/s`),
    inkText(320, y - 76, 'Pipe 1', 'middle'), dimText(320, y - 34, `${L1} m long, ${D1} mm`, 'middle'),
    inkText(320, y + 90, 'Pipe 2', 'middle'), dimText(320, y + 48, `${L2} m long, ${D2} mm`, 'middle'),
  ];
  return svgFigure({ height: y + 108, label: `A water main carrying ${Q} litres per second splits at A into pipe 1, ${L1} m long and ${D1} mm in diameter, and pipe 2, ${L2} m long and ${D2} mm in diameter, which rejoin at B.`, body: out.join('') });
}
