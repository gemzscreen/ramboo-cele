// Live Figures added in v1.99.0: post held by a spring, strut on timber, wall in an earthquake, creep below a dam, light under water, routes on a street grid.
// The format of a definition is in figures.js.
import { leaningPost } from '../models/leaningPost.js';
import { strutOnTimber } from '../models/strutOnTimber.js';
import { shakenWall } from '../models/shakenWall.js';
import { laneCreep } from '../models/laneCreep.js';
import { waterRay } from '../models/waterRay.js';
import { gridRoutes } from '../models/gridRoutes.js';
import { figLiveBrace, braceLoad, figLiveNotch, notchAngle, figLiveQuake, quakeHeight, quakeShake, figLiveCreep, creepPile, creepBase, figLiveDive, diveAngle, diveDepth, figLiveBlocks, blockEast, blockNorth } from '../figures/livePostsAndRays.js';
import { n3, range } from './parts.js';

export const brace = {
  id: 'brace', name: 'Post held by a spring', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the dot on the curve up to add load.',
  vars: { P: range('Load', 5, 100, 1, 'kN'), k: range('Stiffness of the spring', 10, 40, 1, 'kN/m'), d0: range('Lean at the start', 5, 40, 1, 'mm') },
  start: { P: 40, k: 25, d0: 20 },
  solve: (v) => leaningPost({ ...v, h: 3 }), figure: figLiveBrace,
  drag: { load: (x, y) => ({ P: braceLoad(y) }) },
  stats: (v, r) => [['Lean of the top', r.down ? 'it topples' : r.lean > 300 ? 'over 300 mm' : `${n3(r.lean)} mm`, 'moment'], ['Load that topples it', `${n3(r.Pc)} kN`], ['Load used', `${n3((100 * v.P) / r.Pc)}%`], ['Force in the spring', r.down ? 'not enough' : r.lean > 300 ? `over ${n3((v.k * (300 - v.d0)) / 1000)} kN` : `${n3(r.Fs)} kN`, 'shear']],
  look: (v, r) => `The post is 3 m high, stiff, and free to turn at its foot. Only the spring at the top holds it. When the post leans, the load pushes it over with P times the lean, and the spring pushes back with its force times 3 m. Both grow with the lean, so the spring wins only if its stiffness times 3 m is larger than the load: ${v.k} × 3 = ${n3(r.Pc)} kN. Below that load the first lean of ${v.d0} mm grows by the factor 1/(1 − P/${n3(r.Pc)}). At the limit it would grow without end. Well below the limit a brace needs little strength, but it must always be stiff.`,
};

export const grain = {
  id: 'grain', name: 'Strut on a timber beam', subject: 'PSAD', topic: 'psad.application-of-governing-codes',
  hint: 'Drag the end of the strut to change its angle.',
  vars: { q: range('Angle of the strut to the beam', 25, 85, 1, '°'), N: range('Push of the strut', 20, 200, 5, 'kN') },
  start: { q: 45, N: 80 },
  solve: (v) => strutOnTimber({ ...v, Fc: 10, Fp: 2.5, b: 150, d: 150 }), figure: figLiveNotch,
  drag: { strut: (x, y) => ({ q: notchAngle(x, y) }) },
  stats: (v, r) => [['Allowable bearing stress', `${n3(r.Fq)} MPa`, 'moment'], ['Bearing stress now', `${n3((1000 * v.N) / 22500)} MPa`, 'shear'], ['Largest push', `${n3(r.Nm)} kN`], ['Least depth of the strut', `${Math.ceil(r.dm - 1e-9)} mm`]],
  look: (v, r) => `Wood is a bundle of tubes. It is strong when it is pressed along the tubes, 10 MPa here, and weak when it is pressed across them, 2.5 MPa. The strut of 150 × 150 mm presses on the beam at ${v.q}° to its grain. Hankinson’s formula gives the value between the two. It drops fast: at 45° it is only 4 MPa, much closer to the weak value than to the strong one. A steep strut needs a steel plate or a wider seat. The strut itself is pressed along its own grain, so the beam gives way first.`,
};

export const quake = {
  id: 'quake', name: 'Wall in an earthquake', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag the lower dot to shake harder, or the top of the wall to change its height.',
  vars: { H: range('Height of the wall', 3, 8, 0.1, 'm'), kh: range('Shaking', 0, 0.4, 0.01, 'g'), f: range('Friction angle of the sand', 28, 40, 1, '°') },
  start: { H: 6, kh: 0.2, f: 32 },
  solve: (v) => shakenWall({ ...v, B: 0.6 * v.H, g: 18, gc: 24, m: 0.55 }), figure: figLiveQuake,
  drag: { shake: (x) => ({ kh: quakeShake(x) }), top: (x, y) => ({ H: quakeHeight(y) }) },
  stats: (v, r) => [['Push without shaking', `${n3(r.Pa)} kN/m`, 'shear'], ['Push while it shakes', `${n3(r.Pe)} kN/m`, 'moment'], ['Safety against sliding', n3(r.F)], ['Safety against overturning', n3(r.T)]],
  look: (v, r) => `The dry sand weighs 18 kN/m³. The concrete wall weighs 24 kN/m³ and is ${n3(0.6 * v.H)} m thick, 0.6 of its height. The friction factor below it is 0.55. ${v.kh === 0 ? `Without shaking, a wedge of sand on a plane of ${n3(r.a)}° pushes with ${n3(r.Pa)} kN on each meter, at one third of the height.` : `Shaking of ${v.kh.toFixed(2)} g adds a level force to everything that has weight. The wedge of sand pushes with ${n3(r.Pe)} kN on each meter instead of ${n3(r.Pa)} kN, because it is shaken too and slides on a flatter plane of ${n3(r.a)}°. The shaking of the wall itself adds ${n3(r.I)} kN on each meter. The added push of the sand is taken to act at 0.6 of the height, so the whole push acts ${n3(r.z)} m up.`} Water, vertical shaking and the soil in front of the wall are left out.`,
};

export const creep = {
  id: 'creep', name: 'Water that creeps below a dam', subject: 'HGE', topic: 'hge.fluid-flow-through-soil-mass',
  hint: 'Drag the tip of the sheet pile, or the end of the dam.',
  vars: { d: range('Sheet pile', 0.5, 9, 0.1, 'm'), b: range('Base of the dam', 8, 30, 0.5, 'm'), h: range('Depth of the water', 1, 5, 0.1, 'm'), C: range('Ratio the soil needs', 3, 8.5, 0.5, '') },
  start: { d: 4, b: 18, h: 3, C: 7 },
  solve: (v) => laneCreep(v), figure: figLiveCreep,
  drag: { pile: (x, y) => ({ d: creepPile(y) }), base: (x) => ({ b: creepBase(x) }) },
  stats: (v, r) => [['The way counts as', `${n3(r.W)} m`, 'moment'], ['Ratio to the water depth', `${n3(r.R)}`], ['Deepest safe water', `${n3(r.hm)} m`, 'shear'], ['Sheet pile it needs', r.dn > 0 ? `${n3(r.dn)} m` : 'none']],
  look: (v, r) => `There is no water below the dam. Water seeps along the dam where it touches the soil: down the sheet pile, up its other side and along the base. If this way is too short, the water comes out so fast that it carries sand along and digs a pipe below the dam. In Lane’s rule the upright parts count whole and the level parts one third, because soil may settle away from a flat base. So the way counts as 2(${v.d.toFixed(1)}) + ${n3(v.b)}/3 = ${n3(r.W)} m. One meter of sheet pile is worth as much as 6 m of base. Usual ratios are about 8.5 for very fine sand, 7 for fine sand, 5 for coarse sand and 3 for soft clay.`,
};

export const dive = {
  id: 'dive', name: 'Light from under water', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the dot on the surface to tilt the ray, or drag the lamp up and down.',
  vars: { q: range('Angle of the ray to the upright', 0, 70, 1, '°'), h: range('Depth of the lamp', 1, 4, 0.1, 'm') },
  start: { q: 35, h: 2.5 },
  solve: (v) => waterRay({ ...v, n: 1.33 }), figure: figLiveDive,
  drag: { hit: (x, y, v) => ({ q: diveAngle(x, v) }), lamp: (x, y) => ({ h: diveDepth(y) }) },
  stats: (v, r) => [['Angle in the air', r.out ? `${n3(r.t)}°` : 'none leaves', 'moment'], ['Limit in the water', `${n3(r.qc)}°`], ['Light sent back', `${n3(r.R)}%`, 'shear'], ['Bright circle', `${n3(r.D)} m wide`]],
  look: (v, r) => `Light is slower in water, by the factor 1.33. So a ray bends away from the upright when it leaves: the sine of its angle in the air is 1.33 times the sine in the water. At ${n3(r.qc)}° in the water the ray in the air would lie flat on the surface. Beyond that all light stays in the water, and the surface works like a mirror. Glass fibers carry light for many kilometers in the same way. From above, the lamp lights a circle ${n3(r.D)} m wide, and the circle grows with the depth. Close to the limit much light is already sent back. Waves on the surface are left out.`,
};

export const blocks = {
  id: 'blocks', name: 'Routes on a street grid', subject: 'MSTE', topic: 'mste.engineering-data-analysis',
  hint: 'Drag the store to another corner.',
  vars: { a: range('Store: blocks east', 0, 7, 1, ''), b: range('Store: blocks north', 0, 5, 1, '') },
  start: { a: 3, b: 2 },
  solve: (v) => { const [W, H] = [7, 5]; const at = (a, b) => gridRoutes({ a, b, W, H }); return { ...at(v.a, v.b), W, H, all: [...Array(W + 1)].map((_, i) => [...Array(H + 1)].map((__, j) => at(i, j).P)) }; }, figure: figLiveBlocks,
  drag: { store: (x, y) => ({ a: blockEast(x), b: blockNorth(y) }) },
  stats: (v, r) => [['Routes past the store', `${r.n1 * r.n2}`, 'moment'], ['All shortest routes', `${r.N}`], ['Chance to pass the store', `${n3(r.P)}%`], ['Routes to the store', `${r.n1}`, 'shear']],
  look: (v, r) => `A truck drives from the yard to the site, ${r.W} blocks east and ${r.H} blocks north, and never goes back. Each shortest route is a row of ${r.W + r.H} moves, of which ${r.W} go east, so there are C(${r.W + r.H}, ${r.W}) = ${r.N} of them. There are ${r.n1} ways to the store, ${v.a} east and ${v.b} north of the yard, and ${r.n2} from there to the site. The product is the number of routes that pass it. Larger dots mark corners that more routes pass. The dots are large along the straight way from yard to site and small near the other two ends of the grid. All routes are taken to be equally likely, which is not the same as tossing a coin at each corner.`,
};
