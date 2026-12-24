// Live Figures added in v1.91.0: rope around a bollard, ring of an arch dam, water tank on a truck, beam with a king post, curve through three points, overloaded trucks.
// The format of a definition is in figures.js.
import { ropeOnBollard } from '../models/ropeOnBollard.js';
import { ringOfDam } from '../models/ringOfDam.js';
import { tankOnTruck } from '../models/tankOnTruck.js';
import { kingPost } from '../models/kingPost.js';
import { naturalSpline } from '../models/naturalSpline.js';
import { overloadLife } from '../models/overloadLife.js';
import { figLiveRope, ropeTurns, figLiveArchdam, crownAngle, figLiveSpill, truckPush, spillDepth, figLiveKingpost, postFoot, figLiveSpline, splineLevel, figLiveOverload, axleLoad } from '../figures/liveRopesAndRings.js';
import { n3, range } from './parts.js';

export const rope = {
  id: 'rope', name: 'Rope around a bollard', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the dot along the curve to wind the rope.',
  vars: { n: range('Turns around the post', 0.25, 3, 0.05, 'turns'), H: range('Pull of the hand', 50, 400, 10, 'N'), mu: range('Friction', 0.1, 0.35, 0.01, '') },
  start: { n: 2.5, H: 200, mu: 0.3 },
  solve: (v) => ropeOnBollard({ ...v, W: 12 }), figure: figLiveRope,
  drag: { turns: (x) => ({ n: ropeTurns(x) }) },
  stats: (v, r) => [['This hand can hold', `${n3(r.hold)} kN`, 'shear'], ['The pull grows', `${n3(r.k)} times`], ['Least hand pull for this boat', `${n3(r.least)} N`, 'moment'], ['Turns that this hand needs', n3(r.need)]],
  look: (v, r) => `A boat pulls on the rope with 12 kN. A person holds the other end with ${v.H} N, about the weight of ${n3(v.H / 9.81)} kg. Friction on each small piece of the post adds to the pull in step with the pull that is already there. So the pull grows by the same factor with every full turn, ${n3(Math.exp(2 * Math.PI * v.mu))} times here. The size of the post does not matter. A wet or oily rope has less friction, and then the same turns hold much less.`,
};

export const archdam = {
  id: 'archdam', name: 'Ring of an arch dam', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the crown to make the arch flatter or more curved.',
  vars: { q: range('Central angle', 40, 170, 1, '°'), h: range('Water above the ring', 10, 90, 1, 'm'), t: range('Thickness', 1, 10, 0.5, 'm') },
  start: { q: 90, h: 40, t: 5 },
  solve: (v) => ringOfDam({ ...v, B: 80, s: 5 }), figure: figLiveArchdam,
  drag: { crown: (x, y) => ({ q: crownAngle(y) }) },
  stats: (v, r) => [['Radius', `${n3(r.r)} m`], ['Push along the ring', `${n3(r.T / 1000)} MN`, 'moment'], ['Compression in the concrete', `${n3(r.f)} MPa`, 'shear'], ['Concrete needed at 5 MPa', `${n3(r.V)} m³`]],
  look: (v, r) => `You see one level slice of the dam from above, 1 m high, between rock walls 80 m apart. The water presses on it with ${n3(9.81 * v.h)} kPa. The slice works like a slice of a pipe under pressure from outside, so its push is pressure times radius. A flat arch has a large radius and a large push. A very curved arch has a small push but is long. The least concrete is needed at about 134°, ${v.q > 128 && v.q < 139 ? 'close to where you are now' : `and you are at ${v.q}°`}. Real dams stay below this so that the push goes well into the rock. The slices above and below also help each other, which is left out here. The radius is measured to the middle of the wall, which is good for thin rings.`,
};

export const spill = {
  id: 'spill', name: 'Water tank on a truck', subject: 'HGE', topic: 'hge.relative-equilibrium-of-liquids',
  hint: 'Drag the tip of the arrow to speed up, or drag the water level.',
  vars: { a: range('Acceleration', 0.1, 5, 0.1, 'm/s²'), d: range('Depth at rest', 0.2, 1.4, 0.05, 'm') },
  start: { a: 1.5, d: 1.1 },
  solve: (v) => tankOnTruck({ ...v, L: 3, b: 2, H: 1.5 }), figure: figLiveSpill,
  drag: { push: (x) => ({ a: truckPush(x) }), level: (x, y) => ({ d: spillDepth(y) }) },
  stats: (v, r) => [['Depth at the rear wall', `${n3(r.y1)} m`, 'shear'], ['Depth at the front wall', r.y2 > 0 ? `${n3(r.y2)} m` : 'dry'], ['Water spilled', r.V < 1e-6 ? 'none' : `${n3(1000 * r.V)} L`, 'moment'], ['The spill begins at', `${n3(r.a0)} m/s²`]],
  look: (v, r) => `The open tank is 3 m long, 2 m wide and 1.5 m high. While the truck speeds up steadily, the water surface is a slanted plane that rises toward the rear. Its slope is a/g = ${n3(r.s)}, whatever the depth. ${r.y2 > 0 ? 'The middle of the surface stays at the depth at rest as long as nothing spills.' : 'The front of the floor is dry now.'} ${r.V > 1e-6 ? `Once at a steady speed, only ${n3(r.d2)} m of water is left.` : ''} Braking does the same toward the front. A sudden start makes waves that are higher than this plane.`,
};

export const kingpost = {
  id: 'kingpost', name: 'Beam with a king post', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the foot of the post up and down.',
  vars: { a: range('Foot of the post below the beam axis', 0.3, 1.6, 0.05, 'm'), L: range('Span', 4, 9, 0.1, 'm'), w: range('Load', 2, 15, 0.5, 'kN/m') },
  start: { a: 0.8, L: 6, w: 8 },
  solve: (v) => { const r = kingPost({ ...v, b: 150, d: 300 }); const M0 = (v.w * v.L * v.L) / 8; return { ...r, M0, s0: M0 / 2.25 }; }, figure: figLiveKingpost,
  drag: { foot: (x, y) => ({ a: postFoot(y) }) },
  stats: (v, r) => [['Largest moment', `${n3(r.M)} kN·m`, 'moment'], ['Without the post', `${n3(r.M0)} kN·m`], ['Pull in the rods', `${n3(r.T)} kN`, 'shear'], ['Compression in the wood', `${n3(r.s)} MPa`]],
  look: (v, r) => `The beam is 150 mm by 300 mm. The rods are tightened until the middle of the beam is level with its ends, so the post works as a third support. That cuts the largest moment to a quarter. The post pushes up with ${n3(r.R)} kN. The rods must bring this force to the ends, and they squeeze the beam with ${n3(r.N)} kN. A short post means flat rods and very large forces. A long post makes them small but takes headroom. The weight of the beam is part of the load, and buckling of the beam is left out.`,
};

export const spline = {
  id: 'spline', name: 'Curve through three points', subject: 'MSTE', topic: 'mste.numerical-methods',
  hint: 'Drag the three points up and down.',
  vars: { y0: range('First level', 0.5, 10, 0.1, 'm'), y1: range('Middle level', 0.5, 10, 0.1, 'm'), y2: range('Last level', 0.5, 10, 0.1, 'm') },
  start: { y0: 2, y1: 8, y2: 4 },
  solve: (v) => { const r = naturalSpline({ ...v, h: 20 }); return { ...r, par: r.mean - r.D / 8, gap: Math.abs(r.D) / 32 }; }, figure: figLiveSpline,
  drag: { first: (x, y) => ({ y0: splineLevel(y) }), middle: (x, y) => ({ y1: splineLevel(y) }), last: (x, y) => ({ y2: splineLevel(y) }) },
  stats: (v, r) => [['Spline at 10 m', `${n3(r.y)} m`, 'moment'], ['Parabola at 10 m', `${n3(r.par)} m`, 'shear'], ['Straight line at 10 m', `${n3(r.mean)} m`], ['y₀ − 2y₁ + y₂', `${n3(r.D)} m`]],
  look: (v, r) => `The points are 20 m apart, and all three rules pass through them. They differ only in between. One parabola uses all three points at once. The natural spline uses one cubic on each side, with the same slope and the same bend at the middle point and no bend at the ends, like a thin strip of wood held at three nails. ${Math.abs(r.D) < 0.05 ? 'The points lie on a straight line now, so all three agree.' : `At 10 m the correction of the spline to the straight line is three quarters of that of the parabola: ${n3(Math.abs(3 * r.D) / 32)} m against ${n3(Math.abs(r.D) / 8)} m.`}`,
};

export const overload = {
  id: 'overload', name: 'Overloaded trucks', subject: 'MSTE', topic: 'mste.highway-engineering',
  hint: 'Drag the dot along the curve to load the trucks more.',
  vars: { W: range('Axle of an overloaded truck', 10.5, 20, 0.5, 't'), p: range('Trucks that are overloaded', 5, 60, 5, '%'), n: range('Design life', 10, 30, 1, 'years') },
  start: { W: 14, p: 20, n: 20 },
  solve: (v) => overloadLife({ ...v, w: 10 }), figure: figLiveOverload,
  drag: { axle: (x) => ({ W: axleLoad(x) }) },
  stats: (v, r) => [['The road lasts', `${n3(r.Y)} years`, 'moment'], ['One overloaded pass does', `${n3(r.k)} design passes`, 'shear'], ['Life that is lost', `${n3(v.n - r.Y)} years`], ['Damage from overloaded trucks', `${n3((v.p * r.k) / r.m)}%`]],
  look: (v, r) => `The road is designed for trucks whose heavy axle carries 10 tonnes. Road tests showed that the damage grows with about the fourth power of the axle load. Twice the load does 16 times the damage, not twice. Here the axle is ${n3(v.W / 10)} times as heavy and does ${n3(r.k)} times the damage. ${v.p}% of the trucks do ${n3((v.p * r.k) / r.m)}% of the damage. All other trucks are taken to carry exactly 10 tonnes. The number of trucks a day stays the same, and other axles are left out. This is why weighing stations pay for themselves.`,
};
