// Live Figures added in v1.17.0: shaft in torsion, two-span beam, compaction curve, plane slide,
// critical path and normal curve. The format of a definition is in figures.js.
import { shaftTorsion } from '../models/shaftTorsion.js';
import { twoSpanBeam } from '../models/twoSpanBeam.js';
import { compactionCurve } from '../models/compactionCurve.js';
import { planeSlide } from '../models/planeSlide.js';
import { weakestPlane } from '../models/weakestPlane.js';
import { fiveActivityNetwork } from '../models/fiveActivityNetwork.js';
import { normalBetween } from '../models/normalBetween.js';
import { figLiveTorsion, twistFrom, figLiveTwoSpan, supportFrom, figLiveCompaction, waterFrom, figLiveSlope, planeFrom, figLivePath, dayFrom, figLiveNormal, valueFrom } from '../figures/liveMore.js';
import { n3, range } from './parts.js';

const G = 80; // GPa, steel
const torqueFor = (rad, v) => (rad * ((Math.PI * v.d ** 4) / 32) * G) / (v.L * 1e6);
export const torsion = {
  id: 'torsion', name: 'Shaft in torsion', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Turn the end of the shaft.',
  vars: { T: range('Torque T', 0.05, 40, 0.05, 'kN·m'), d: range('Diameter d', 40, 120, 1, 'mm'), L: range('Length L', 0.5, 3, 0.1, 'm') },
  start: { T: 5, d: 80, L: 2 },
  // No more than 6 degrees of twist, so that the drawing stays clear.
  tidy: (v) => ({ ...v, T: Math.max(0.05, Math.min(v.T, Math.floor(20 * torqueFor(Math.PI / 30, v)) / 20)) }),
  solve: (v) => shaftTorsion({ ...v, G }), figure: figLiveTorsion,
  drag: { turn: (x, y, v) => ({ T: torqueFor(twistFrom(x, y), v) }) },
  stats: (v, r) => [['Surface stress', `${n3(r.tau)} MPa`, 'moment'], ['Angle of twist', `${n3(r.thetaDeg)}°`, 'shear'], ['Polar inertia J', `${n3(r.J / 1e6)}×10⁶ mm⁴`], ['Stiffness T/θ', `${n3(v.T / r.thetaDeg)} kN·m/°`]],
  look: (v, r) => (r.tau > 145 ? 'Mild steel of 250 MPa yields in shear at about 145 MPa, so these elastic results would no longer hold for it. A larger diameter helps most.' : 'The stress grows from zero at the center to its largest at the surface. For the same torque, twice the diameter leaves one-eighth of the stress and one-sixteenth of the twist. Steel, G = 80 GPa.'),
};

const SPANS = 12;
export const twoSpan = {
  id: 'two-span', name: 'Continuous beam', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the middle support.',
  vars: { a: range('Middle support', 3, 9, 0.1, 'm'), w1: range('Load, left span', 5, 40, 1, 'kN/m'), w2: range('Load, right span', 0, 40, 1, 'kN/m') },
  start: { a: 6, w1: 20, w2: 20 },
  solve: (v) => twoSpanBeam({ L1: v.a, L2: SPANS - v.a, w1: v.w1, w2: v.w2 }), figure: (v, r) => figLiveTwoSpan({ ...v, L1: v.a, L2: SPANS - v.a }, r),
  drag: { support: (x) => ({ a: supportFrom(x, SPANS) }) },
  stats: (v, r) => [['Middle reaction', `${n3(r.RB)} kN`], ['Moment at support', `${n3(-r.MB)} kN·m`, 'moment'], ['Largest sagging, left', `${n3(r.peak1)} kN·m`, 'moment'], ['Largest sagging, right', `${n3(r.peak2)} kN·m`, 'moment']],
  look: (v, r) => (Math.min(r.RA, r.RC) < -0.005 ? 'One end reaction is negative: that end wants to lift, so it must be held down.' : Math.abs(v.a - 6) < 0.05 && v.w1 === v.w2 ? 'Equal spans and equal loads: the moment at the support is wL²/8, the same as at midspan of a simple beam, and the middle support takes 62.5% of the load.' : Math.max(r.peak1, r.peak2) > r.MB ? 'Here the largest moment is within a span, not over the middle support. Check both places. Constant EI is assumed, and the supports do not settle.' : 'The largest moment is usually over the middle support, where the top of the beam is in tension. Constant EI is assumed, and the supports do not settle.'),
};

export const compaction = {
  id: 'compaction', name: 'Compaction curve', subject: 'HGE', topic: 'hge.compaction',
  hint: 'Drag the point along the curve to change the water content.',
  vars: { w: range('Water content', 4, 27, 0.1, '%'), wopt: range('Optimum water content', 9, 22, 0.5, '%'), RC: range('Required compaction', 90, 98, 1, '%'), Gs: range('Specific gravity', 2.6, 2.8, 0.01, '') },
  start: { w: 13, wopt: 16, RC: 95, Gs: 2.7 },
  tidy: (v) => ({ ...v, w: Math.max(4, v.wopt - 5, Math.min(v.wopt + 5, v.w)) }),
  solve: compactionCurve, figure: figLiveCompaction,
  drag: { water: (x) => ({ w: waterFrom(x) }) },
  stats: (v, r) => [['Dry unit weight', `${n3(r.dry)} kN/m³`, 'moment'], ['Relative compaction', `${n3(r.reached)}%`], ['Saturation', `${n3(r.S)}%`, 'shear'], ['Water range that passes', `${n3(r.low)}% to ${n3(r.high)}%`]],
  look: (v, r) => `${r.dry < r.target ? `At this water content the soil cannot reach ${v.RC}% with this effort. ${v.w < v.wopt ? 'Add water' : 'Let it dry'} before rolling.` : v.w > v.wopt ? 'On the wet side the water takes up room that grains could fill, and the curve runs close to the zero air voids line. It can never cross it.' : 'On the dry side a little water helps the grains slide into place, up to the optimum water content.'} This is a typical curve, not a real soil test: the peak is assumed at 85% saturation.`,
};

export const slope = {
  id: 'slope', name: 'Slope on a plane', subject: 'HGE', topic: 'hge.slope-stability',
  hint: 'Drag the slip plane.',
  vars: { theta: range('Plane angle', 10, 82, 1, '°'), H: range('Height of the cut', 3, 12, 0.5, 'm'), beta: range('Slope of the cut', 50, 85, 1, '°'), c: range('Cohesion c', 5, 40, 1, 'kPa'), phi: range('Friction angle', 5, 35, 1, '°') },
  start: { theta: 50, H: 6, beta: 70, c: 20, phi: 15 },
  tidy: (v) => ({ ...v, theta: Math.min(v.beta - 3, v.theta) }),
  solve: (v) => ({ ...planeSlide({ ...v, g: 18 }), weak: weakestPlane({ ...v, g: 18 }) }), figure: (v, r) => figLiveSlope({ ...v, g: 18 }, r),
  drag: { plane: (x, y) => ({ theta: planeFrom(x, y) }) },
  stats: (v, r) => [['Factor on this plane', n3(r.FS), 'shear'], ['Weakest plane', `${n3(r.weak.theta)}°`], ['Its factor', n3(r.weak.FS), 'moment'], ['Critical height', `${n3(r.Hcr)} m`]],
  look: (v, r) => (r.weak.FS < 1 ? 'The weakest plane has a factor below 1: this cut fails. Make it lower or flatter.' : 'Each plane gives its own factor of safety, and the lowest one governs: the black dot on the curve. Unit weight 18 kN/m³, no water. Plane slides are for steep cuts; flatter slopes tend to fail on a curved surface.'),
};

const days = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;
export const path = {
  id: 'path', name: 'Critical path', subject: 'MSTE', topic: 'mste.construction-management-principles-and-methods',
  hint: 'Drag the end of a bar to change its duration.',
  vars: { B: range('Activity B', 1, 12, 1, 'days'), C: range('Activity C', 1, 12, 1, 'days'), D: range('Activity D', 1, 12, 1, 'days'), E: range('Activity E', 1, 12, 1, 'days'), A: range('Activity A', 1, 12, 1, 'days') },
  start: { B: 4, C: 6, D: 5, E: 7, A: 3 },
  solve: fiveActivityNetwork, figure: figLivePath,
  drag: Object.fromEntries([...'ABCDE'].map((n) => [n, (x, y, v, r) => ({ [n]: dayFrom(x) - r.act[n].ES })])),
  stats: (v, r) => [['Project duration', `${r.T} days`, 'moment'], ['Critical activities', r.critical.join(', '), 'moment'], ['Float of B', `${days(r.act.B.float)}`, 'shear'], ['Float of D', `${days(r.act.D.float)}`, 'shear']],
  look: (v, r) => `B and C follow A, D follows both B and C, and E follows C. ${r.critical.length > 3 ? 'More than one path is critical now, so a delay on any of them delays the project.' : 'Red activities have no float: one day more on any of them is one day more for the project. The open boxes are total float. B and D can share it: days used by B may be lost to D.'}`,
};

// Tails beyond four deviations are not exactly zero.
const share = (x, exact) => (exact ? n3(x) : x < 0.01 ? '<0.01' : x > 99.99 ? '>99.99' : n3(x));
export const normal = {
  id: 'normal', name: 'Normal curve', subject: 'MSTE', topic: 'mste.engineering-data-analysis',
  hint: 'Drag the two limits.',
  vars: { a: range('Lower limit', -10, 160, 0.5, ''), b: range('Upper limit', -10, 160, 0.5, ''), mu: range('Mean', 50, 100, 1, ''), s: range('Standard deviation', 3, 15, 0.5, '') },
  start: { a: 70, b: 82, mu: 75, s: 5 },
  tidy: (v, changed) => { const hold = (x) => Math.max(v.mu - 4 * v.s, Math.min(v.mu + 4 * v.s, x)); let a = hold(v.a); let b = hold(v.b); if (a > b) { if (changed === 'b') b = a; else a = b; } return { ...v, a, b }; },
  solve: normalBetween, figure: figLiveNormal,
  drag: { low: (x, y, v) => ({ a: valueFrom(x, v) }), high: (x, y, v) => ({ b: valueFrom(x, v) }) },
  stats: (v, r) => [['Between the limits', `${share(r.between, v.a === v.b)}%`, 'shear'], ['Below the lower', `${share(r.below)}%`], ['Above the upper', `${share(r.above)}%`], ['z values', `${r.za.toFixed(2)} and ${r.zb.toFixed(2)}`]],
  look: () => 'About 68% lies within one standard deviation of the mean, 95% within two, and 99.7% within three. Drag the lower limit fully to the left to read, very nearly, the whole share below the upper one.',
};
