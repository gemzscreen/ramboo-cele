// Soil phase block, triaxial specimen, and borrow-to-fill sketch. Exam
// figures: givens only.
import { sub, svgFigure, verticalDimension, dimText, inkText, line, rect, loadArrow } from './parts.js';

export function figSoilPhase({ Gs, e, w }) {
  const x = 200; const wd = 170; const top = 24; const solids = 120; const voids = solids * e;
  const water = voids * 0.6;               // drawn only; saturation is part of the question
  const bot = top + voids + solids;
  const out = [
    rect('fig-member', x, top, wd, voids - water), rect('fig-water', x, top + voids - water, wd, water), rect('fig-wall', x, top + voids, wd, solids),
    line('fig-ink', x, top + voids - water, x + wd, top + voids - water), `<rect class="fig-hole-open" x="${x}" y="${top}" width="${wd}" height="${bot - top}"/>`,
    inkText(x + wd / 2, top + (voids - water) / 2 + 6, 'air', 'middle'), inkText(x + wd / 2, top + voids - water / 2 + 6, 'water', 'middle'), inkText(x + wd / 2, bot - solids / 2 + 6, 'solids', 'middle'),
    verticalDimension({ x: x - 22, ys: [top, top + voids], labels: ['voids'], side: 'left' }),
    inkText(x + wd + 26, top + voids - water / 2 + 2, `w = ${w}%, e = ${e}`), inkText(x + wd + 26, bot - solids / 2 + 6, `${sub('G', 's')}= ${Gs}`),
    dimText(x, bot + 26, 'Not to scale'),
  ];
  return svgFigure({ height: bot + 38, label: `Phase diagram of a soil with air, water and solids. Void ratio ${e}, water content ${w} percent, specific gravity of solids ${Gs}.`, body: out.join('') });
}

export function figTriaxial({ sigma3, deviator }) {
  const cx = 290; const top = 104; const h = 150; const w = 76; const bot = top + h;
  const out = [rect('fig-wall', cx - w / 2 - 6, top - 12, w + 12, 12), rect('fig-wall', cx - w / 2 - 6, bot, w + 12, 12), rect('fig-member', cx - w / 2, top, w, h)];
  for (const y of [top + 30, top + h / 2, top + h - 30]) out.push(loadArrow(cx - w / 2 - 66, y, cx - w / 2 - 2, y), loadArrow(cx + w / 2 + 66, y, cx + w / 2 + 2, y));
  out.push(loadArrow(cx, 24, cx, top - 13), loadArrow(cx, bot + 74, cx, bot + 13));
  out.push(inkText(cx + w / 2 + 76, top + h / 2 + 6, `cell ${sub('σ', '3')}= ${sigma3} kPa`));
  out.push(inkText(cx + 16, 40, `cell pressure + ${deviator} kPa`));
  out.push(inkText(cx, top + h / 2 + 6, 'sand', 'middle'));
  return svgFigure({ height: bot + 84, label: `Triaxial specimen of sand under a cell pressure of ${sigma3} kPa on all sides with an added vertical deviator stress of ${deviator} kPa at failure.`, body: out.join('') });
}

export function figBorrowFill({ V, gdFill, gdBorrow, wBorrow, wFill }) {
  const g = 96; const out = [];
  out.push(`<path class="fig-ink-line" d="M20,${g} H50 L84,${g + 74} H216 L250,${g} H280"/>`);
  out.push(`<polygon class="fig-soil" points="50,${g} 84,${g + 74} 216,${g + 74} 250,${g}"/>`, line('fig-guide', 50, g, 250, g));
  out.push(line('fig-ink', 290, g + 20, 340, g + 20), `<polygon class="fig-ink-fill" points="354,${g + 20} 340,${g + 13} 340,${g + 27}"/>`);
  out.push(line('fig-ink', 360, g + 74, 626, g + 74), `<polygon class="fig-wall" points="374,${g + 74} 430,${g} 560,${g} 616,${g + 74}"/>`);
  out.push(inkText(150, g - 20, 'Borrow pit', 'middle'), inkText(495, g - 20, `Compacted fill, ${V} m³`, 'middle'));
  const y = g + 106;
  out.push(inkText(150, y, `${sub('γ', 'd')}= ${gdBorrow} kN/m³`, 'middle'), inkText(150, y + 28, `w = ${wBorrow}%`, 'middle'));
  out.push(inkText(495, y, `${sub('γ', 'd')}= ${gdFill} kN/m³`, 'middle'), inkText(495, y + 28, `w = ${wFill}%`, 'middle'));
  return svgFigure({ height: y + 42, label: `Soil moved from a borrow pit, dry unit weight ${gdBorrow} kN/m³ and water content ${wBorrow} percent, to ${V} m³ of compacted fill at a dry unit weight of ${gdFill} kN/m³ and a water content of ${wFill} percent.`, body: out.join('') });
}
