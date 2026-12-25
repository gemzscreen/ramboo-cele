// Live Figures added in v1.139.0: chain hoist, hole in a plate, bucket swung in a circle, crane foot on gravel, bouncing ball, lot made level with its own soil.
// The format of a definition is in figures.js.
import { chainHoist } from '../models/chainHoist.js';
import { holeStress } from '../models/holeStress.js';
import { swungBucket } from '../models/swungBucket.js';
import { cranePad } from '../models/cranePad.js';
import { bouncingBall } from '../models/bouncingBall.js';
import { levelledLot } from '../models/levelledLot.js';
import { figLiveChainHoist, smallWheel, figLivePlateHole, holeEdge, figLiveSwungBucket, bucketAngle, figLiveCranePad, gravelDepth, figLiveBounce, bounceTime, figLiveOwnLot, lotLevel } from '../figures/liveHoistsAndHoles.js';
import { n3, range } from './parts.js';

export const chainhoist = {
  id: 'chainhoist', name: 'Chain hoist with two wheels', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the edge of the small wheel. The closer the two wheels are in size, the easier the pull.',
  vars: { r: range('Radius of the small wheel', 60, 195, 5, 'mm'), R: range('Radius of the large wheel', 100, 200, 5, 'mm'), W: range('Load', 0.2, 3, 0.1, 't') },
  start: { r: 140, R: 150, W: 0.3 },
  tidy: (v) => (v.r <= v.R - 5 ? v : { ...v, r: v.R - 5 }),
  solve: (v) => { const m = chainHoist({ ...v, h: 1, F: 1 }); return { ...m, F: m.P / 0.4 }; }, figure: figLiveChainHoist,
  drag: { wheel: (x) => ({ r: smallWheel(x) }) },
  stats: (v, r) => [['Pull on the chain', `${n3(r.F)} N`, 'moment'], ['Pull without friction', `${n3(r.P)} N`], ['Chain pulled for 1 m of lift', `${n3(r.c)} m`, 'shear'], ['Weight over pull', n3((9810 * v.W) / r.F)]],
  look: (v, r) => `The two upper wheels are fixed together. In one turn the large wheel takes up 2πR of chain, and the small wheel gives back 2πr. The loop with the load gets shorter by the difference only, and the load rises by half of it. So the hand pulls ${n3(r.n)} m of chain for each meter of lift, and without friction the pull is the weight divided by ${n3(r.n)}. The chain rubs in the pockets of the wheels. An efficiency of 40% is used here, so the real pull is ${n3(r.F)} N. An efficiency below 50% has a good side: the load does not run down by itself when the hand lets go. If the wheels had the same size, the pull would be zero, but the load would not rise at all. The slack part of the chain is not drawn.`,
};

export const platehole = {
  id: 'platehole', name: 'Hole in a pulled plate', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the edge of the hole. Then raise the pull until the steel beside the hole yields.',
  vars: { d: range('Diameter of the hole', 5, 120, 1, 'mm'), b: range('Width of the plate', 60, 200, 5, 'mm'), P: range('Pull', 10, 400, 5, 'kN') },
  start: { d: 40, b: 150, P: 80 },
  tidy: (v) => { const top = Math.floor(0.7 * v.b); return v.d <= top ? v : { ...v, d: top }; },
  solve: (v) => { const K = 2 + (1 - v.d / v.b) ** 3; return { ...holeStress({ ...v, t: 10, K }), K }; }, figure: figLivePlateHole,
  drag: { edge: (x) => ({ d: holeEdge(x) }) },
  stats: (v, r) => [['Largest stress, beside the hole', `${n3(r.s)} MPa`, 'moment'], ['Mean stress beside the hole', `${n3(r.m)} MPa`, 'shear'], ['Largest over mean', n3(r.K)], ['Pull at first yielding', `${n3(r.Y)} kN`]],
  look: (v, r) => `The plate is 10 mm thick, and its steel yields at 248 MPa. The pull must flow around the hole, and it crowds at the two sides of it. The largest stress is ${n3(r.K)} times the mean stress of the steel that is left. For a very small hole this factor is 3, and it does not depend on the size of the hole. The formula used is K = 2 + (1 − d/b)³. The stresses follow Hooke’s law here. ${r.m > 248 ? `With 248 MPa over the whole section the plate carries ${n3(r.U)} kN, and the pull is larger.` : r.s > 248 ? `Real steel yields where the curve passes 248 MPa, and the stress there stays near 248 MPa. The rest of the section takes more, up to ${n3(r.U)} kN in all. So under a steady load, ductile steel evens this peak out.` : 'Up to first yielding nothing changes for good.'} Under a load that comes back millions of times, a crack can start at the side of the hole. The curve of the stress is a close estimate.`,
};

export const swungbucket = {
  id: 'swungbucket', name: 'Bucket swung in a circle', subject: 'HGE', topic: 'hge.relative-equilibrium-of-liquids',
  hint: 'Drag the bucket around the circle. Then make it slower.',
  vars: { q: range('Place of the bucket from the lowest point', 0, 355, 5, '°'), n: range('Speed', 20, 70, 1, 'rpm'), a: range('Water surface from the center', 0.6, 1.2, 0.05, 'm'), h: range('Depth of the water', 0.1, 0.35, 0.05, 'm') },
  start: { q: 60, n: 45, a: 0.8, h: 0.2 },
  solve: (v) => { const r = swungBucket(v); const c = Math.cos((v.q * Math.PI) / 180); return { ...r, here: r.s + 9.81 * v.h * c, stays: r.w * r.w * v.a + 9.81 * c >= 0, holds: v.n >= r.m }; }, figure: figLiveSwungBucket,
  drag: { bucket: (x, y) => ({ q: bucketAngle(x, y) }) },
  stats: (v, r) => [['Pressure on the bottom here', r.stays ? `${n3(r.here)} kPa` : 'the water falls', 'moment'], ['At the lowest point', `${n3(r.p)} kPa`, 'shear'], ['At the highest point', r.holds ? `${n3(r.q)} kPa` : 'the water falls'], ['Least speed', `${n3(r.m)} rpm`]],
  look: (v, r) => `To stay on the circle, the water needs an acceleration of ω²r toward the center. The bottom of the bucket gives it, so the pressure on the bottom gets a part from the turning, ρω²(R₂² − R₁²)/2 = ${n3(r.s)} kPa. The weight adds γh = ${n3(9.81 * v.h)} kPa at the lowest point and takes the same away at the highest. Between them only a part of the weight counts, γh cos θ. At the highest point gravity pulls the water down with 9.81 m/s². The water stays in when the circle needs at least this much at its surface: ω²(${n3(v.a)}) = ${n3(r.w * r.w * v.a)} m/s² now. The mass of the water does not matter. A washing machine and a concrete pipe spun in its form use the same push outward. The speed is taken as steady, and the bucket is narrow.${r.holds ? '' : ' The pressures shown are for a bucket that is still full.'}`,
};

export const cranepad = {
  id: 'cranepad', name: 'Crane foot on gravel', subject: 'HGE', topic: 'hge.stresses-in-soil-mass',
  hint: 'Drag the lower edge of the gravel down until the clay can carry the foot.',
  vars: { t: range('Thickness of the gravel', 0.1, 1.5, 0.05, 'm'), a: range('Side of the mat', 0.8, 2.4, 0.1, 'm'), P: range('Load of the foot', 150, 700, 10, 'kN'), q: range('Pressure that the clay can take', 30, 150, 5, 'kPa') },
  start: { t: 0.4, a: 1.6, P: 400, q: 80 },
  solve: (v) => { const r = cranePad({ ...v, q: Math.min(v.q, (0.9 * v.P) / (v.a * v.a)) }); const x = Math.max(0, Math.sqrt(v.P / v.q) - v.a); return { ...r, x, w: v.a + v.t, use: r.c / v.q }; }, figure: figLiveCranePad,
  drag: { gravel: (x, y) => ({ t: gravelDepth(y) }) },
  stats: (v, r) => [['Pressure on the clay', `${n3(r.c)} kPa`, 'moment'], ['Pressure under the mat', `${n3(r.p)} kPa`, 'shear'], ['Gravel needed', r.x > 0 ? `${n3(r.x)} m` : 'none'], ['Side of the square on the clay', `${n3(r.w)} m`]],
  look: (v, r) => `The mat spreads the load over ${n3(v.a)} m by ${n3(v.a)} m. In the gravel it spreads further, by half a meter on each side for each meter of depth. This is the 2:1 method, a simple estimate that is used for quick checks. On the clay the square has a side of ${n3(r.w)} m, and its area is ${n3((r.w / v.a) ** 2)} times the area of the mat. So the pressure falls from ${n3(r.p)} to ${n3(r.c)} kPa. Both the gravel and the size of the mat help, and a wide mat needs less gravel. The load of a crane foot is largest when the arm points over that foot. The pressure that the clay can take is meant on top of the weight of the gravel. The weight of the mat is left out. The clay can also be pushed out sideways, so a real check looks at its strength, at water and at old trenches near the foot.`,
};

export const bounce = {
  id: 'bounce', name: 'Bouncing ball', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the ball along the time. The number of hits has no end, but the way and the time do.',
  vars: { p: range('Part of the whole time', 0, 100, 1, '%'), H: range('First height', 1, 5, 0.1, 'm'), k: range('Share of the height after each hit', 40, 90, 1, '%') },
  start: { p: 45, H: 2, k: 70 },
  solve: (v) => {
    const { s } = bouncingBall(v); const q = v.k / 100; const e = Math.sqrt(q); const t1 = Math.sqrt((2 * v.H) / 9.81); const T = (t1 * (1 + e)) / (1 - e); const t = (T * v.p) / 100;
    if (v.p >= 100) return { s, T, t, way: s, hits: Infinity, y: 0, top: 0, t1, e, q };
    if (t < t1) { const f = (9.81 * t * t) / 2; return { s, T, t, way: f, hits: 0, y: v.H - f, top: v.H, t1, e, q }; }
    // Hit j comes at t1(1 + 2e(1 − eʲ⁻¹)/(1 − e)); j is the last hit up to t.
    const j = Math.max(1, Math.floor(1 + Math.log(1 - ((t / t1 - 1) * (1 - e)) / (2 * e)) / Math.log(e) + 1e-9)); const at = t1 * (1 + (2 * e * (1 - e ** (j - 1))) / (1 - e)); const top = v.H * q ** j; const half = t1 * e ** j; const u = t - at - half; const y = Math.max(0, top - (9.81 * u * u) / 2);
    return { s, T, t, way: v.H + (2 * v.H * q * (1 - q ** (j - 1))) / (1 - q) + (u < 0 ? y : 2 * top - y), hits: j, y, top, t1, e, q };
  }, figure: figLiveBounce,
  drag: { ball: (x) => ({ p: bounceTime(x) }) },
  stats: (v, r) => [['Way so far', `${n3(r.way)} m`, 'moment'], ['Whole way', `${n3(r.s)} m`, 'shear'], ['Hits so far', r.hits === Infinity ? 'no end' : `${r.hits}`], ['Time until it rests', `${n3(r.T)} s`]],
  look: (v, r) => `Each height is ${n3(r.q)} times the one before, so the heights form a geometric series. The ball falls ${n3(v.H)} m once, and it passes each later height twice, up and down. The sum is H(1 + r)/(1 − r) = ${n3(r.s)} m. The time also has a limit. Each jump takes √r = ${n3(r.e)} times as long as the one before, because the time goes with the root of the height. The sum of all times is ${n3(r.T)} s. In this model the ball makes hits without end in this time. A real ball soon only trembles and stops. With r = 1 the series has no sum, and the ball would jump forever. A test for sports floors works like this: a ball is dropped from a fixed height, and its rebound must reach a given share. The drag of the air is left out.`,
};

export const ownlot = {
  id: 'ownlot', name: 'Lot made level with its own soil', subject: 'MSTE', topic: 'mste.quantity-surveying',
  hint: 'Drag the new level up or down until the soil from the cut just fills the low part.',
  vars: { y: range('New level above the low end', 0.1, 3.9, 0.01, 'm'), D: range('Fall of the ground along the lot', 1, 4, 0.1, 'm'), s: range('Fill from one cubic meter of ground', 0.75, 1, 0.01, 'm³') },
  start: { y: 1.2, D: 2, s: 0.88 },
  tidy: (v) => { const top = Math.round((v.D - 0.1) * 50) / 50; return v.y <= top ? v : { ...v, y: top }; },
  solve: (v) => { const m = levelledLot({ L: 40, B: 20, D: v.D, s: v.s }); const x = v.D - v.y; const cut = (800 * x * x) / (2 * v.D); const fill = (800 * v.y * v.y) / (2 * v.D); const got = v.s * cut; return { x, cut, fill, got, rest: got - fill, best: v.D - m.x, V: m.V }; }, figure: figLiveOwnLot,
  drag: { level: (x, y) => ({ y: lotLevel(y) }) },
  stats: (v, r) => [['Soil to dig', `${n3(r.cut)} m³`, 'moment'], ['Fill needed', `${n3(r.fill)} m³`, 'shear'], ['Fill from the cut', `${n3(r.got)} m³`], ['Level that uses all the soil', `${n3(r.best)} m`]],
  look: (v, r) => `The lot is 40 m long and 20 m wide. The cut and the fill are wedges, and a wedge half as deep is also half as long, so the volumes go with the square of the depth. ${v.s < 1 ? `Loose soil takes more room on the truck, but after the roller has passed, 1 m³ of ground gives only ${n3(v.s)} m³ of fill. So the new level must be lower than the middle of the slope` : 'Here 1 m³ of ground gives 1 m³ of fill. So the new level is at the middle of the slope'}, at ${n3(r.best)} m above the low end, and ${n3(r.V)} m³ must be dug. ${Math.abs(r.rest) < 0.05 * r.fill ? 'The level is right now.' : r.rest > 0 ? 'The level is too low now, and soil is left over.' : 'The level is too high now, and soil is missing.'} Topsoil with roots is not good fill, so it is taken off first and kept for the garden. Fill settles, so a house is best placed on the cut side or on footings that reach the firm ground. Heights are drawn about four times larger than lengths.`,
};
