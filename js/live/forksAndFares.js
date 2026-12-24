// Live Figures added in v1.95.0: forklift, two pumps side by side, sand drains, rock on a sloping crack, bus or car, lower price.
// The format of a definition is in figures.js.
import { forkliftAt } from '../models/forkliftAt.js';
import { twinPumps } from '../models/twinPumps.js';
import { drainedClay } from '../models/drainedClay.js';
import { boltedRock } from '../models/boltedRock.js';
import { busShare } from '../models/busShare.js';
import { priceCut } from '../models/priceCut.js';
import { figLiveForklift, forkReach, forkHeight, figLiveTwopumps, pumpLift, figLiveDrains, drainTime, drainSpacing, figLiveRock, rockSlope, figLiveFare, fareTime, figLivePrice, priceDrop } from '../figures/liveForksAndFares.js';
import { n3, range } from './parts.js';

const pc = (x) => (x > 99.9 ? 'over 99.9' : n3(x));

export const forklift = {
  id: 'forklift', name: 'Forklift with a load', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the load up, down, in or out.',
  vars: { P: range('Load', 5, 45, 1, 'kN'), a: range('Load in front of the front wheels', 0.6, 1.3, 0.05, 'm'), hp: range('Height of the load', 0.5, 3.2, 0.1, 'm') },
  start: { P: 20, a: 0.8, hp: 1.2 },
  solve: (v) => forkliftAt({ ...v, W: 40, L: 1.6, b: 0.9, ht: 0.7 }), figure: figLiveForklift,
  drag: { load: (x, y) => ({ a: forkReach(x), hp: forkHeight(y) }) },
  stats: (v, r) => [['Rear wheels carry', `${n3(r.Rr)} kN`, 'shear'], ['Front wheels carry', `${n3(r.Rf)} kN`], ['Load that tips it at rest', `${n3(r.Pm)} kN`, 'moment'], ['Braking that tips it', r.d > 0 ? `${n3(r.d)} m/s²` : 'tips at rest']],
  look: (v, r) => `The truck weighs 40 kN, with its center 0.9 m behind the front wheels, and the wheels are 1.6 m apart. It works like a seesaw over the front wheels. The truck holds with 40 × 0.9 = 36 kN·m and the load turns with ${n3(v.P * v.a)} kN·m. The height of the load does not matter at rest on a level floor. It matters as soon as the truck brakes, because then the weights also push forward at their heights. That is why a load is carried low and lifted only at the shelf. The braking is for a truck that drives forward, with wheels that do not slide first. Tipping sideways is left out.`,
};

export const twopumps = {
  id: 'twopumps', name: 'Two pumps side by side', subject: 'HGE', topic: 'hge.hydrodynamics',
  hint: 'Drag the dot on the left to change the lift.',
  vars: { Hs: range('Lift', 10, 40, 1, 'm'), k: range('Head lost in the main at 100 L/s', 10, 100, 5, 'm') },
  start: { Hs: 20, k: 25 },
  solve: (v) => { const r = twinPumps({ H0: 60, a: 0.004, Hs: v.Hs, k: v.k / 1e4 }); return { ...r, more: 100 * (r.Q2 / r.Q1 - 1) }; }, figure: figLiveTwopumps,
  drag: { lift: (x, y) => ({ Hs: pumpLift(y) }) },
  stats: (v, r) => [['One pump gives', `${n3(r.Q1)} L/s`, 'shear'], ['Both pumps give', `${n3(r.Q2)} L/s`, 'moment'], ['Gain from the second pump', `${n3(r.more)}%`], ['Head with both', `${n3(r.H2)} m`]],
  look: (v, r) => `Each pump gives 60 m of head at no flow and less head as the flow grows. Side by side, the two flows add at the same head, so the curve for both is twice as wide. The curve of the main starts at the lift and rises with the square of the flow. The station works where the curves cross. Doubling the pumps never doubles the flow here, since the main eats more head: it loses ${n3(r.H1 - v.Hs)} m with one pump and ${n3(r.H2 - v.Hs)} m with both. A wider main can help more than a second pump. The lift changes the flows, but not the gain in percent.`,
};

export const drains = {
  id: 'drains', name: 'Sand drains in clay', subject: 'HGE', topic: 'hge.consolidation-and-settlement',
  hint: 'Drag the drain to change the spacing, or drag the dot along the curve.',
  vars: { s: range('Spacing', 1.2, 4, 0.1, 'm'), t: range('Time under the fill', 1, 24, 1, 'months'), ch: range('c_h of the clay', 0.5, 5, 0.1, 'm²/year') },
  start: { s: 2, t: 9, ch: 2 },
  solve: (v) => { const at = (t) => drainedClay({ ...v, t, dw: 0.3, H: 4, cv: v.ch / 2, U0: 90 }); return { ...at(v.t), curve: [[0, 0, 0], ...[0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24].map((t) => { const r = at(t); return [t, r.U, r.Uv]; })] }; }, figure: figLiveDrains,
  drag: { drain: (x) => ({ s: drainSpacing(x) }), time: (x) => ({ t: drainTime(x) }) },
  stats: (v, r) => [['Done with drains', `${pc(r.U)}%`, 'moment'], ['Done without drains', `${n3(r.Uv)}%`, 'shear'], ['90% with drains', r.t0 < 24 ? `${n3(r.t0)} months` : `${n3(r.t0 / 12)} years`], ['90% without drains', r.n0 < 24 ? `${n3(r.n0)} months` : `${n3(r.n0 / 12)} years`]],
  look: (v, r) => `The clay is 8 m thick with sand above and below, so without drains the water has up to 4 m to go. Drains of 0.3 m, ${v.s.toFixed(1)} m apart, cut the way to about ${n3((1.05 * v.s - 0.3) / 2)} m, and clay often lets water through more easily sideways. The upward value c<sub>v</sub> is taken as half of the sideways value c<sub>h</sub>. Time grows with about the square of the way, so closer drains help a lot. The drains do not make the settlement smaller. They bring it forward, so that most of it is over before the road is paved. The clay that is disturbed around each drain is left out.`,
};

export const rock = {
  id: 'rock', name: 'Rock on a sloping crack', subject: 'HGE', topic: 'hge.slope-stability',
  hint: 'Drag the end of the crack to make it steeper.',
  vars: { q: range('Slope of the crack', 20, 50, 1, '°'), u: range('Mean water pressure in the crack', 0, 20, 1, 'kPa'), T: range('Bolts', 0, 2000, 50, 'kN') },
  start: { q: 30, u: 10, T: 0 },
  solve: (v) => boltedRock({ ...v, W: 2000, A: 40, c: 10, f: 35 }), figure: figLiveRock,
  drag: { slope: (x, y) => ({ q: rockSlope(y) }) },
  stats: (v, r) => [['Factor of safety', n3(r.F), 'moment'], ['Pulls down the crack', `${n3(r.S)} kN`], ['Presses on the crack', `${n3(r.N)} kN`, 'shear'], ['Bolts for a safety of 1.5', r.need > 0 ? `${n3(r.need)} kN` : 'none']],
  look: (v, r) => `The block weighs 2000 kN and rests on 40 m² of crack with c′ = 10 kPa and φ′ = 35°. Only the force that presses on the crack makes friction. Water in the crack carries ${n3(v.u * 40)} kN of that force, but it does not take away any of the pull down the slope. So a storm can start a slide that has waited for years. Bolts that are tightened square to the crack work the other way: they press the block to the rock. Drain holes keep the pressure of the water low, and they are often tried first. Water that pushes from a crack behind the block is left out.`,
};

export const fare = {
  id: 'fare', name: 'Bus or car?', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the dot along the curve to change the time by bus.',
  vars: { tb: range('Time by bus', 10, 100, 1, 'min'), cb: range('Bus fare', 10, 80, 5, 'pesos') },
  start: { tb: 60, cb: 30 },
  solve: (v) => { const r = busShare({ ...v, tc: 40, cc: 100 }); return { ...r, same: 40 + 0.4 * (100 - v.cb), cars: (10 * (100 - r.bus)) / 1.25 }; }, figure: figLiveFare,
  drag: { time: (x) => ({ tb: fareTime(x) }) },
  stats: (v, r) => [['Take the bus', `${n3(r.bus)}%`, 'moment'], ['Take the car', `${n3(100 - r.bus)}%`, 'shear'], ['Half choose the bus at', `${n3(r.same)} min`], ['Cars for 1000 people', `${Math.round(r.cars)}`]],
  look: (v, r) => `By car the trip takes 40 minutes and costs 100 pesos. People weigh time and money. In this model one minute counts as much as 2.5 pesos, and each choice loses 0.05 points for each minute and 0.02 for each peso. The points of the bus are ${n3(r.Ub)} and those of the car −4. The curve turns the difference into shares. It is steep in the middle, where many people are undecided, and flat at the ends, where they have made up their minds. The cars carry 1.25 people each. Comfort, safety and people without a car are left out.`,
};

export const price = {
  id: 'price', name: 'Is a lower price worth it?', subject: 'MSTE', topic: 'mste.economics',
  hint: 'Drag the dot along the curve to cut the price more.',
  vars: { c: range('Cut of the price', 1, 30, 1, '%'), V: range('Cost to make one', 100, 260, 10, 'pesos') },
  start: { c: 10, V: 240 },
  solve: (v) => priceCut({ ...v, P: 400 }), figure: figLivePrice,
  drag: { cut: (x) => ({ c: priceDrop(x) }) },
  stats: (v, r) => [['Number sold must rise by', `${n3(r.x)}%`, 'moment'], ['New price', `${n3(400 - 4 * v.c)} pesos`], ['Left from each, before', `${n3(r.m0)} pesos`], ['Left from each, after', `${n3(r.m1)} pesos`, 'shear']],
  look: (v, r) => `A product sells for 400 pesos and costs ${v.V} pesos to make. The rest, ${n3(r.m0)} pesos, pays for the fixed costs and the profit. A cut of ${v.c}% takes ${n3(4 * v.c)} pesos from the price, and all of it comes out of that rest. So the rest shrinks by ${n3((400 * v.c) / r.m0)}%, not by ${v.c}%. The number sold must grow in the ratio ${n3(r.m0)}/${n3(r.m1)} to earn the same total. The fixed costs and the cost to make one are taken to stay the same at any number.`,
};
