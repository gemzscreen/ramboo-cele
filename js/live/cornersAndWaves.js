// Live Figures added in v1.61.0: load near a corner, tendon bent twice, wedge, sewer partly full, water hammer and a matrix that turns vectors.
// The format of a definition is in figures.js.
import { cornerLoad } from '../models/cornerLoad.js';
import { doubleHarped } from '../models/doubleHarped.js';
import { wedgeLift } from '../models/wedgeLift.js';
import { partlyFullSewer } from '../models/partlyFullSewer.js';
import { waterHammer } from '../models/waterHammer.js';
import { hammerCycle } from '../models/hammerCycle.js';
import { eigenTurn } from '../models/eigenTurn.js';
import { figLiveCorner, loadPlace, figLiveTendon, bendPlace, figLiveWedge, wedgeAngle, figLiveSewer, waterDepth, figLiveHammer, waveTime, figLiveEigen, vectorAngle } from '../figures/liveCornersAndWaves.js';
import { n3, range } from './parts.js';

const minus = (s) => String(s).replace('-', '−');
// The farthest place is a whole slider step, so that settling twice changes nothing.
const inside = (x, side) => { const end = Math.floor(17 * side + 1e-9) / 50; return Math.min(end, Math.max(-end, x)); };

export const corner = {
  id: 'corner', name: 'Load near a corner', subject: 'PSAD', topic: 'psad.footings',
  hint: 'Drag the load over the footing. Keep it in the dashed diamond.',
  vars: { x: range('Load to the right of the center', -1.4, 1.4, 0.02, 'm'), y: range('Load above the center', -1.4, 1.4, 0.02, 'm'), P: range('Load', 200, 2000, 50, 'kN'), B: range('Width', 2, 4, 0.1, 'm'), L: range('Other side', 2, 4, 0.1, 'm') },
  start: { x: 0.3, y: 0.2, P: 1000, B: 4, L: 3 },
  tidy: (v) => ({ ...v, x: inside(v.x, v.B), y: inside(v.y, v.L) }),
  solve: cornerLoad, figure: figLiveCorner,
  drag: { load: (x, y) => loadPlace(x, y) },
  stats: (v, r) => [['Largest pressure', `${n3(r.max)} kPa`, 'moment'], ['Mean pressure', `${n3(r.mean)} kPa`], ['Smallest pressure', `${n3(r.min)} kPa`], ['Base that still presses', `${n3(r.part)}%`, 'shear']],
  look: (v, r) => `${r.lifts ? `The load is outside the diamond. Soil cannot pull, so part of the base lifts and the rest must carry everything: ${n3(r.max / r.mean)} times the mean pressure at the worst corner.` : `The load is inside the diamond, called the kern, so the whole base presses on the soil. The worst corner has ${n3(r.max / r.mean)} times the mean pressure.`} The diamond reaches B/6 from the center along one side and L/6 along the other, but much less on the diagonal. That is why moments both ways at the same time are dangerous.`,
};

export const tendon = {
  id: 'tendon', name: 'Tendon bent twice', subject: 'PSAD', topic: 'psad.prestressed-concrete-beams',
  hint: 'Drag the bend of the tendon.',
  vars: { a: range('Bend from the support', 2, 5.9, 0.1, 'm'), e: range('Below the centroid', 0, 330, 5, 'mm'), P: range('Prestress', 400, 2000, 50, 'kN'), w: range('Load', 8, 40, 1, 'kN/m') },
  start: { a: 4, e: 250, P: 1000, w: 24 },
  solve: (v) => doubleHarped({ ...v, L: 12, b: 350, h: 800, e: Math.max(v.e, 1e-6) }), figure: figLiveTendon,
  drag: { bend: (x, y) => bendPlace(x, y) },
  stats: (v, r) => [['Push at each bend', `${n3(r.U)} kN`, 'shear'], ['Moment at midspan', `${minus(n3(r.M))} kN·m`, 'moment'], ['Top fiber', `${minus(n3(r.top))} MPa`], ['Bottom fiber', `${minus(n3(r.fa - r.fb))} MPa`]],
  look: (v, r) => `The tendon wants to be straight, so it pushes the beam up at each bend, like two hidden props. ${r.fa - r.fb < 0 ? 'The bottom fiber is in tension now. Drag the bend lower or add prestress.' : r.top < 0 ? 'The top fiber is in tension now, because the tendon is too strong for this load.' : 'Both fibers are in compression, so the section at midspan has no cracks.'} Stresses above zero are compression. A bend near the support gives a stronger push but does not change the moment at midspan, which depends only on the depth of the tendon there.`,
};

export const wedge = {
  id: 'wedge', name: 'Wedge under a load', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the thick end of the wedge up or down.',
  vars: { a: range('Angle of the wedge', 3, 28, 0.5, '°'), u: range('Coefficient of friction', 0.05, 0.6, 0.01, ''), W: range('Load', 5, 60, 5, 'kN') },
  start: { a: 10, u: 0.25, W: 20 },
  solve: wedgeLift, figure: figLiveWedge,
  drag: { slope: (x, y) => ({ a: wedgeAngle(y) }) },
  stats: (v, r) => [['Push to drive it in', `${n3(r.P)} kN`, 'shear'], [r.holds ? 'Pull to take it out' : 'Push to keep it in', `${n3(Math.abs(r.Q))} kN`, 'moment'], ['Friction angle', `${n3(r.f)}°`], ['Work that lifts the load', `${n3(r.eff)}%`]],
  look: (v, r) => `${r.holds ? 'The wedge stays where it is when you let go, because its angle is less than twice the friction angle.' : 'The wedge is steeper than twice the friction angle, so the load squeezes it out.'} Two faces rub, the floor and the slope, and so the limit is twice the friction angle, not once. ${r.eff < 50 ? 'More than half of the work is lost to friction. That is the price of a wedge that holds by itself.' : 'More than half of the work lifts the load, but such a wedge cannot be trusted to stay.'}`,
};

const sewerShare = (v) => { const full = partlyFullSewer({ ...v, y: v.D, n: 0.013 }); return (z) => { const s = partlyFullSewer({ ...v, y: z * v.D, n: 0.013 }); return { Q: s.Q / full.Q, V: s.V / full.V }; }; };
export const sewer = {
  id: 'sewer', name: 'Sewer partly full', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the water level up to the top.',
  vars: { y: range('Depth of the water', 0.02, 2, 0.01, 'm'), D: range('Diameter', 0.3, 2, 0.1, 'm'), S: range('Slope', 0.001, 0.02, 0.0005, '') },
  start: { y: 0.6, D: 1, S: 0.004 },
  tidy: (v) => ({ ...v, y: Math.min(v.y, v.D) }),
  solve: (v) => partlyFullSewer({ ...v, n: 0.013 }), figure: (v, r) => figLiveSewer(v, r, sewerShare(v)),
  drag: { water: (x, y, v) => ({ y: waterDepth(y, v) }) },
  stats: (v, r) => [['Flow', `${n3(1000 * r.Q)} L/s`, 'shear'], ['Speed', `${n3(r.V)} m/s`, 'moment'], ['Hydraulic radius', `${n3(r.R)} m`], ['Flow of the full sewer', `${n3(1000 * r.full)} L/s`]],
  look: (v, r) => `${v.y > 0.83 * v.D ? 'Near the top the wall that rubs grows faster than the area, so more water brings less speed.' : v.y > 0.45 * v.D ? 'Half full, the speed is the same as in the full sewer, because the hydraulic radius is D/4 in both.' : 'Shallow water rubs on much wall for its area, so it is slow and solids settle.'} The most water passes at 94% of the diameter, about 8% more than in the full sewer. The greatest speed comes at 81%. Manning’s n is 0.013 here. ${r.V < 0.6 ? 'Below 0.6 m/s a sewer does not clean itself.' : ''}`,
};

export const hammer = {
  id: 'hammer', name: 'Water hammer', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the point along the time line and follow the wave.',
  vars: { s: range('Lengths the wave has run', 0, 4, 0.02, ''), V: range('Velocity before', 0.5, 3, 0.1, 'm/s'), L: range('Pipe length', 100, 3000, 50, 'm'), t: range('Pipe wall', 5, 20, 1, 'mm') },
  start: { s: 0.6, V: 1.5, L: 1000, t: 10 },
  solve: (v) => hammerCycle({ a: waterHammer({ D: 500, t: v.t, V: v.V, L: v.L }).a, V: v.V, L: v.L, s: v.s }), figure: figLiveHammer,
  drag: { time: (x) => ({ s: waveTime(x) }) },
  stats: (v, r) => [['Rise of pressure', `${n3(r.p)} kPa`, 'moment'], ['As meters of water', `${n3(r.p / 9.81)} m`], ['Time since the valve shut', `${n3(r.t)} s`], ['Close it slower than', `${n3(2 * r.T)} s`, 'shear']],
  look: (v, r) => `${['The valve is shut. The water stops layer by layer, and each layer is squeezed. Behind the front the water is still and under high pressure.', 'The front reached the tank, which cannot hold such pressure. The water starts to run back into the tank, and the pressure drops to normal.', 'All the water runs back, but there is none behind it at the valve. The pressure falls below normal, and a real pipe may even be crushed or fill with vapor.', 'The tank pushes water into the pipe again. When this front reaches the valve, all starts over.'][r.leg]} The rise depends on the speed of the water and of the wave, not on the length of the pipe. The length only sets the time. Friction, left out here, makes each round weaker. The pipe is steel, 500 mm inside.`,
};

export const eigen = {
  id: 'eigen', name: 'Matrix that turns vectors', subject: 'MSTE', topic: 'mste.numerical-methods',
  hint: 'Drag the blue vector around until the matrix does not turn it.',
  vars: { q: range('Direction of the vector', -179, 180, 1, '°'), a: range('First entry a', -3, 3, 0.5, ''), b: range('Off the diagonal b', -1.5, 1.5, 0.5, ''), d: range('Last entry d', -3, 3, 0.5, '') },
  start: { q: 10, a: 2.5, b: 1, d: 1.5 },
  solve: eigenTurn, figure: figLiveEigen,
  drag: { vector: (x, y) => ({ q: vectorAngle(x, y) }) },
  stats: (v, r) => [['Larger eigenvalue', minus(n3(r.big)), 'moment'], ['Smaller eigenvalue', minus(n3(r.small))], ['Stretch of this vector', `${n3(r.size)} times`], ['Turn', `${minus(n3(r.turn))}°`, 'shear']],
  look: (v, r) => `The matrix with rows [${minus(v.a)}, ${minus(v.b)}] and [${minus(v.b)}, ${minus(v.d)}] changes the blue vector into the orange one. Along the two solid lines it only makes the vector longer or shorter. Those directions are the eigenvectors, and the stretch is the eigenvalue. ${r.small < 0 ? 'A negative eigenvalue flips the vector over.' : 'No vector gets longer than by the larger eigenvalue.'} The principal stresses in a beam and the ways a building sways are found in just this way.`,
};
