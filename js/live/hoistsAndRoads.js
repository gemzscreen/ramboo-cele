// Live Figures added in v1.69.0: camera on a hoist, two loads over a pulley, two roads to the city, skid before a crash, chords toward a root and t test of two means.
// The format of a definition is in figures.js.
import { cameraTilt } from '../models/cameraTilt.js';
import { twoLoads } from '../models/twoLoads.js';
import { twoRoutes } from '../models/twoRoutes.js';
import { skidSpeed } from '../models/skidSpeed.js';
import { pooledT } from '../models/pooledT.js';
import { tChance } from '../models/tChance.js';
import { figLiveCamera, hoistHeight, figLivePulley, loadPlace, figLiveRoads, splitPlace, figLiveSkid, skidStart, figLiveChord, chordEnd, figLiveTtest, meanPlace } from '../figures/liveHoistsAndRoads.js';
import { n3, range } from './parts.js';

const minus = (s) => String(s).replace('-', '−');

export const camera = {
  id: 'camera', name: 'Camera on a hoist', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the hoist up. The camera turns more and more slowly.',
  vars: { h: range('Height now', 0, 60, 1, 'm'), d: range('Distance of the camera', 10, 50, 1, 'm'), v: range('Speed of the hoist', 0.5, 4, 0.1, 'm/s') },
  start: { h: 20, d: 30, v: 2 },
  solve: cameraTilt, figure: figLiveCamera,
  drag: { hoist: (x, y) => ({ h: hoistHeight(y) }) },
  stats: (v, r) => [['The camera turns at', `${n3(r.w)}°/s`, 'moment'], ['Angle above the ground', `${n3(r.th)}°`, 'shear'], ['The line of sight grows by', `${n3(r.s)} m/s`], ['At the ground it turned at', `${n3(((v.v / v.d) * 180) / Math.PI)}°/s`]],
  look: (v, r) => `The hoist never changes its speed, but the camera does. At the ground the whole motion is across the line of sight. Higher up, more of it is along the line, so the angle changes less. ${v.h > v.d ? 'The hoist is now higher than the camera is far, and the camera turns at less than half of its first speed.' : v.h === v.d ? 'At a height equal to the distance the camera turns at exactly half of its first speed.' : 'When the height equals the distance, the camera turns at half of its first speed.'} This is what a related-rates problem asks: one rate is known, and the geometry gives the other.`,
};

export const pulley = {
  id: 'pulley', name: 'Two loads over a pulley', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the heavier load down. Then make the pulley heavier.',
  vars: { h: range('Drop', 0, 5, 0.1, 'm'), A: range('Heavier load', 50, 120, 5, 'kg'), B: range('Lighter load', 10, 45, 5, 'kg'), M: range('Pulley', 5, 200, 5, 'kg') },
  start: { h: 2, A: 60, B: 40, M: 40 },
  solve: (v) => { const r = twoLoads({ ...v, h: 1 }); const s = Math.sqrt(2 * r.a * v.h); return { ...r, v: s, time: Math.sqrt((2 * v.h) / r.a), spin: v.M / 2 / (v.A + v.B + v.M / 2), light: Math.sqrt((19.62 * v.h * (v.A - v.B)) / (v.A + v.B)) }; }, figure: figLivePulley,
  drag: { load: (x, y, v) => ({ h: loadPlace(y, v) }) },
  stats: (v, r) => [['Speed now', `${n3(r.v)} m/s`, 'moment'], ['With a pulley of no mass', `${n3(r.light)} m/s`], ['Rope at the heavier load', `${n3(r.Ta)} N`, 'shear'], ['Rope at the lighter load', `${n3(r.Tb)} N`]],
  look: (v, r) => `Both loads move, and the pulley turns, so all three share the energy that the drop gives. The pulley takes ${n3(100 * r.spin)}% of it. A solid disk counts as half of its mass at the rope. The two sides of the rope do not pull equally: the difference of ${n3(r.Ta - r.Tb)} N is what turns the pulley. Only a pulley with no mass would have the same pull on both sides.`,
};

export const roads = {
  id: 'roads', name: 'Two roads to the city', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the split of the cars until nobody wants to change roads.',
  vars: { x: range('Cars on road A', 0, 40, 0.5, 'hundred per hour'), q: range('All cars', 10, 40, 1, 'hundred per hour'), b: range('Road A slows down by', 0.2, 1, 0.05, 'min per hundred cars'), d: range('Road B slows down by', 0.1, 1, 0.05, 'min per hundred cars') },
  start: { x: 8, q: 30, b: 0.5, d: 0.3 },
  tidy: (v) => ({ ...v, x: Math.min(v.x, v.q) }),
  solve: (v) => {
    const a = 10; const c = 15; const time = (x) => [a + v.b * x, c + v.d * (v.q - x)]; const [ta, tb] = time(v.x); let even; try { even = twoRoutes({ q: v.q, a, c, b: v.b, d: v.d }).x; } catch { even = c - a + v.d * v.q <= 0 ? 0 : v.q; }
    const best = Math.min(v.q, Math.max(0, (c - a + 2 * v.d * v.q) / (2 * (v.b + v.d)))); const mean = (x) => { const [p, s] = time(x); return (x * p + (v.q - x) * s) / v.q; };
    return { a, c, ta, tb, even, best, mean: mean(v.x), least: mean(best) };
  },
  figure: figLiveRoads,
  drag: { split: (x, y, v) => ({ x: splitPlace(x, v) }) },
  stats: (v, r) => [['Trip on road A', `${n3(r.ta)} min`, 'moment'], ['Trip on road B', `${n3(r.tb)} min`, 'shear'], ['Mean trip of all drivers', `${n3(r.mean)} min`], ['Smallest mean that is possible', `${n3(r.least)} min`]],
  look: (v, r) => `${Math.abs(v.x - r.even) <= 0.5 ? 'Nobody can save time by changing roads now. This is where a city settles by itself.' : v.x < r.even ? 'Road A is faster now, so drivers will move to it.' : 'Road B is faster now, so drivers will move to it.'} The split that drivers find by themselves is ${n3(100 * r.even)} cars per hour on road A. The split with the least time for everybody together is ${n3(100 * r.best)}. Drivers do not count the delay that they cause to others, and tolls try to close this gap. With an empty road, A takes 10 minutes and B takes 15.`,
};

export const skid = {
  id: 'skid', name: 'Skid before a crash', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the start of the skid marks.',
  vars: { s: range('Skid marks', 5, 60, 1, 'm'), V: range('Speed at the crash', 0, 60, 5, 'km/h'), f: range('Friction', 0.2, 0.8, 0.05, ''), G: range('Grade', -8, 8, 1, '%') },
  start: { s: 30, V: 40, f: 0.6, G: 0 },
  solve: skidSpeed, figure: figLiveSkid,
  drag: { start: (x) => ({ s: skidStart(x) }) },
  stats: (v, r) => [['Speed when the skid began', `${n3(r.U)} km/h`, 'moment'], ['Skid that would end in a stop', `${n3((r.U * r.U) / (254 * (v.f + v.G / 100)))} m`], ['If the crash were left out', `${n3(r.stop)} km/h`, 'shear'], ['Energy lost in the skid', `${n3((100 * r.lost) / (r.U * r.U))}%`]],
  look: (v, r) => `The curve is the speed along the skid. It falls slowly at first and steeply at the end, because braking takes away the same energy on every meter, and energy grows with the square of the speed. ${v.V === 0 ? 'Here the car stopped just in time.' : `The crash speed cannot be added to the ${n3(r.stop)} km/h of the marks. The squares are added.`} ${v.f <= 0.35 ? 'This low friction is that of a wet, worn road.' : 'A dry road has a friction of about 0.6 to 0.8.'} Investigators measure the marks and test the road with a car of the same kind.`,
};

export const chord = {
  id: 'chord', name: 'Chords toward a root', subject: 'MSTE', topic: 'mste.numerical-methods',
  hint: 'Drag the ends of the interval. Then add more chords.',
  vars: { a: range('Lower end', 0, 2, 0.1, ''), b: range('Upper end', 2.6, 4, 0.1, ''), k: range('Chords', 1, 6, 1, '') },
  start: { a: 1, b: 4, k: 1 },
  solve: (v) => {
    const f = (x) => x ** 3 + 2 * x - 20; let lo = v.a; const steps = []; for (let i = 0; i < v.k; i++) { const x = lo - (f(lo) * (v.b - lo)) / (f(v.b) - f(lo)); steps.push([lo, x]); lo = x; }
    let p = v.a; let q = v.b; for (let i = 0; i < v.k; i++) { const c = (p + q) / 2; if (f(c) < 0) p = c; else q = c; } let root = 2.5; for (let i = 0; i < 30; i++) root -= f(root) / (3 * root * root + 2);
    return { steps, x: lo, fx: f(lo), root, error: root - lo, half: (q - p) / 2 };
  },
  figure: figLiveChord,
  drag: { lower: (x) => ({ a: chordEnd(x) }), upper: (x) => ({ b: chordEnd(x) }) },
  stats: (v, r) => [['Estimate now', n3(r.x), 'shear'], ['It misses the root by', r.error < 5e-4 ? 'less than 0.0005' : r.error.toFixed(4), 'moment'], ['The curve there', minus(n3(r.fx))], ['Halving could still miss by', r.half.toFixed(4)]],
  look: (v, r) => `The curve is y = x³ + 2x − 20, and its root is ${r.root.toFixed(4)}. A straight line between the two ends crosses zero near the root, and the next line starts from there. ${v.b >= 3.6 ? 'The upper end is far away, so the chords are steep and every step is small.' : 'With both ends close to the root the chords follow the curve well, and few steps are enough.'} The upper end never moves here, because the curve bends upward and every chord crosses before the root. Halving the interval is slower or faster depending on the curve, but its error is known before you start.`,
};

export const ttest = {
  id: 'ttest', name: 'Are two mixes really different?', subject: 'MSTE', topic: 'mste.engineering-data-analysis',
  hint: 'Drag the top of one curve away from the other.',
  vars: { m1: range('Mean of mix A', 24, 40, 0.5, 'MPa'), m2: range('Mean of mix B', 24, 40, 0.5, 'MPa'), s: range('Standard deviation of both', 1, 5, 0.1, 'MPa'), n: range('Cylinders of each', 3, 30, 1, '') },
  start: { m1: 32, m2: 30, s: 3, n: 6 },
  solve: (v) => { const r = pooledT({ n1: v.n, n2: v.n, m1: v.m1, m2: v.m2, s1: v.s, s2: v.s }); return { ...r, gap: Math.abs(v.m1 - v.m2), P: 100 * tChance({ t: r.t, df: r.df }).P }; }, figure: figLiveTtest,
  drag: { first: (x) => ({ m1: meanPlace(x) }), second: (x) => ({ m2: meanPlace(x) }) },
  stats: (v, r) => [['Difference of the means', `${n3(r.gap)} MPa`], ['Value of t', n3(r.t), 'moment'], ['Degrees of freedom', String(r.df)], ['Chance by luck alone', r.P < 0.01 ? 'less than 0.01%' : `${n3(r.P)}%`, 'shear']],
  look: (v, r) => `If the two mixes were really the same, luck alone would give a difference of this size or more in ${r.P < 0.01 ? 'fewer than 1 of 10,000' : `${n3(r.P)} of 100`} such tests. ${r.P <= 5 ? 'That is 5% or less, so engineers call the difference significant.' : 'That is more than 5%, so these tests do not prove a difference.'} Three things raise t: a larger difference, less spread, and more cylinders. The wide curves are single cylinders. The narrow curves are the means, and they get narrower with more cylinders.`,
};
