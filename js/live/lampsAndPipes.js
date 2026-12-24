// Live Figures added in v1.87.0: tank that wants to float, lens and its image, lamp for night work, wheel over a buried pipe, two beams that cross, winch and chain.
// The format of a definition is in figures.js.
import { tankAndTable } from '../models/tankAndTable.js';
import { lensImage } from '../models/lensImage.js';
import { lampReach } from '../models/lampReach.js';
import { wheelBeside } from '../models/wheelBeside.js';
import { crossedBeams } from '../models/crossedBeams.js';
import { chainWinch } from '../models/chainWinch.js';
import { figLiveSunk, sunkWater, sunkLedge, figLiveLens, lensMark, figLiveLamp, lampHeight, lampSpot, figLiveWheel, wheelPlace, pipeDepth, figLiveCross, crossSpan, figLiveWinch, winchLift } from '../figures/liveLampsAndPipes.js';
import { n3, range } from './parts.js';

export const sunk = {
  id: 'sunk', name: 'Buried tank that wants to float', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the water table up, or make the ledge wider.',
  vars: { w: range('Water table below the ground', 0, 3.5, 0.1, 'm'), p: range('Ledge around the base', 0, 1.2, 0.1, 'm'), W: range('Weight of the empty tank', 300, 900, 10, 'kN') },
  start: { w: 1.5, p: 0.2, W: 450 },
  solve: (v) => tankAndTable({ ...v, B: 4, L: 6, H: 3, t: 0.3, g: 17, gs: 19 }), figure: figLiveSunk,
  drag: { water: (x, y) => ({ w: sunkWater(y) }), ledge: (x) => ({ p: sunkLedge(x) }) },
  stats: (v, r) => [['Buoyant force', `${n3(r.U)} kN`, 'shear'], ['Tank and soil on the ledge', `${n3(r.hold)} kN`, 'moment'], ['Safety against floating', r.F === null ? 'no lift' : n3(r.F)], ['The soil on the ledge gives', `${n3(r.S)} kN`]],
  look: (v, r) => `The tank is 4 m by 6 m and 3 m deep, with a base slab 0.3 m thick. Water lifts it with the weight of the water that it pushes aside. ${r.U === 0 ? 'The water table does not reach above the base, so nothing lifts it.' : `Here that is ${n3(r.U / 9.81)} m³ of water.`} The soil weighs 17 kN/m³ above the water table and 19 below it. A wider ledge brings more soil to hold the tank down. Soil below the water table counts only with its weight under water, about half of its full weight. Friction in the soil is left out, which is on the safe side.`,
};

export const lens = {
  id: 'lens', name: 'Lens and its image', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the mark toward the lens and past the focal point.',
  vars: { d: range('Mark from the lens', 5, 80, 1, 'cm'), f: range('Focal length', 10, 25, 1, 'cm'), h: range('Height of the mark', 10, 30, 1, 'mm') },
  start: { d: 40, f: 15, h: 20 },
  solve: lensImage, figure: figLiveLens,
  drag: { mark: (x) => ({ d: lensMark(x) }) },
  stats: (v, r) => [['The image is', r.i === null ? 'nowhere' : `${n3(Math.abs(r.i))} cm ${r.i > 0 ? 'behind the lens' : 'in front of it'}`, 'moment'], ['Height of the image', r.M === null ? 'none' : `${n3(v.h * r.M)} mm`, 'shear'], ['Size against the mark', r.M === null ? 'none' : `${n3(r.M)} times`], ['Kind of image', r.i === null ? 'none' : r.i > 0 ? 'real, upside down' : 'virtual, upright']],
  look: (v, r) => `Two rays are enough to find the image. The ray that arrives level bends through the focal point, and the ray through the middle goes straight on. ${r.i === null ? 'The mark is exactly at the focal point. The rays leave side by side and never meet.' : r.i > 0 ? `They meet ${n3(r.i)} cm behind the lens, and a screen there shows a sharp image. At twice the focal length, ${2 * v.f} cm, the image is as large as the mark.` : 'The mark is inside the focal length, so the rays spread and never meet. An eye behind the lens sees them come from a larger mark. This is a magnifying glass.'}`,
};

export const lamp = {
  id: 'lamp', name: 'Lamp for night work', subject: 'MSTE', topic: 'mste.construction-occupational-safety-and-health',
  hint: 'Drag the lamp up the mast, or drag the worker away.',
  vars: { h: range('Height of the lamp', 2, 7, 0.1, 'm'), d: range('Worker from the mast', 0.5, 13, 0.1, 'm'), I: range('Strength of the lamp', 1000, 20000, 500, 'cd') },
  start: { h: 4, d: 6, I: 8000 },
  solve: (v) => lampReach({ ...v, E0: 50 }), figure: figLiveLamp,
  drag: { lamp: (x, y) => ({ h: lampHeight(y) }), spot: (x) => ({ d: lampSpot(x) }) },
  stats: (v, r) => [['Light at the feet of the worker', `${n3(r.E)} lux`, 'moment'], ['Light straight below the lamp', `${n3(r.E1)} lux`], ['50 lux reaches', r.reach > 0 ? `${n3(r.reach)} m` : 'nowhere', 'shear'], ['Best height for this worker', `${n3(r.best)} m`]],
  look: (v, r) => `The lamp sends the same light in every direction. Twice as far means a quarter of the light, and light that arrives at a slant is spread over more ground. A low lamp dazzles and leaves the far ground dark. A high lamp spreads its light more evenly but gives less below it. For one spot the best height is 0.71 times its distance from the mast, ${n3(r.best)} m here. The shaded band shows how the light on the ground falls off.`,
};

export const wheel = {
  id: 'wheel', name: 'Wheel over a buried pipe', subject: 'HGE', topic: 'hge.stresses-in-soil-mass',
  hint: 'Drag the wheel across, or drag the pipe deeper.',
  vars: { z: range('Soil above the pipe', 0.4, 3, 0.1, 'm'), x: range('Wheel from the pipe', -3, 3, 0.1, 'm'), W: range('Wheel load', 20, 100, 5, 'kN') },
  start: { z: 1, x: 1.5, W: 50 },
  solve: (v) => wheelBeside({ ...v, g: 18 }), figure: figLiveWheel,
  drag: { wheel: (x) => ({ x: wheelPlace(x) }), pipe: (x, y) => ({ z: pipeDepth(y) }) },
  stats: (v, r) => [['Pressure of the soil', `${n3(r.ps)} kPa`, 'shear'], ['Pressure of the wheel', `${n3(r.pw)} kPa`, 'moment'], ['Both together', `${n3(r.p)} kPa`], ['Best depth for this wheel', `${n3(r.best)} m`]],
  look: (v, r) => `The soil weighs 18 kN/m³, and the pressures are at the top of the pipe. The wheel is taken as a point load on the ground. Soil pressure grows in step with the depth. The pressure of a wheel straight above falls with the square of the depth. ${Math.abs(v.x) < 0.05 ? 'The wheel is straight above now, which is the worst place.' : `Straight above, this wheel would press with ${n3(r.over)} kPa instead of ${n3(r.pw)}.`} So a very shallow pipe suffers from the wheels and a very deep one from the soil. With the wheel above, the sum is least at ${n3(r.best)} m, where it is ${n3(r.least)} kPa.`,
};

export const cross = {
  id: 'cross', name: 'Two beams that cross', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the end of a beam to make it longer or shorter.',
  vars: { L1: range('Span of beam 1', 2, 8, 0.1, 'm'), L2: range('Span of beam 2', 2, 8, 0.1, 'm'), P: range('Load at the crossing', 10, 150, 5, 'kN') },
  start: { L1: 6, L2: 4, P: 60 },
  solve: (v) => crossedBeams({ ...v, I1: 80, I2: 80 }), figure: figLiveCross,
  drag: { one: (x) => ({ L1: crossSpan(x) }), two: (x) => ({ L2: crossSpan(x) }) },
  stats: (v, r) => [['Beam 1 carries', `${n3(r.P1)} kN`, 'shear'], ['Beam 2 carries', `${n3(r.P2)} kN`, 'moment'], ['Largest moments', `${n3(r.M1)} and ${n3(r.M2)} kN·m`], ['Both sink', `${n3(r.y)} mm`]],
  look: (v, r) => `The two steel beams have the same section (I = 80 × 10⁶ mm⁴) and touch at the middle, so both sink by the same amount there. The stiffness of a beam falls with the cube of its span. ${Math.abs(v.L1 - v.L2) < 0.05 ? 'The spans are equal, so each beam takes half.' : `Beam ${v.L1 > v.L2 ? 1 : 2} is ${n3(Math.max(v.L1, v.L2) / Math.min(v.L1, v.L2))} times as long, so it takes only ${n3((100 * Math.min(r.P1, r.P2)) / v.P)}% of the load.`} This is why a slab on four sides carries its load mostly the short way. The beams rest freely on their ends, with E = 200 GPa and a yield stress of 250 MPa. Their own weight is left out. The sag is drawn many times too large.`,
};

export const winch = {
  id: 'winch', name: 'Winch and a heavy chain', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the block up the shaft and watch the area grow.',
  vars: { h: range('Chain wound up', 1, 60, 1, 'm'), m: range('Mass of the block', 20, 400, 10, 'kg'), w: range('Mass of the chain', 1, 10, 0.5, 'kg/m') },
  start: { h: 20, m: 150, w: 4 },
  solve: (v) => { const a = { ...v, L: 60 }; const N = (h) => 9.81 * (v.m + v.w * (60 - h)); return { W: chainWinch(a).W, all: chainWinch({ ...a, h: 60 }).W, T0: N(0) / 1000, T: N(v.h) / 1000, block: (9.81 * v.m * v.h) / 1000 }; }, figure: figLiveWinch,
  drag: { block: (x, y) => ({ h: winchLift(y) }) },
  stats: (v, r) => [['Work done so far', `${n3(r.W)} kJ`, 'moment'], ['Pull on the winch now', `${n3(r.T)} kN`, 'shear'], ['Pull at the start', `${n3(r.T0)} kN`], ['Work for all 60 m', `${n3(r.all)} kJ`]],
  look: (v, r) => `At the start 60 m of chain hang in the shaft. Each metre that is wound up makes the hanging part lighter, so the pull falls along a straight line. The work is the area under this line, which is what an integral adds up. The block alone took ${n3(r.block)} kJ and the chain ${n3(r.W - r.block)} kJ so far. The first metres cost the most work. A steel rope of a deep mine can weigh more than its load. A counterweight balances the load, and a tail rope balances the rope.`,
};
