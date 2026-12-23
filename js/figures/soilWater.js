// Exam figures of soil and water: sand in the field, point load, submerged block, consolidation
// test and layer, falling-head test, cohesive backfill, tank on a truck, cut over artesian sand.
// Givens only: nothing that a question asks for is drawn to scale or labelled.
import { metres as m, sub, svgFigure, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const water = (x1, x2, y) => line('fig-shear', x1, y, x2, y) + line('fig-shear', (x1 + x2) / 2 - 9, y + 6, (x1 + x2) / 2 + 9, y + 6);

export function figSandDensity({ Gs, gd, w, emax, emin }) {
  const box = (x, title, lines) => rect('fig-soil-grain', x, 56, 170, 84) + rect('fig-ink-line', x, 56, 170, 84) + inkText(x + 85, 38, title, 'middle') + lines.map((t, i) => inkText(x + 85, 172 + i * 30, t, 'middle')).join('');
  return svgFigure({ height: 252, label: `Sand in three states. In the field the dry unit weight is ${gd} kN/m³ and the water content ${w} percent. The loosest void ratio is ${emax} and the densest ${emin}. Specific gravity ${Gs}.`,
    body: box(30, 'Loosest', [`e = ${emax}`]) + box(235, 'In the field', [`${sub('γ', 'd')}= ${gd} kN/m³`, `w = ${w}%`, `${sub('G', 's')}= ${Gs}`]) + box(440, 'Densest', [`e = ${emin}`]) });
}

export function figPointLoadStress({ Q, z, r, p }) {
  const x = 190; const y = 92; const ya = 232; const xb = 420; const yc = 300;
  const point = (px, py, name) => `<circle class="fig-ink-fill" cx="${px}" cy="${py}" r="6"/><text class="fig-letter" x="${px + 14}" y="${py - 8}">${name}</text>`;
  return svgFigure({ height: 340, label: `Vertical point load of ${Q} kN on the ground. Point A is ${m(z)} m below it, and point B is ${r} m to the side of A. Point C is below the load, where the stress increase is ${p} kPa.`,
    body: rect('fig-soil', 20, y, 600, 236) + ground(20, 620, y) + loadArrow(x, 24, x, y - 2, `${Q} kN`, x + 16, 42) + line('fig-guide', x, y, x, yc) + line('fig-guide', x, ya, xb, ya)
      + verticalDimension({ x: 110, ys: [y, ya], labels: [`${m(z)} m`], side: 'left' }) + line('fig-dim', x, ya + 22, xb, ya + 22) + line('fig-dim', x, ya + 16, x, ya + 28) + line('fig-dim', xb, ya + 16, xb, ya + 28) + dimText((x + xb) / 2, ya + 48, `${m(r)} m`, 'middle')
      + point(x, ya, 'A') + point(xb, ya, 'B') + point(x, yc, 'C') });
}

export function figSubmergedBlock({ Wa, Ww, s }) {
  const scene = (x, title, reading, liquid) => {
    const top = 128; const parts = [inkText(x, 28, title, 'middle'), line('fig-ink', x, 44, x, 150), rect('fig-member', x - 34, 66, 68, 32, 4), dimText(x, 88, reading, 'middle')];
    if (liquid) parts.unshift(rect('fig-water', x - 84, top, 168, 110), water(x - 84, x + 84, top), line('fig-ink', x - 84, 112, x - 84, top + 110), line('fig-ink', x + 84, 112, x + 84, top + 110), line('fig-ink', x - 84, top + 110, x + 84, top + 110));
    parts.push(rect('fig-wall', x - 38, 150, 76, 58)); return parts.join('');
  };
  return svgFigure({ height: 256, label: `A stone block on a sling with a load cell: ${Wa} kN in air, ${Ww} kN under fresh water, and an unknown reading under brine with a specific gravity of ${s}.`,
    body: scene(112, 'Air', `${Wa} kN`, false) + scene(320, 'Fresh water', `${Ww} kN`, true) + scene(528, `Brine, SG ${s}`, '?', true) });
}

export function figConsolidationRate({ hs, t50, H }) {
  return svgFigure({ height: 290, label: `Laboratory sample ${hs} mm thick between two porous stones, 50 percent consolidated in ${t50} minutes, and a clay layer ${m(H)} m thick in the field.`,
    body: inkText(140, 28, 'Test', 'middle') + rect('fig-soil', 60, 84, 160, 18) + rect('fig-soil-grain', 60, 102, 160, 62) + rect('fig-soil', 60, 164, 160, 18) + rect('fig-ink-line', 60, 84, 160, 98) + loadArrow(140, 44, 140, 82)
      + inkText(140, 140, 'clay', 'middle') + verticalDimension({ x: 236, ys: [102, 164], labels: [`${hs} mm`] }) + dimText(140, 212, 'porous stones', 'middle') + inkText(140, 244, `50% in ${t50} min`, 'middle')
      + inkText(480, 28, 'Field', 'middle') + rect('fig-soil', 360, 60, 190, 36) + rect('fig-soil-grain', 360, 96, 190, 130) + rect('fig-soil', 360, 226, 190, 36) + ground(360, 550, 60) + line('fig-ink', 360, 96, 550, 96) + line('fig-ink', 360, 226, 550, 226)
      + inkText(455, 167, 'clay', 'middle') + verticalDimension({ x: 564, ys: [96, 226], labels: [`${m(H)} m`] }) });
}

export function figFallingHead({ d, D, L, h1, h2, t }) {
  const x = 250; const tail = 262;
  return svgFigure({ height: 372, label: `Falling-head test. Standpipe ${d} mm and sample ${D} mm in diameter, sample ${L} mm long. The head falls from ${h1} mm to ${h2} mm in ${t} minutes.`,
    body: rect('fig-water', x - 9, 120, 18, 118) + line('fig-ink', x - 9, 24, x - 9, 226) + line('fig-ink', x + 9, 24, x + 9, 226) + line('fig-shear', x - 9, 48, x + 9, 48) + line('fig-shear', x - 9, 120, x + 9, 120)
      + rect('fig-water', x - 110, tail, 220, 76) + line('fig-ink', x - 110, 246, x - 110, 338) + line('fig-ink', x + 110, 246, x + 110, 338) + line('fig-ink', x - 110, 338, x + 110, 338)
      + rect('fig-water', x - 55, 226, 110, 16) + rect('fig-soil-grain', x - 55, 242, 110, 66) + rect('fig-ink-line', x - 55, 226, 110, 82) + inkText(x, 282, 'silt', 'middle') + water(x - 108, x - 58, tail) + water(x + 58, x + 108, tail)
      + verticalDimension({ x: 104, ys: [48, tail], labels: [`${h1} mm`], side: 'left' }) + line('fig-guide', 104, 48, x - 9, 48) + verticalDimension({ x: 390, ys: [120, tail], labels: [`${h2} mm`] }) + line('fig-guide', x + 9, 120, 390, 120)
      + inkText(470, 60, `pipe ${d} mm`) + inkText(470, 90, `time ${t} min`) + inkText(400, 296, `sample ${D} mm`) + inkText(400, 326, `length ${L} mm`) });
}

export function figCohesiveBackfill({ H, c, phi, gamma }) {
  const top = 50; const bot = 260;
  return svgFigure({ height: 288, label: `Vertical wall ${m(H)} m high with a level backfill of unit weight ${gamma} kN/m³, cohesion ${c} kPa and friction angle ${phi} degrees.`,
    body: rect('fig-soil', 226, top, 394, bot - top) + ground(226, 620, top) + rect('fig-wall', 200, top, 26, bot - top) + ground(60, 620, bot) + verticalDimension({ x: 176, ys: [top, bot], labels: [`${m(H)} m`], side: 'left' })
      + inkText(330, 124, `γ = ${gamma} kN/m³`) + inkText(330, 156, `c = ${c} kPa`) + inkText(330, 188, `φ = ${phi}°`) });
}

export function figTankAcceleration({ L, H, d, a }) {
  const x1 = 120; const x2 = 470; const top = 76; const bot = 236; const y = bot - (160 * d) / H;
  return svgFigure({ height: 316, label: `Open tank ${m(L)} m long with walls ${m(H)} m high, holding water ${m(d)} m deep at rest, on a truck that speeds up at ${a} m/s².`,
    body: rect('fig-water', x1, y, x2 - x1, bot - y) + water(x1, x2, y) + line('fig-ink', x1, top, x1, bot) + line('fig-ink', x2, top, x2, bot) + line('fig-ink', x1, bot, x2, bot) + rect('fig-member', x1 - 14, bot, x2 - x1 + 28, 12)
      + [170, 420].map((x) => `<circle class="fig-wall" cx="${x}" cy="${bot + 26}" r="14"/>`).join('') + ground(40, 600, bot + 40) + inkText((x1 + x2) / 2, y + 40, 'water at rest', 'middle')
      + verticalDimension({ x: 100, ys: [y, bot], labels: [`${m(d)} m`], side: 'left' }) + verticalDimension({ x: 494, ys: [top, bot], labels: [`${m(H)} m`] }) + line('fig-dim', x1, 48, x2, 48) + line('fig-dim', x1, 42, x1, 54) + line('fig-dim', x2, 42, x2, 54) + dimText((x1 + x2) / 2, 34, `${m(L)} m`, 'middle')
      + loadArrow(500, bot + 6, 580, bot + 6) + `<g class="fig-load"><text x="614" y="${top - 38}" text-anchor="end">a = ${a} m/s²</text></g>` });
}

export function figArtesianCut({ H, gsat, hw, D }) {
  const top = 70; const bot = 270; const k = 200 / H; const cut = top + D * k; const level = bot - hw * k;
  return svgFigure({ height: 336, label: `Clay ${m(H)} m thick over sand. A cut ${m(D)} m deep is planned. Water in a pipe driven to the sand rises ${m(hw)} m above the top of the sand.`,
    body: `<polygon class="fig-soil-grain" points="20,${top} 150,${top} 180,${cut} 350,${cut} 380,${top} 620,${top} 620,${bot} 20,${bot}"/>` + rect('fig-soil', 20, bot, 600, 48) + `<polyline class="fig-ink-line" points="20,${top} 150,${top} 180,${cut} 350,${cut} 380,${top} 620,${top}"/>` + line('fig-ink', 20, bot, 620, bot)
      + rect('fig-water', 470, level, 12, bot + 14 - level) + line('fig-ink', 470, 40, 470, bot + 14) + line('fig-ink', 482, 40, 482, bot + 14) + line('fig-shear', 470, level, 482, level)
      + verticalDimension({ x: 265, ys: [top, cut], labels: [`${m(D)} m`] }) + verticalDimension({ x: 96, ys: [top, bot], labels: [`${m(H)} m`], side: 'left' }) + verticalDimension({ x: 502, ys: [level, bot], labels: [`${m(hw)} m`] })
      + inkText(200, bot - 22, `clay, ${gsat} kN/m³`) + inkText(200, bot + 32, 'sand') });
}
