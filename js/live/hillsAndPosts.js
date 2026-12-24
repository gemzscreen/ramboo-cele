// Live Figures added in v1.78.0: car over a hill, two pipes in a bin, shaft held at both ends, post in a river, sector gate and prop over a fence.
// The format of a definition is in figures.js.
import { roadForce } from '../models/roadForce.js';
import { pipesInBin } from '../models/pipesInBin.js';
import { fixedShaft } from '../models/fixedShaft.js';
import { riverPost } from '../models/riverPost.js';
import { sectorWater } from '../models/sectorWater.js';
import { propLength } from '../models/propLength.js';
import { figLiveHill, hillPlace, figLiveBin, binWidth, figLiveTwist, twistPlace, figLivePost, postWater, figLiveSector, sectorLevel, figLiveProp, propFoot } from '../figures/liveHillsAndPosts.js';
import { n3, range } from './parts.js';

const minus = (x) => n3(x).replace('-', '−');

export const hill = {
  id: 'hill', name: 'Car over a hill', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the car over the hill and through the dip.',
  vars: { s: range('Place on the road', -25, 85, 1, '°'), V: range('Speed', 20, 130, 5, 'km/h'), R: range('Radius of both bends', 30, 200, 5, 'm') },
  start: { s: 0, V: 60, R: 80 },
  solve: (v) => roadForce({ ...v, m: 1400 }), figure: figLiveHill,
  drag: { car: (x) => ({ s: hillPlace(x) }) },
  stats: (v, r) => [['Force of the road here', `${n3(r.N)} kN`, 'shear'], ['At the top of the hill', `${n3(r.top)} kN`], ['At the bottom of the dip', `${n3(r.dip)} kN`, 'moment'], ['It lifts off at the top above', `${n3(r.Vf)} km/h`]],
  look: (v, r) => `The car has a mass of 1400 kg and weighs ${n3(r.W)} kN. ${r.top > 0 ? `On the hill it must turn down, so a part of its weight, ${n3((1400 * r.a) / 1000)} kN, is used for the turn and the road carries less.` : `To follow the hill it would need a downward force of ${n3((1400 * r.a) / 1000)} kN, more than its weight, so it flies.`} In the dip it must turn up, and the road carries that much more. The term is v²/R: twice the speed makes it four times as large. The mass cancels out, so a truck and a motorcycle lift off at the same speed. The hill is drawn steeper than a real road.`,
};

export const bin = {
  id: 'bin', name: 'Two pipes in a bin', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the right wall outward and watch the push on it.',
  vars: { b: range('Width of the bin', 1.1, 1.95, 0.05, 'm'), W1: range('Upper pipe', 1, 20, 0.5, 'kN'), W2: range('Lower pipe', 1, 20, 0.5, 'kN') },
  start: { b: 1.6, W1: 8, W2: 8 },
  solve: (v) => pipesInBin({ ...v, d: 1 }), figure: figLiveBin,
  drag: { wall: (x) => ({ b: binWidth(x) }) },
  stats: (v, r) => [['Force between the pipes', `${n3(r.N)} kN`], ['Push on each wall', `${n3(r.P)} kN`, 'moment'], ['Force on the floor', `${n3(r.R)} kN`, 'shear'], ['Slope of the line of centers', `${n3(r.q)}°`]],
  look: (v, r) => `Both pipes are 1 m in diameter and smooth. The floor always carries both weights, whatever the width. The walls carry no weight, but the upper pipe works like a wedge and pushes them apart, both with the same force. In a narrow bin that push is small. As the bin nears 2 m, the pipes lie almost side by side, the line of centers flattens, and the push grows without limit. The weight of the lower pipe does not change it.`,
};

export const twist = {
  id: 'twist', name: 'Shaft held at both ends', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the torque along the shaft.',
  vars: { a: range('Torque from the left end', 0.2, 2.8, 0.05, 'm'), T: range('Torque', 1, 40, 0.5, 'kN·m'), d: range('Diameter', 50, 120, 5, 'mm') },
  start: { a: 1, T: 12, d: 80 },
  solve: (v) => fixedShaft({ ...v, b: 3 - v.a }), figure: figLiveTwist,
  drag: { torque: (x) => ({ a: twistPlace(x) }) },
  stats: (v, r) => [['Torque at the left end', `${n3(r.TA)} kN·m`, 'shear'], ['Torque at the right end', `${n3(r.TB)} kN·m`, 'moment'], ['Largest shear stress', `${n3(r.s)} MPa`], ['Turn at the torque', `${n3(r.q)}°`]],
  look: (v, r) => `The steel shaft is 3 m long and both ends are held. Balance alone gives only the sum of the end torques, ${n3(v.T)} kN·m. The second equation comes from the shape: both parts turn by the same ${n3(r.q)}° at the torque. The shorter part is stiffer, so it takes the larger share. ${v.a === 1.5 ? 'Here both parts are equal and each takes half.' : `Here the ${v.a < 1.5 ? 'left' : 'right'} part takes ${n3((100 * Math.max(r.TA, r.TB)) / v.T)}%.`} The stress is largest when the torque is close to one end, but the turn is largest in the middle.`,
};

export const post = {
  id: 'post', name: 'Marker post in a river', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the water up and down.',
  vars: { h: range('Depth of the water', 0.2, 7, 0.1, 'm'), s: range('Specific gravity', 0.3, 0.95, 0.05, ''), L: range('Length of the post', 3, 7, 0.5, 'm') },
  start: { h: 2.5, s: 0.6, L: 5 },
  solve: (v) => riverPost({ ...v, A: 200 }), figure: figLivePost,
  drag: { water: (x, y) => ({ h: postWater(y) }) },
  stats: (v, r) => [['Length under water', `${n3(r.wet)} m`, 'shear'], ['Slope of the post', `${n3(r.q)}°`], ['Pull on the anchor', `${n3(r.T)} N`, 'moment'], ['It stands upright from a depth of', `${n3(r.hs)} m`]],
  look: (v, r) => `The post has a section of 200 cm² and turns freely about its anchor on the bed. ${r.sunk ? 'The water now covers all of it, so the pull has reached its largest value.' : r.up ? 'It stands straight now. Any more water only pulls harder on the anchor.' : `It leans, and ${n3(r.wet)} m of it is wet. This length does not change with the depth. Only the angle does, until the post stands up.`} While a post leans, its wet length comes from moments about the anchor: L√s, here ${n3(v.L)}√${n3(v.s)} = ${n3(r.hs)} m. A free post that floats flat would have only the share s of its volume wet, because nothing pulls it down.`,
};

export const sector = {
  id: 'sector', name: 'Sector (Tainter) gate', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the water up and watch where the push points.',
  vars: { y: range('Water above the sill', 0.5, 11, 0.1, 'm'), R: range('Radius of the gate', 5, 10, 0.5, 'm'), q: range('Sill below the hinge', 20, 45, 1, '°') },
  start: { y: 5, R: 8, q: 35 },
  tidy: (v) => ({ ...v, y: Math.min(v.y, Math.floor(10 * v.R * (Math.sin((v.q * Math.PI) / 180) + 0.5)) / 10) }),
  solve: (v) => sectorWater({ ...v, b: 5 }), figure: figLiveSector,
  drag: { water: (x, y, v) => ({ y: sectorLevel(y, v) }) },
  stats: (v, r) => [['Level push', `${n3(r.Fh)} kN`, 'shear'], [r.Fv < 0 ? 'Downward push' : 'Upward push', `${n3(Math.abs(r.Fv))} kN`], ['Resultant on the hinge', `${n3(r.F)} kN`, 'moment'], ['Slope of the resultant', `${minus(r.t)}°`]],
  look: (v, r) => `The gate is 5 m wide. Water presses at right angles to the face, and every line at right angles to a circle passes through its center. The hinge is at the center, so the resultant always goes through it and does not turn the gate. The hoist has to lift only the weight of the gate and overcome friction, however deep the water is. The level push is that of an upright wall, ½γy²b. The water is now ${r.e < -0.005 ? `${n3(-r.e)} m below` : r.e > 0.005 ? `${n3(r.e)} m above` : 'level with'} the hinge.`,
};

export const prop = {
  id: 'prop', name: 'Shortest prop over a fence', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the foot of the prop and find the shortest one.',
  vars: { x: range('Foot to the fence', 0.4, 6, 0.05, 'm'), a: range('Height of the fence', 1, 3.5, 0.1, 'm'), b: range('Fence to the wall', 0.5, 2.5, 0.1, 'm') },
  start: { x: 4, a: 2, b: 1.5 },
  tidy: (v) => ({ ...v, x: Math.max(v.x, Math.ceil((20 * v.a * v.b) / (7 - v.a)) / 20) }),
  solve: propLength, figure: figLiveProp,
  drag: { foot: (x, y, v) => ({ x: propFoot(x, v) }) },
  stats: (v, r) => [['Length of this prop', `${n3(r.L)} m`, 'moment'], ['Shortest possible', `${n3(r.least)} m`, 'shear'], ['It touches the wall at', `${n3(r.H)} m`], ['Best place of the foot', `${n3(r.best)} m from the fence`]],
  look: (v, r) => `Close to the fence the prop is steep and long. Far away it is flat and long again. Between them the length has a minimum, where the curve in the corner is level and its derivative is zero. ${Math.abs(v.x - r.best) < 0.1 ? 'You are there now.' : `It lies ${n3(Math.abs(v.x - r.best))} m ${v.x > r.best ? 'closer to' : 'farther from'} the fence.`} The condition gives x³ = a²b. Near the minimum the curve is flat, so a small mistake in placing the foot costs almost nothing.`,
};
