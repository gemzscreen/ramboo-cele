// Live Figures added in v1.115.0: elevator and counterweight, hook as a curved beam, city train, two basins in a row, ball in a hole, embankment on a clay seam.
// The format of a definition is in figures.js.
import { liftPair } from '../models/liftPair.js';
import { halfRing } from '../models/halfRing.js';
import { trainHop } from '../models/trainHop.js';
import { secondBasin } from '../models/secondBasin.js';
import { ballPlug } from '../models/ballPlug.js';
import { claySeam } from '../models/claySeam.js';
import { figLiveLift, liftLoad, liftWeight, figLiveHook, hookInner, hookOuter, figLiveTrain, trainTop, trainEnd, figLiveBasins, basinTime, basinFlow, figLivePlug, plugHole, plugWater, figLiveSeam, seamToe, seamCrest } from '../figures/liveRingsAndTrains.js';
import { n3, range } from './parts.js';

export const lift = {
  id: 'lift', name: 'Elevator and counterweight', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the load in the car up, or the counterweight down to make it heavier.',
  vars: { p: range('People and load', 0, 1200, 25, 'kg'), m: range('Counterweight', 800, 2000, 25, 'kg'), a: range('Acceleration, up is plus', -1.5, 1.5, 0.1, 'm/s²') },
  start: { p: 600, m: 1500, a: 0.8 },
  solve: (v) => liftPair({ m1: 1000 + v.p, m2: v.m, a: v.a, v: 2 }), figure: figLiveLift,
  drag: { load: (x, y) => ({ p: liftLoad(y) }), weight: (x, y) => ({ m: liftWeight(y) }) },
  stats: (v, r) => [['Rope force at the car', `${n3(r.T1)} kN`, 'moment'], ['Rope force at the counterweight', `${n3(r.T2)} kN`, 'shear'], ['Larger force over smaller', n3(r.k)], ['Power for 2 m/s up, steady', Math.abs(r.N) < 0.005 ? 'none' : r.N > 0 ? `${n3(r.N)} kW` : `${n3(-r.N)} kW to brake`]],
  look: (v, r) => `The empty car has a mass of 1000 kg, so the ropes on the left hold ${1000 + v.p} kg. ${v.a === 0 ? 'At a steady speed each side carries just its weight.' : `The car accelerates ${v.a > 0 ? 'upward' : 'downward'} at ${Math.abs(v.a).toFixed(1)} m/s². Its ropes then carry m(g ${v.a > 0 ? '+' : '−'} ${Math.abs(v.a).toFixed(1)}) = ${n3(r.T1)} kN. The counterweight moves the other way, so its side carries m(g ${v.a > 0 ? '−' : '+'} ${Math.abs(v.a).toFixed(1)}) = ${n3(r.T2)} kN.`} The motor turns only the wheel. Friction in the grooves of the wheel moves the ropes, and it can hold a difference only up to a certain ratio of the two forces, here taken as 1.9. A counterweight equal to the car with about half of its load keeps the difference small most of the time. The ropes, the wheel and friction in the bearings are left out.`,
};

export const hook = {
  id: 'hook', name: 'Hook as a curved beam', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the inner edge, or the outer edge to change the depth.',
  vars: { ri: range('Inner radius', 25, 120, 1, 'mm'), h: range('Depth of the section', 20, 100, 1, 'mm'), P: range('Pull', 1, 30, 1, 'kN') },
  start: { ri: 50, h: 60, P: 12 },
  solve: (v) => halfRing({ ...v, b: 30 }), figure: figLiveHook,
  drag: { inner: (x, y) => ({ ri: hookInner(x, y) }), outer: (x, y, v) => ({ h: hookOuter(x, v) }) },
  stats: (v, r) => [['Tension at the inner face', `${n3(r.si)} MPa`, 'moment'], ['Compression at the outer face', `${n3(r.so)} MPa`, 'shear'], ['Straight-beam formula, inside', `${n3(r.d + (6 * r.M) / (r.A * v.h))} MPa`], ['Neutral axis from the middle', `${n3(r.e)} mm`]],
  look: (v, r) => `The bar is 30 mm wide into the page. The largest stress is on the left, where the line of the pull is ${n3(r.R)} mm away from the middle of the bar. There the bar carries the pull and a moment of ${n3(r.M / 1e6)} kN·m that tries to open the ring. In a curved bar the fibers inside are shorter than those outside. The same turn of the section stretches a short fiber more, so the stress follows a curve and rises steeply toward the inside. The formula for straight beams gives a straight line, dashed in the small diagram, and is ${n3(100 * (1 - (r.d + (6 * r.M) / (r.A * v.h)) / r.si))}% too low at the inner face. The more sharply the bar is bent for its depth, the larger this error.`,
};

export const train = {
  id: 'train', name: 'City train between stations', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the top speed up, or the arrival to the right.',
  vars: { d: range('Distance', 0.4, 3, 0.1, 'km'), V: range('Top speed', 40, 100, 5, 'km/h'), a: range('Speeding up', 0.6, 1.3, 0.1, 'm/s²') },
  start: { d: 1.5, V: 70, a: 1 },
  solve: (v) => trainHop({ ...v, b: 1, w: 30 }), figure: figLiveTrain,
  drag: { top: (x, y) => ({ V: trainTop(y) }), end: (x, y, v) => ({ d: trainEnd(x, v) }) },
  stats: (v, r) => [['Time of the ride', `${n3(r.run)} s`, 'shear'], ['Mean speed with the stop', `${n3(r.Vm)} km/h`, 'moment'], ['Highest speed reached', `${n3(3.6 * r.u)} km/h`], ['Time lost by the stop', `${n3(r.lost)} s`]],
  look: (v, r) => `The blue area below the line is the distance, ${v.d.toFixed(1)} km. The train speeds up at ${v.a.toFixed(1)} m/s², brakes at 1.0 m/s² and stands 30 s in the station. ${r.full ? `It runs at ${v.V} km/h for ${n3(r.t2 - r.t1)} s.` : `The stations are too close: it must brake before it reaches ${v.V} km/h, and the line forms a triangle.`} Compared with a train that passes at ${v.V} km/h without a stop, it loses ${n3(r.lost)} s, the 30 s in the station included. That is why a line with many stations is slow, however fast its trains are. Drag the top speed up and watch how little the mean speed gains on a short distance.`,
};

export const basins = {
  id: 'basins', name: 'Salt in two basins', subject: 'MSTE', topic: 'mste.differential-equations',
  hint: 'Drag the time, or the peak of the second basin for another flow.',
  vars: { t: range('Time', 0, 12, 0.1, 'h'), Q: range('Flow', 10, 60, 1, 'm³/h'), M: range('Salt at the start', 50, 200, 10, 'kg') },
  start: { t: 3, Q: 30, M: 150 },
  solve: (v) => secondBasin({ ...v, V: 120, t: Math.max(v.t, 1e-9) }), figure: figLiveBasins,
  drag: { time: (x) => ({ t: basinTime(x) }), peak: (x) => ({ Q: basinFlow(x) }) },
  stats: (v, r) => [['Salt in the first basin', `${n3(r.m1)} kg`, 'moment'], ['Salt in the second basin', `${n3(r.m2)} kg`, 'shear'], ['Salt that has left', `${n3(Math.max(0, v.M - r.m1 - r.m2))} kg`], ['Second basin peaks after', `${n3(r.tm)} h`]],
  look: (v, r) => `Each basin holds 120 m³ and stays full and well mixed. All ${v.M} kg of salt start in the first one, and ${v.Q} m³ of clean water enter it every hour. The same flow passes on to the second basin and out. The first basin loses salt in proportion to what it still has, so its curve falls like e^−kt with k = ${v.Q}/120 = ${n3(v.Q / 120)} per hour. The second one gains what the first one loses and loses salt itself. While it holds less than the first, it gains. The two curves cross exactly where the second is at its peak, after 1/k = ${n3(r.tm)} h. The height of this peak is always 1/e, or 37%, of the salt at the start, whatever the flow.`,
};

export const plug = {
  id: 'plug', name: 'Ball in a hole', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the edge of the hole, or the water level.',
  vars: { d: range('Hole', 150, 540, 10, 'mm'), H: range('Water above the floor', 0.7, 2.2, 0.05, 'm'), s: range('Specific gravity of the ball', 0.2, 2.5, 0.1, '') },
  start: { d: 360, H: 1.5, s: 0.8 },
  solve: (v) => ballPlug({ ...v, D: 600 }), figure: figLivePlug,
  drag: { hole: (x) => ({ d: plugHole(x) }), water: (x, y) => ({ H: plugWater(y) }) },
  stats: (v, r) => [['Push of the water', r.F >= 0 ? `${n3(r.F / 1000)} kN down` : `${n3(-r.F / 1000)} kN up`, r.F >= 0 ? 'moment' : 'shear'], ['Weight of the ball', `${n3(r.W / 1000)} kN`], ['Pull that lifts it', r.P > 0 ? `${n3(r.P / 1000)} kN` : 'none, it floats up'], ['Ball above the floor', `${n3(r.V)} L`]],
  look: (v, r) => `The ball is 600 mm wide, and the air below the floor cannot push it up. ${r.F >= 0 ? `The hole takes away so much upward pressure that the water presses the ball down with ${n3(r.F / 1000)} kN.` : `Enough of the ball still feels the water from below, so the water lifts it with ${n3(-r.F / 1000)} kN.`} To see why, add the missing pressure: with water below the floor too, the part above the floor would be lifted by γV = ${n3((9.81 * r.V) / 1000)} kN. With air below the floor, the pressure γH on the area of the hole is missing, ${n3((r.F + 9.81 * r.V) / 1000)} kN. The difference is the push of the water. More water always holds the ball down more firmly, because only the second part grows with the depth.`,
};

export const seam = {
  id: 'seam', name: 'Embankment on a clay seam', subject: 'HGE', topic: 'hge.slope-stability',
  hint: 'Drag the toe outward, or the crest up.',
  vars: { n: range('Slope, meters out for 1 m down', 1, 4, 0.1, 'm'), H: range('Height', 4, 9, 0.1, 'm'), c: range('Strength of the seam', 5, 40, 1, 'kPa') },
  start: { n: 2, H: 6, c: 15 },
  solve: (v) => claySeam({ ...v, g: 18, q: 32, F: 1.5 }), figure: figLiveSeam,
  drag: { toe: (x, y, v) => ({ n: seamToe(x, v) }), crest: (x, y) => ({ H: seamCrest(y) }) },
  stats: (v, r) => [['Safety against sliding', n3(r.FS), 'moment'], ['Push of the fill', `${n3(r.Pa)} kN per m`], ['Hold of the seam', `${n3(r.R)} kN per m`, 'shear'], ['Slope for 1.5 on the seam', `1 to ${n3(r.nn)}`]],
  look: (v, r) => `The sand fill weighs 18 kN/m³ and has a friction angle of 32°. Below it lies a thin, soft seam of clay. The part under the slope can slide outward on this seam as one block. The sand behind the edge of the crest pushes it with ½K<sub>a</sub>γH² = ${n3(r.Pa)} kN on each meter of the embankment. The seam holds it with its strength times its length, ${v.c}(${n3(v.n * v.H)}) = ${n3(r.R)} kN. For a higher fill the push grows with the square of the height, but the length of the seam only with the height itself. So the safety drops in proportion to the height, and it grows with a flatter slope. The push is taken as level, and there is no traffic on the crest.`,
};
