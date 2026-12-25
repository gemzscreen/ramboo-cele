// Live Figures added in v1.131.0: rail on ballast, leaf spring, well near the coast, stone columns, turning platform, darkest point between two lamps.
// The format of a definition is in figures.js.
import { railBed } from '../models/railBed.js';
import { leafSpring } from '../models/leafSpring.js';
import { saltWell } from '../models/saltWell.js';
import { stoneColumns } from '../models/stoneColumns.js';
import { turntable } from '../models/turntable.js';
import { twoLamps } from '../models/twoLamps.js';
import { figLiveTrack, trackWheel, figLiveLeaves, leavesEnd, figLiveCoast, coastWell, figLiveStones, stoneNext, figLivePlatform, platformWalk, figLiveDarkest, darkestLamp } from '../figures/liveTracksAndTables.js';
import { n3, range } from './parts.js';

export const track = {
  id: 'track', name: 'Rail on ballast', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the wheel load up or down. Then make the ballast softer.',
  vars: { P: range('Wheel load', 40, 200, 5, 'kN'), k: range('Stiffness of the bed', 10, 100, 1, 'N/mm²'), I: range('Rail, I', 10, 40, 1, '× 10⁶ mm⁴') },
  start: { P: 110, k: 35, I: 20 },
  solve: (v) => { const r = railBed({ ...v, s: 600 }); return { ...r, p: r.Q / 0.225, part: (100 * r.Q) / v.P, up: (3 * Math.PI) / (4000 * r.B) }; }, figure: figLiveTrack,
  drag: { wheel: (x, y) => ({ P: trackWheel(y) }) },
  stats: (v, r) => [['Deflection under the wheel', `${n3(r.y)} mm`, 'shear'], ['Moment in the rail', `${n3(r.M)} kN·m`, 'moment'], ['Load on the middle sleeper', `${n3(r.Q)} kN`], ['Pressure under this sleeper', `${n3(r.p)} kPa`]],
  look: (v, r) => `The sleepers are 600 mm apart, and E is 200 GPa. The rail is a long beam on an elastic bed that pushes back with q = ky. The load spreads over several sleepers, and the middle one gets only ${n3(r.part)}% of the wheel. The rail comes back to its first level ${n3(r.up)} m from the wheel and rises a little beyond it. This small lifting, again and again, helps to loosen the ballast. The movements are drawn many times larger than they are. A softer bed spreads the load more but bends the rail more. A stiffer rail also spreads the load, and the moment then grows only with the fourth root of I. The pressure is found for 0.225 m² of sleeper under one rail.`,
};

export const leaves = {
  id: 'leaves', name: 'Leaf spring', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the right end to make the spring longer. Then add leaves.',
  vars: { L: range('Span', 800, 1400, 20, 'mm'), n: range('Leaves', 3, 12, 1, ''), P: range('Load', 2, 24, 1, 'kN') },
  start: { L: 1000, n: 7, P: 12 },
  solve: (v) => { const r = leafSpring({ ...v, b: 70, t: 10 }); return { ...r, rise: 90 - r.y, k: (1000 * v.P) / r.y }; }, figure: figLiveLeaves,
  drag: { end: (x) => ({ L: leavesEnd(x) }) },
  stats: (v, r) => [['Bending stress', `${n3(r.s)} MPa`, 'moment'], ['Deflection', `${n3(r.y)} mm`, 'shear'], ['Stiffness', `${n3(r.k)} N/mm`], ['Load that makes it flat', `${n3((90 * r.k) / 1000)} kN`]],
  look: (v, r) => `Each leaf is 70 mm wide and 10 mm thick, with E = 200 GPa. The frame of the truck holds the two ends, and the axle pushes up in the middle. Without load the middle hangs 90 mm below the ends (dashed line). Imagine the shorter leaves cut along the middle and laid on both sides of the longest one. They would form one flat plate, wide in the middle and narrow at the ends. The moment also falls to zero at the ends, so every section has nearly the same stress, σ = 3PL/(2nbt²). So little steel is wasted. The deflection is 3PL³/(8Enbt³), so it grows with the cube of the span. ${v.n} thin leaves can bend much more than one solid bar of the same width and total height, which would be ${n3(1.5 * v.n * v.n)} times as stiff. Friction between the leaves is left out. In a truck it helps to calm the bouncing.${+((90 * r.s) / r.y).toPrecision(3) > 900 ? ' With this short span the leaves would pass 900 MPa before they are flat.' : ''}`,
};

export const coast = {
  id: 'coast', name: 'Well near the coast', subject: 'HGE', topic: 'hge.water-supply',
  hint: 'Drag the bottom of the well deeper. Then pump more water.',
  vars: { h: range('Water table above the sea', 0.8, 4, 0.1, 'm'), s: range('Drawdown in the well', 0.1, 2, 0.05, 'm'), b: range('Bottom of the well below the sea', 5, 80, 1, 'm') },
  start: { h: 2, s: 0.4, b: 25 },
  tidy: (v, changed) => (v.s <= v.h / 2 ? v : changed === 's' ? { ...v, h: Math.min(4, Math.ceil(v.s * 20) / 10) } : { ...v, s: Math.floor(v.h * 10) / 20 }),
  solve: (v) => { const r = saltWell({ ...v, rs: 1025, c: 10 }); return { ...r, rise: r.k * v.s, left: Math.round((r.zw - v.b) * 1e6) / 1e6, first: Math.round((r.z - v.b) * 1e6) / 1e6 }; }, figure: figLiveCoast,
  drag: { bottom: (x, y) => ({ b: coastWell(y) }) },
  stats: (v, r) => [['Top of the salt water before pumping', `${n3(r.z)} m deep`], ['Top of the salt water under the pumped well', `${n3(r.zw)} m deep`, 'moment'], ['Rise of the salt water', `${n3(r.rise)} m`, 'shear'], ['Fresh water below the well', r.left > 0 ? `${n3(r.left)} m` : 'none']],
  look: (v, r) => `Fresh water (1000 kg/m³) floats on salt water (1025 kg/m³). Each meter of fresh water above the sea keeps 1000/25 = 40 m of fresh water below it. So the salt water starts ${n3(r.z)} m below the sea level at the well. Pumping lowers the water in the well by only ${n3(v.s)} m, but the salt water under it rises 40 times as much once it has come to rest. The heights above the sea are drawn about 13 times larger than the depths. The simple rule takes the salt water as standing still and the border as sharp. In a real aquifer the two waters mix, and the salt water can rise suddenly once it has come up about one third of the way to the well. Several shallow wells with little pumping are better than one deep well.`,
};

export const stones = {
  id: 'stones', name: 'Stone columns in soft clay', subject: 'HGE', topic: 'hge.consolidation-and-settlement',
  hint: 'Drag the next column closer or farther away. Then change the diameter.',
  vars: { D: range('Diameter', 0.5, 1.2, 0.05, 'm'), s: range('Distance between centers', 1.4, 3.5, 0.1, 'm'), n: range('Stress on stone over stress on clay', 2, 6, 0.5, '') },
  start: { D: 0.8, s: 1.6, n: 4 },
  solve: (v) => { const r = stoneColumns({ ...v, q: 100, S0: 300 }); return { ...r, gain: 300 - r.S }; }, figure: figLiveStones,
  drag: { next: (x) => ({ s: stoneNext(x) }) },
  stats: (v, r) => [['Settlement', `${n3(r.S)} mm`, 'moment'], ['Share of the area', `${n3(r.pc)}%`], ['Stress on the clay', `${n3(r.sc)} kPa`, 'shear'], ['Stress on a column', `${n3(r.sk)} kPa`]],
  look: (v, r) => `A wide fill presses with 100 kPa on soft clay. Without columns it would settle 300 mm. You see the ground from above, and the dashed shape is the part of the ground that belongs to one column, 0.866s² = ${n3(r.cell)} m². The stone is stiffer than the clay, so it takes ${n3(v.n)} times the stress. The clay is left with q/[1 + (n − 1)a], where a = ${n3(r.as)} is the share of the area. The settlement falls in the same ratio. The columns also drain the clay, so the settlement ends months or years sooner. The share grows with (D/s)², so a small change of the distance matters a lot. The stress ratio is not free to choose: tests usually give 2 to 5.`,
};

export const platform = {
  id: 'platform', name: 'Walk on a turning platform', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the person toward the center. The platform turns faster.',
  vars: { b: range('Person from the center', 0.2, 2.3, 0.05, 'm'), m: range('Person', 30, 120, 5, 'kg'), n: range('Speed with the person at the edge', 4, 14, 0.5, 'rpm') },
  start: { b: 1, m: 70, n: 8 },
  solve: (v) => { const r = turntable({ M: 200, R: 2.5, a: 2.3, ...v }); const w1 = (Math.PI * v.n) / 30; const w = (Math.PI * r.n2) / 30; return { ...r, w, u: w * v.b, g: (w * w * v.b) / 9.81, E1: (r.I1 * w1 * w1) / 2, E2: (r.I2 * w * w) / 2 }; }, figure: figLivePlatform,
  drag: { person: (x, y) => ({ b: platformWalk(x, y) }) },
  stats: (v, r) => [['Speed of the platform', `${n3(r.n2)} rpm`, 'moment'], ['Speed of the person', `${n3(r.u)} m/s`, 'shear'], ['Friction needed under the shoes', n3(r.g)], ['Energy of the motion', `${n3(r.E2)} J`]],
  look: (v, r) => `The platform is a solid disk of 200 kg with a radius of 2.5 m. It turns freely, and the person starts 2.3 m from the center. No torque acts from outside, so Iω stays the same. ${v.b >= 2.3 ? `With the person at the start the moment of inertia is ${n3(r.I1)} kg·m² and the energy is ${n3(r.E1)} J. Both the speed and the energy grow when the person walks toward the center.` : `Closer to the center the moment of inertia is smaller, ${n3(r.I2)} instead of ${n3(r.I1)} kg·m², and the speed grows to make up for it. The energy grows from ${n3(r.E1)} to ${n3(r.E2)} J. The person does this work by walking toward the center.`} A person who stands still on the platform moves in a circle, and only friction at the shoes can give the push mω²r toward the center. The value shown is ω²r/g, the least friction factor that prevents slipping. The person is taken as a point.`,
};

export const darkest = {
  id: 'darkest', name: 'Darkest point between two lamps', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the right lamp. Then make one lamp stronger.',
  vars: { I1: range('Left lamp', 100, 2000, 50, 'cd'), I2: range('Right lamp', 100, 2000, 50, 'cd'), d: range('Distance between the lamps', 10, 60, 1, 'm') },
  start: { I1: 1600, I2: 300, d: 30 },
  solve: (v) => { const r = twoLamps(v); return { ...r, mid: (4 * (v.I1 + v.I2)) / (v.d * v.d), same: (v.d * Math.sqrt(v.I1)) / (Math.sqrt(v.I1) + Math.sqrt(v.I2)) }; }, figure: figLiveDarkest,
  drag: { lamp: (x) => ({ d: darkestLamp(x) }) },
  stats: (v, r) => [['Darkest point from the left lamp', `${n3(r.x)} m`, 'moment'], ['Light there', `${n3(r.E)} lx`, 'shear'], ['Light halfway', `${n3(r.mid)} lx`], ['Both lamps give the same light at', `${n3(r.same)} m`]],
  look: (v, r) => `The curve shows the light E = I<sub>1</sub>/x² + I<sub>2</sub>/(d − x)² on the line between the lamps. At its lowest point the slope is zero: 2I<sub>1</sub>/x³ = 2I<sub>2</sub>/(d − x)³. So the distances to the two lamps are in the ratio of the cube roots of the strengths, ${n3(r.a / r.b)} to 1 here. ${v.I1 === v.I2 ? 'Two equal lamps have the darkest point halfway between them, and both give the same light there.' : `The point where both lamps give the same light depends on the square roots instead. It is ${n3(Math.abs(r.same - r.x))} m away from the darkest one.`} The least light is (∛I<sub>1</sub> + ∛I<sub>2</sub>)³/d². With half the distance between the lamps, the darkest point gets four times the light. The lamps are taken as points that shine the same in all directions. The light of both is simply added on the line between them, so the ground below would get less. Light from the walls is left out.`,
};
