// Live Figures added in v1.52.0: three reservoirs, T section, slip circle, area under a curve, ladder and stopping distance.
// The format of a definition is in figures.js.
import { threeLevels } from '../models/threeLevels.js';
import { teeStress } from '../models/teeStress.js';
import { slipCircle } from '../models/slipCircle.js';
import { areaUnder } from '../models/areaUnder.js';
import { climbLadder } from '../models/climbLadder.js';
import { stopInTime } from '../models/stopInTime.js';
import { formatSig } from '../engine/format.js';
import { figLiveReservoirs, levelAt, figLiveTee, flangeHalf, teeDepth, figLiveSlip, centerAt, figLiveArea, limitAt, figLiveLadder, footAt, personAt, figLiveStop, roadAt, speedFor } from '../figures/liveLaddersAndSlides.js';
import { n3, range } from './parts.js';

const way = (Q) => (Math.abs(Q) < 0.05 ? 'no flow' : `${n3(Math.abs(Q))} L/s ${Q > 0 ? 'out' : 'in'}`);
const percent = (x, exact) => `${formatSig(100 * Math.abs(x / exact - 1), 2)}%`;

export const reservoirs = {
  id: 'reservoirs', name: 'Three reservoirs', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the three water levels. Can you make B neither fill nor empty?',
  vars: { zA: range('Level of A', 0, 60, 0.5, 'm'), zB: range('Level of B', 0, 60, 0.5, 'm'), zC: range('Level of C', 0, 60, 0.5, 'm'), DA: range('Pipe of A', 150, 400, 25, 'mm'), DB: range('Pipe of B', 150, 400, 25, 'mm'), DC: range('Pipe of C', 150, 400, 25, 'mm') },
  start: { zA: 55, zB: 35, zC: 15, DA: 300, DB: 250, DC: 250 },
  solve: threeLevels, figure: figLiveReservoirs,
  drag: { a: (x, y) => ({ zA: levelAt(y) }), b: (x, y) => ({ zB: levelAt(y) }), c: (x, y) => ({ zC: levelAt(y) }) },
  stats: (v, r) => [['Reservoir A', way(r.QA), 'shear'], ['Reservoir B', way(r.QB), 'shear'], ['Reservoir C', way(r.QC), 'shear'], ['Level at J', `${n3(r.HJ)} m`, 'moment']],
  look: (v, r) => `The red column shows how high the water would rise at the junction. Every reservoir above that level gives water, and every one below it takes water. ${Math.abs(r.QB) < 0.8 ? 'B is almost level with it, so B hardly moves.' : r.QB > 0 ? 'Now B is above it, so B empties.' : 'Now B is below it, so B fills.'} In the exam you guess the level at J, find the three flows, and correct the guess until what comes in equals what goes out. Each pipe is 1000 m long with f = 0.02.`,
};

export const tee = {
  id: 'tee', name: 'T section in bending', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the flange wider, or the web deeper.',
  vars: { bf: range('Flange width', 160, 400, 10, 'mm'), h: range('Depth', 150, 400, 10, 'mm'), tf: range('Flange thickness', 20, 80, 5, 'mm'), bw: range('Web width', 30, 150, 10, 'mm'), M: range('Moment', 0, 80, 5, 'kN·m') },
  start: { bf: 260, h: 300, tf: 40, bw: 50, M: 30 },
  solve: teeStress, figure: figLiveTee,
  drag: { flange: (x) => ({ bf: flangeHalf(x) }), depth: (x, y) => ({ h: teeDepth(y) }) },
  stats: (v, r) => [['Stress at the top', `${n3(r.top)} MPa`, 'moment'], ['Stress at the bottom', `${n3(r.bottom)} MPa`, 'shear'], ['Neutral axis from the top', `${n3(r.yt)} mm`], ['Moment of inertia', `${n3(r.I / 1e6)} × 10⁶ mm⁴`]],
  look: (v, r) => `The neutral axis goes through the centroid, and the stress grows in a straight line from it. The flange pulls the axis up, so the bottom is ${n3(r.yb / r.yt)} times as far from it as the top, and its stress is that many times larger. A wider flange helps the top a lot and the bottom only a little. A deeper web helps both. Without the flange, the web alone would have ${n3(r.plain)} MPa at both faces.`,
};

export const slip = {
  id: 'slip', name: 'Hunt for the slip circle', subject: 'HGE', topic: 'hge.slope-stability',
  hint: 'Drag the center of the circle. Find the lowest safety.',
  vars: { xc: range('Center to the right of the toe', -8, 12, 0.25, 'm'), yc: range('Center above the toe', 12, 24, 0.25, 'm'), H: range('Height', 5, 12, 0.5, 'm'), b: range('Slope angle', 45, 80, 1, '°'), cu: range('Strength of the clay', 15, 80, 1, 'kPa'), y: range('Unit weight', 16, 20, 0.5, 'kN/m³') },
  start: { xc: 7, yc: 18, H: 10, b: 60, cu: 36, y: 18 },
  solve: slipCircle, figure: figLiveSlip,
  drag: { center: (x, y) => centerAt(x, y) },
  stats: (v, r) => [['Safety of this circle', n3(r.FS), r.FS < 1 ? 'moment' : 'shear'], ['Safety of the worst circle', n3(r.worst.FS), 'moment'], ['Turning moment', `${n3(r.drive)} kN·m`], ['Holding moment', `${n3(r.hold)} kN·m`]],
  look: (v, r) => `The weight to the right of the center turns the soil, and the strength along the arc holds it. ${r.FS < r.worst.FS * 1.02 ? 'You found it: this circle is within 2% of the worst one.' : `The red dot is the center of the worst circle, with ${n3(r.worst.FS)}.`} The safety of a slope is the lowest one of all circles, so one good circle proves nothing. ${r.worst.FS < 1 ? 'This slope will slide.' : r.worst.FS < 1.5 ? 'Designers usually ask for about 1.5, so this slope is too steep or too high.' : 'This slope passes the usual 1.5.'} Only circles through the toe are searched. Below about 53° in deep soft clay, deeper circles can be worse.`,
};

export const integral = {
  id: 'integral', name: 'Area under a curve', subject: 'MSTE', topic: 'mste.numerical-methods',
  hint: 'Drag the two limits, then compare the three rules.',
  vars: { a: range('From', 0, 5, 0.25, ''), b: range('To', 6, 12, 0.25, ''), n: range('Strips', 2, 24, 2, ''), rule: range('Rule: 1 rectangles, 2 trapezoids, 3 Simpson', 1, 3, 1, '') },
  start: { a: 1, b: 11, n: 6, rule: 2 },
  solve: areaUnder, figure: figLiveArea,
  drag: { a: (x) => ({ a: limitAt(x) }), b: (x) => ({ b: limitAt(x) }) },
  stats: (v, r) => [['Exact area', formatSig(r.exact, 5), 'moment'], ['Rectangles are off by', percent(r.mid, r.exact)], ['Trapezoids are off by', percent(r.trap, r.exact)], ['Simpson is off by', percent(r.simpson, r.exact), 'shear']],
  look: (v) => `${v.rule === 1 ? 'Each rectangle takes its height at the middle of the strip, so the part above the curve nearly pays for the part below.' : v.rule === 2 ? 'A trapezoid cuts the corner: it is too small where the curve bends down and too large where it bends up.' : 'Simpson lays one parabola over each pair of strips. That is why the number of strips must be even.'} Double the number of strips and the first two errors fall to about a quarter, but the error of Simpson to about a sixteenth. With only two or four strips the rules can still miss a whole wave, and then none of this holds.`,
};

export const ladder = {
  id: 'ladder', name: 'Ladder on a wall', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the person up the ladder, or the foot away from the wall.',
  vars: { s: range('Person along the ladder', 0, 6, 0.1, 'm'), a: range('Foot from the wall', 0.6, 5, 0.1, 'm'), mu: range('Friction at the floor', 0.15, 0.8, 0.05, ''), W: range('Person', 400, 1200, 50, 'N'), w: range('Ladder', 80, 400, 20, 'N') },
  start: { s: 3, a: 2.6, mu: 0.3, W: 700, w: 200 },
  solve: climbLadder, figure: figLiveLadder,
  drag: { person: (x, y, v) => ({ s: personAt(x, y, v) }), foot: (x) => ({ a: footAt(x) }) },
  stats: (v, r) => [['Friction needed', n3(r.need), 'moment'], ['Safety against slipping', n3(r.FS), r.FS < 1 ? 'moment' : 'shear'], ['Highest safe place', r.sMax >= 6 ? 'the top' : r.sMax <= 0 ? 'nowhere' : `${n3(r.sMax)} m up`], ['Angle with the floor', `${n3(r.angle)}°`]],
  look: (v, r) => `The wall is smooth, so it can only push sideways, and the floor must give the same push back by friction. ${r.FS < 1 ? 'The floor cannot give that much, so the foot slides out.' : r.sMax < 6 ? 'It holds now, but not when the person goes past the red dot.' : 'It holds even with the person at the top.'} Going up makes the push larger while the load on the floor stays the same. That is why a ladder slips near the top. The common site rule puts the foot out one quarter of the height, which is about 76°.`,
};

export const stopping = {
  id: 'stopping', name: 'Stop in time', subject: 'MSTE', topic: 'mste.highway-engineering',
  hint: 'Drag the obstacle, or drag the point where the car stops.',
  vars: { X: range('Obstacle ahead', 10, 250, 1, 'm'), V: range('Speed', 20, 100, 1, 'km/h'), t: range('Reaction time', 0.5, 3, 0.1, 's'), f: range('Friction', 0.3, 0.8, 0.05, ''), G: range('Grade, uphill positive', -6, 6, 1, '%') },
  start: { X: 90, V: 80, t: 2.5, f: 0.35, G: 0 },
  solve: stopInTime, figure: figLiveStop,
  drag: { obstacle: (x) => ({ X: roadAt(x - 6) }), stop: (x, y, v) => ({ V: speedFor(x, v) }) },
  stats: (v, r) => [['Stopping distance', `${n3(r.stop)} m`, 'shear'], ['Reaction part', `${n3(r.react)} m`, 'moment'], ['Speed at the obstacle', `${n3(r.hit)} km/h`, r.hit > 0 ? 'moment' : 'shear'], ['Highest safe speed', `${n3(r.safe)} km/h`]],
  look: (v, r) => `During the reaction time the car does not slow down at all. ${r.react > r.brake ? 'Here that part is longer than the braking.' : 'Here the braking is the longer part.'} The reaction part grows with the speed, but the braking part with its square. ${r.spare < 0 ? 'Look at the lower curve: most of the speed is lost only in the last meters, so a small excess of speed still gives a hard hit.' : 'Raise the speed a little and see how fast the spare distance goes.'} Wet roads and downhill grades stretch the braking part. Design tables use a reaction time of 2.5 s.`,
};
