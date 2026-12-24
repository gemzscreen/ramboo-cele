// Live Figures added in v1.83.0: load on two cables, stiff bar on two rods, lock gates, river over its bank, size of an order and boat across a river.
// The format of a definition is in figures.js.
import { twoCables } from '../models/twoCables.js';
import { rigidBarRods } from '../models/rigidBarRods.js';
import { lockGates } from '../models/lockGates.js';
import { floodStage } from '../models/floodStage.js';
import { orderCost } from '../models/orderCost.js';
import { boatHeading } from '../models/boatHeading.js';
import { figLiveRing, ringPlace, figLiveRods, rodLoad, figLiveLock, lockAngle, lockWater, figLiveFlood, floodWater, figLiveOrders, orderAt, figLiveBoat, boatAngle } from '../figures/liveLocksAndBoats.js';
import { n3, range } from './parts.js';

const n0 = (x) => Math.round(x).toLocaleString('en-US');
const deg = (a) => (a * 180) / Math.PI;

export const ring = {
  id: 'ring', name: 'Load on two cables', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the ring up toward the ceiling and watch the pull.',
  vars: { x: range('Ring from the left anchor', 0.6, 5.4, 0.1, 'm'), y: range('Ring below the ceiling', 0.3, 3, 0.05, 'm'), W: range('Load', 1, 20, 0.5, 'kN') },
  start: { x: 2.4, y: 1.8, W: 10 },
  solve: (v) => { const a = deg(Math.atan2(v.y, v.x)); const b = deg(Math.atan2(v.y, 6 - v.x)); return { ...twoCables({ W: v.W, a, b, c: 30 }), a, b, L: Math.hypot(v.x, v.y) + Math.hypot(6 - v.x, v.y) }; }, figure: figLiveRing,
  drag: { ring: (x, y) => ringPlace(x, y) },
  stats: (v, r) => [['Pull in the left cable', `${n3(r.T1)} kN`, 'shear'], ['Pull in the right cable', `${n3(r.T2)} kN`, 'moment'], ['Angles with the level', `${n3(r.a)}° and ${n3(r.b)}°`], ['Largest load here', `${n3(r.Wm)} kN`]],
  look: (v, r) => `The anchors are 6 m apart and the cables are together ${n3(r.L)} m long. The level parts of the two pulls cancel, so the steeper cable carries more, and equal angles share equally. Only the upright parts hold the load. When both cables are flat, each pull must be very large to give the same upright part. ${Math.max(r.a, r.b) < 30 && Math.max(r.T1, r.T2) > v.W ? `Here the flatter cable is only ${n3(Math.min(r.a, r.b))}° from the level, and the larger pull is ${n3(Math.max(r.T1, r.T2) / v.W)} times the load.` : 'Raise the ring near the middle to 0.3 m below the ceiling to see this.'} No cable can ever be pulled fully level by a load.`,
};

export const rods = {
  id: 'rods', name: 'Stiff bar on two rods', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the load along the bar.',
  vars: { L: range('Load from the hinge', 0.2, 4, 0.1, 'm'), P: range('Load', 2, 50, 1, 'kN'), b: range('Far rod from the hinge', 1.5, 3.5, 0.1, 'm') },
  start: { L: 3, P: 25, b: 2 },
  solve: (v) => { const r = rigidBarRods({ ...v, a: 1, A: 300, s: 1.5 }); return { ...r, st: r.F2 / 0.3, end: (4 * r.F2 * 0.025) / v.b }; }, figure: figLiveRods,
  drag: { load: (x) => ({ L: rodLoad(x) }) },
  stats: (v, r) => [['Force in the near rod', `${n3(r.F1)} kN`, 'shear'], ['Force in the far rod', `${n3(r.F2)} kN`, 'moment'], [r.R < -0.005 ? 'The hinge pulls down with' : 'The hinge pushes up with', `${n3(Math.abs(r.R))} kN`], ['Drop at the end of the bar', `${n3(r.end)} mm`]],
  look: (v, r) => `The bar is 4 m long and does not bend. Both rods are steel, 1.5 m long, with an area of 300 mm². The near rod is 1 m from the hinge. Balance gives one equation for two rods, and the straight bar gives the other: the far rod stretches ${n3(v.b)} times as much, so it carries ${n3(v.b)} times the force. Until a rod yields, this ratio is the same wherever you put the load. ${r.R < -0.005 ? 'The load is so far out that the bar tries to lift off the hinge, and the hinge must hold it down.' : r.R < 0.005 ? 'Here the rods carry the whole load and the hinge carries nothing.' : 'The load is near enough that the hinge still pushes up.'} The drop is drawn many times too large.`,
};

export const lock = {
  id: 'lock', name: 'Lock gates', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the point where the gates meet, or the water.',
  vars: { th: range('Angle of the leaves', 10, 40, 1, '°'), H: range('Water upstream', 3, 9, 0.1, 'm'), h: range('Water downstream', 0.5, 8, 0.1, 'm') },
  start: { th: 20, H: 6, h: 3 },
  tidy: (v) => ({ ...v, h: Math.min(v.h, Math.round(10 * v.H - 1) / 10) }),
  solve: (v) => lockGates({ ...v, B: 12 }), figure: figLiveLock,
  drag: { tip: (x) => ({ th: lockAngle(x) }), up: (x, y) => ({ H: lockWater(y) }), down: (x, y) => ({ h: lockWater(y) }) },
  stats: (v, r) => [['Net force on one leaf', `${n3(r.F)} kN`, 'shear'], ['Push between the leaves', `${n3(r.N)} kN`, 'moment'], ['Width of a leaf', `${n3(r.L)} m`], ['The force acts above the floor', `${n3(r.y)} m`]],
  look: (v, r) => `The lock is 12 m wide. The gates point against the higher water, so the water itself presses them shut. Each leaf works like a beam between its hinge and the other leaf. With a small angle the push along them grows very fast. With a large angle the push is smaller, but the gates are wider and heavier: ${n3(r.L)} m each now, against 6 m for flat ones. Real gates use about 18 to 20°. The push at the hinge is as large as the push between the leaves, ${n3(r.N)} kN.`,
};

export const flood = {
  id: 'flood', name: 'River over its bank', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the water up until it leaves the channel.',
  vars: { y: range('Depth in the channel', 0.5, 6, 0.1, 'm'), b2: range('Width of the flood plain', 20, 100, 5, 'm'), S: range('Fall of the river', 0.2, 1, 0.1, 'm/km') },
  start: { y: 4, b2: 60, S: 0.5 },
  solve: (v) => floodStage({ ...v, b1: 15, h: 3, n1: 0.03, n2: 0.06 }), figure: figLiveFlood,
  drag: { water: (x, y) => ({ y: floodWater(y) }) },
  stats: (v, r) => [['Whole discharge', `${n3(r.Q)} m³/s`, 'moment'], ['Part that flows on the plain', `${n3(r.share)}%`, 'shear'], ['Speed in the channel', `${n3(r.V1)} m/s`], ['Speed on the plain', r.y2 > 0 ? `${n3(r.V2)} m/s` : 'dry']],
  look: (v, r) => `The channel is 15 m wide with a bank of 3 m. Manning’s n is 0.030 in the channel and 0.060 on the plain, where grass and fences slow the water. ${r.y2 > 0 ? `The plain is under ${n3(r.y2)} m of water and carries ${n3(r.share)}% of the flow. The water there is shallower and the ground rougher, so it moves more slowly than in the channel.` : 'The river is inside its banks.'} Once the water is over the bank, a little more depth carries much more water. The two parts are computed apart, and the water line between them is not counted as wetted.`,
};

export const orders = {
  id: 'orders', name: 'Best size of an order', subject: 'MSTE', topic: 'mste.construction-management-principles-and-methods',
  hint: 'Drag the point and find the bottom of the curve.',
  vars: { Q: range('Bags in one order', 200, 6000, 50, 'bags'), D: range('Bags used in a year', 5000, 40000, 1000, 'bags'), A: range('Cost of one order', 300, 2000, 100, 'pesos'), H: range('Storage of a bag for a year', 5, 30, 1, 'pesos') },
  start: { Q: 1000, D: 20000, A: 900, H: 10 },
  solve: orderCost, figure: figLiveOrders,
  drag: { size: (x) => ({ Q: orderAt(x) }) },
  stats: (v, r) => [['Cost of the orders', `₱${n0(r.order)} a year`, 'shear'], ['Cost of the storage', `₱${n0(r.store)} a year`, 'moment'], ['Both together', `₱${n0(r.C)} a year`], ['Cheapest size', `${n0(r.best)} bags`]],
  look: (v, r) => `Small orders mean many trips. This size needs ${n3(r.N)} orders a year. Large orders fill the store, where on the average half of an order is waiting. One cost falls and the other rises, and their sum is least where the two are equal. ${r.more < 0.5 ? 'You are at the bottom of the curve.' : `Here you pay ${n3(r.more)}% more than the least.`} The curve is flat near the bottom, so an order that is 20% too large costs only about 2% more. The price of the cement itself is not in these costs.`,
};

export const boat = {
  id: 'boat', name: 'Boat across a river', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the bow of the boat to aim it.',
  vars: { q: range('Aim upstream', -30, 80, 1, '°'), v: range('Speed of the boat', 2, 6, 0.1, 'm/s'), c: range('Current', 0.5, 4, 0.1, 'm/s') },
  start: { q: 0, v: 4, c: 1.5 },
  solve: (v) => boatHeading({ ...v, B: 200 }), figure: figLiveBoat,
  drag: { bow: (x, y) => ({ q: boatAngle(x, y) }) },
  stats: (v, r) => [['Time to cross', `${n3(r.t)} s`, 'shear'], [r.d < -0.05 ? 'It lands upstream by' : 'It lands downstream by', `${n3(Math.abs(r.d))} m`, 'moment'], ['Speed over the ground', `${n3(r.s)} m/s`], ['Aim for the pier', r.best === null ? 'not possible' : `${n3(r.best)}° upstream`]],
  look: (v, r) => `The river is 200 m wide and the pier is straight across. The speed of the boat and the current add as arrows. Aimed straight across, the boat crosses in the shortest time, ${n3(200 / v.v)} s, whatever the current, but it drifts. Aimed upstream, it uses part of its speed against the current and needs longer. ${r.best === null ? 'This current is as fast as the boat or faster, so no aim can reach the pier. The boat must start farther upstream.' : `At ${n3(r.best)}° the two cancel along the bank, and the boat moves straight to the pier in ${n3(200 / Math.sqrt(v.v * v.v - v.c * v.c))} s.`}`,
};
