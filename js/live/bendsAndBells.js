// Live Figures added in v1.57.0: beam that bends, frame pushed sideways, pumped well, diving bell, two carts and a sample with defects.
// The format of a definition is in figures.js.
import { saggingBeam } from '../models/saggingBeam.js';
import { swayFrame } from '../models/swayFrame.js';
import { pumpedWell } from '../models/pumpedWell.js';
import { airBell } from '../models/airBell.js';
import { twoCarts } from '../models/twoCarts.js';
import { binomialProb } from '../models/binomialProb.js';
import { figLiveBend, loadAlong, figLiveFrame, beamLevel, spanAt, figLiveWell, wellLevel, figLiveBell, rimDepth, figLiveCarts, speedOf, CART, figLiveSample, countAt } from '../figures/liveBendsAndBells.js';
import { n3, range } from './parts.js';

export const bend = {
  id: 'bend', name: 'Beam that bends', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the load. Watch where the lowest point goes.',
  vars: { a: range('Load position', 0.5, 9.5, 0.1, 'm'), P: range('Load', 5, 80, 5, 'kN'), I: range('Moment of inertia', 50, 500, 10, '× 10⁶ mm⁴'), L: range('Span', 4, 10, 0.5, 'm') },
  start: { a: 5.5, P: 40, I: 150, L: 8 },
  tidy: (v) => ({ ...v, a: Math.min(v.a, v.L - 0.5) }),
  solve: saggingBeam, figure: figLiveBend,
  drag: { load: (x, y, v) => ({ a: loadAlong(x, v) }) },
  stats: (v, r) => [['Largest deflection', `${n3(r.max)} mm`, r.max > r.limit ? 'moment' : 'shear'], ['Limit, span over 360', `${n3(r.limit)} mm`], ['At midspan', `${n3(r.mid)} mm`], ['Largest moment', `${n3(r.M)} kN·m`, 'moment']],
  look: (v, r) => `The lowest point is not under the load. It stays near midspan, never more than 8% of the span away from it, so the deflection at midspan is almost the same number. ${r.max > r.limit ? `This beam bends too much. It needs a moment of inertia of ${n3(r.need)} × 10⁶ mm⁴.` : `This beam is stiff enough: ${n3(r.need)} × 10⁶ mm⁴ would do.`} With the load at the same fraction of the span, the deflection grows with the cube of the span, but the moment only in proportion to it. That is why stiffness, not strength, often rules long beams.`,
};

export const frame = {
  id: 'frame', name: 'Frame pushed sideways', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the beam up or down, or drag the right column.',
  vars: { h: range('Height', 3, 6, 0.1, 'm'), L: range('Span', 3, 9, 0.1, 'm'), P: range('Push', 10, 100, 5, 'kN'), Ib: range('Inertia of the beam', 10, 800, 10, '× 10⁶ mm⁴'), Ic: range('Inertia of a column', 50, 400, 10, '× 10⁶ mm⁴') },
  start: { h: 4, L: 6, P: 60, Ib: 200, Ic: 100 },
  solve: swayFrame, figure: figLiveFrame,
  drag: { level: (x, y) => ({ h: beamLevel(y) }), span: (x) => ({ L: spanAt(x) }) },
  stats: (v, r) => [['Moment at the foot', `${n3(r.foot)} kN·m`, 'moment'], ['Moment at the top', `${n3(r.head)} kN·m`, 'moment'], ['Sideways movement', `${n3(r.sway)} mm`, 'shear'], ['Pull and push in the columns', `${n3(r.T)} kN`]],
  look: (v, r) => `The black dots are where the moment is zero, ${n3((100 * r.bend) / v.h)}% of the height up. The portal method puts them at 50%, which is right only for a very stiff beam. ${r.k < 0.5 ? 'Here the beam is weak, so the columns act almost like poles fixed in the ground and the feet take most of the moment.' : 'Here the beam holds the tops of the columns well, so foot and top share the moment.'} Make the beam stiffer and the frame moves less: without any help from the beam it would move ${n3(r.free)} mm. The change of length of the members is neglected.`,
};

export const well = {
  id: 'well', name: 'Pumped well', subject: 'HGE', topic: 'hge.water-supply',
  hint: 'Drag the water level in the well down.',
  vars: { hw: range('Water in the well', 1, 25, 0.5, 'm'), H: range('Water in the aquifer', 10, 25, 0.5, 'm'), K: range('Permeability', 5, 80, 1, 'm/day'), R: range('Reach of the pumping', 150, 500, 10, 'm') },
  start: { hw: 12, H: 20, K: 30, R: 300 },
  tidy: (v) => ({ ...v, hw: Math.min(v.hw, v.H) }),
  solve: pumpedWell, figure: figLiveWell,
  drag: { level: (x, y) => ({ hw: wellLevel(y) }) },
  stats: (v, r) => [['Flow from the well', `${n3(r.Q)} L/s`, 'shear'], ['Drawdown in the well', `${n3(r.s)} m`, 'moment'], ['Drawdown 50 m away', `${n3(v.H - r.h(50))} m`], ['Share of the largest flow', `${n3(r.share)}%`]],
  look: (v, r) => `Pull the level down to half the water in the aquifer and you already get 75% of all the water this well can give. The second half adds only 25%, because the wet part near the well becomes thinner. ${r.share > 75 ? 'You are past that point now, and each meter costs more pumping for less water.' : 'You are above that point now.'} The water table drops steeply only close to the well. The reach of the pumping hardly matters: it is inside a logarithm. Permeability matters in full. The well is 0.3 m wide and goes down to the bottom of the aquifer.`,
};

export const bell = {
  id: 'bell', name: 'Diving bell', subject: 'HGE', topic: 'hge.fluid-properties',
  hint: 'Drag the bell down into the sea.',
  vars: { d: range('Depth of the rim', 0, 40, 0.5, 'm'), n: range('Air in the bell, times the first filling', 1, 5, 0.1, '') },
  start: { d: 12, n: 1 },
  solve: airBell, figure: figLiveBell,
  drag: { bell: (x, y) => ({ d: rimDepth(y) }) },
  stats: (v, r) => [['Water inside', `${n3(r.x)} m`, 'shear'], ['Pressure of the air', `${n3(r.p)} kPa`, 'moment'], ['Air height left', `${n3(3 - r.x)} m`], ['Air that keeps it dry', `${n3(r.clear)} times`]],
  look: (v, r) => `Every 10 m of seawater adds about one more atmosphere. The first 10 m doubles the pressure of the air, so it squeezes the air to about half, but the next 10 m takes only another sixth. ${r.over > 0.005 ? 'There is more air than the bell can hold at this depth, so the rest bubbles out under the rim.' : r.x < 0.02 ? 'The air just keeps the water at the rim.' : `To push the water back to the rim, the bell needs ${n3(r.clear)} times the air it holds at the surface.`} The bell is 3 m high inside, and the air stays at one temperature. The pressure is the absolute one.`,
};

export const carts = {
  id: 'carts', name: 'Two carts that collide', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the tips of the two blue arrows.',
  vars: { v1: range('Speed of the left cart', 0, 4, 0.1, 'm/s'), v2: range('Speed of the right cart', -4, 2, 0.1, 'm/s'), m1: range('Mass of the left cart', 1, 8, 1, 'kg'), m2: range('Mass of the right cart', 1, 8, 1, 'kg'), e: range('Bounce, 0 sticks and 1 is perfect', 0, 1, 0.05, '') },
  start: { v1: 3, v2: -1, m1: 4, m2: 2, e: 0.5 },
  solve: twoCarts, figure: figLiveCarts,
  drag: { first: (x) => ({ v1: speedOf(x, CART.x1) }), second: (x) => ({ v2: speedOf(x, CART.x2) }) },
  stats: (v, r) => [['Left cart after', `${n3(r.u1)} m/s`, 'moment'], ['Right cart after', `${n3(r.u2)} m/s`, 'moment'], ['Energy lost', `${n3(r.lost)} J`], ['Speed of the center of mass', `${n3(r.u)} m/s`, 'shear']],
  look: (v, r) => `${!r.meet ? 'The left cart is not faster than the right one, so they never touch.' : v.e === 0 ? 'They stick together and move on with the speed of the center of mass. No collision loses more energy than this one.' : v.e === 1 ? 'A perfect bounce loses no energy.' : 'Part of the energy goes into heat, noise and dents.'} The momentum, mass times speed, is the same before and after, whatever the bounce. So the center of mass never changes its speed. Try equal masses with a perfect bounce: the carts trade their speeds.`,
};

export const sample = {
  id: 'sample', name: 'Defects in a sample', subject: 'MSTE', topic: 'mste.engineering-data-analysis',
  hint: 'Drag the largest number of defects that you accept.',
  vars: { k: range('Accept up to', 0, 10, 1, 'defects'), n: range('Sample', 5, 40, 1, 'pieces'), p: range('Defective in the lot', 1, 50, 1, '%') },
  start: { k: 2, n: 20, p: 10 },
  tidy: (v) => ({ ...v, k: Math.min(v.k, v.n) }),
  solve: (v) => binomialProb({ n: v.n, k: v.k, p: v.p / 100 }), figure: figLiveSample,
  drag: { limit: (x, y, v) => ({ k: countAt(x, v) }) },
  stats: (v, r) => [['Chance to accept the lot', `${n3(100 * r.atMost)}%`, 'shear'], ['Chance to reject it', `${n3(100 * (1 - r.atMost))}%`, 'moment'], [`Exactly ${v.k}`, `${n3(100 * r.exactly)}%`], ['Mean number of defects', n3(r.mean)]],
  look: (v, r) => `Each bar is the chance of that many defects in the sample. The bars add up to 100%. ${r.atMost > 0.5 ? `A lot with ${v.p}% defective pieces would usually pass this check.` : `A lot with ${v.p}% defective pieces would usually fail this check.`} A lot is never judged with certainty from a sample: a good one can fail and a bad one can pass. A larger sample with the limit raised in proportion tells good and bad lots apart better. When n is large and p is small, the bars come close to those of the Poisson distribution.`,
};
