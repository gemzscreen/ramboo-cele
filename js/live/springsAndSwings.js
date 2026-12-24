// Live Figures added in v1.127.0: curved bar, coil spring, elastic end connections, surge tank, slurry trench, swing fall.
// The format of a definition is in figures.js.
import { curvedBar } from '../models/curvedBar.js';
import { coilSpring } from '../models/coilSpring.js';
import { semiRigidBeam } from '../models/semiRigidBeam.js';
import { surgeTank } from '../models/surgeTank.js';
import { slurryTrench } from '../models/slurryTrench.js';
import { swingFall } from '../models/swingFall.js';
import { figLiveCurved, curvedInside, curvedOutside, figLiveCoil, coilSide, figLiveJoints, jointSpan, figLiveSurge, surgeWall, figLiveSlurry, slurryBottom, figLiveFall, fallPoint } from '../figures/liveSpringsAndSwings.js';
import { n3, range } from './parts.js';

export const curved = {
  id: 'curved', name: 'Strongly curved bar', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the inner edge or the outer edge of the ring. Watch the stress at the inside.',
  vars: { h: range('Depth of the bar', 20, 100, 1, 'mm'), ri: range('Inside radius', 20, 120, 1, 'mm'), P: range('Load', 2, 40, 1, 'kN') },
  start: { h: 60, ri: 50, P: 12 },
  solve: (v) => { const r = curvedBar({ ...v, b: 40 }); return { ...r, line: (1000 * v.P) / r.A + (6 * r.M) / (40 * v.h * v.h) }; }, figure: figLiveCurved,
  drag: { inside: (x, y, v) => ({ ri: curvedInside(x) }), outside: (x, y, v) => ({ h: curvedOutside(x, v) }) },
  stats: (v, r) => [['Tension at the inside', `${n3(r.si)} MPa`, 'moment'], ['Compression at the outside', `${n3(r.so)} MPa`, 'shear'], ['Inside by the straight-beam formula', `${n3(r.line)} MPa`], ['Neutral axis from the centroid', `${n3(r.e)} mm`]],
  look: (v, r) => `The bar is 40 mm wide. The load runs through the center of curvature, so the middle section carries P and the moment PR, with R = ${r.R} mm to the centroid. In a curved bar the inner fibers are shorter than the outer ones. The same movement stretches them more, so the stress follows a hyperbola and not a straight line. The neutral axis of bending moves toward the inside, to r<sub>n</sub> = h/ln(r<sub>o</sub>/r<sub>i</sub>) = ${n3(r.rn)} mm. The dashed line is the straight-beam formula. It gives ${n3(r.line)} MPa at the inside, and the true value is ${n3(r.si / r.line)} times as large. The sharper the curve, the larger the difference.`,
};

export const coil = {
  id: 'coil', name: 'Coil spring', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the side of the spring to change the coils. Then change the wire.',
  vars: { D: range('Mean diameter of the coils', 60, 140, 2, 'mm'), d: range('Wire', 8, 20, 0.5, 'mm'), P: range('Load', 100, 3000, 50, 'N') },
  start: { D: 100, d: 12, P: 1200 },
  solve: (v) => { const r = coilSpring({ ...v, n: 8, h: 100, G: 80 }); const gap = 240 - 8 * v.d; return { ...r, gap, left: gap - r.y, k: v.P / r.y }; }, figure: figLiveCoil,
  drag: { side: (x) => ({ D: coilSide(x) }) },
  stats: (v, r) => [['Shortening', r.left > 0 ? `${n3(r.y)} mm` : `${n3(r.gap)} mm, closed`, 'shear'], ['Shear stress in the wire', r.left > 0 ? `${n3(r.tau)} MPa` : 'coils touch', 'moment'], ['Stiffness', `${n3(r.k)} N/mm`], ['Coil over wire', n3(v.D / v.d)]],
  look: (v, r) => `The spring has 8 working coils, is 240 mm long without load, and G is 80 GPa. The load twists the wire with T = PD/2 at every point. The spring shortens because the long wire twists: y = 8PD³n/(Gd⁴). The wire counts with its fourth power, so a wire that is 19% thicker makes the spring twice as stiff. Coils that are 26% wider make it half as stiff. The stress is 8PD/(πd³), and the direct shear adds a factor of 1 + d/(2D) = ${n3(1 + v.d / (2 * v.D))}. ${r.left > 0 ? `The coils can still come ${n3(r.left)} mm closer before they touch.` : 'The load would shorten the spring by more than the space between its coils, so they touch and the formulas no longer hold.'} The curvature of the wire is left out. It makes the real stress at the inside of the coil higher, and this matters for fatigue.`,
};

export const joints = {
  id: 'joints', name: 'Beam with elastic connections', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Make the connections stiffer or softer. Drag the right end to change the span.',
  vars: { k: range('Stiffness of each connection', 2, 200, 1, 'MN·m/rad'), L: range('Span', 5, 12, 0.5, 'm'), w: range('Load', 5, 40, 1, 'kN/m') },
  start: { k: 30, L: 9, w: 24 },
  solve: (v) => { const r = semiRigidBeam({ ...v, I: 400 }); const M = Math.max(r.Me, r.Mm); return { ...r, M, s: M * 0.5625, lim: (1000 * v.L) / 360, part: (100 * r.Me) / r.F }; }, figure: figLiveJoints,
  drag: { end: (x) => ({ L: jointSpan(x) }) },
  stats: (v, r) => [['Moment at the ends', `${n3(r.Me)} kN·m`, 'moment'], ['Moment in the middle', `${n3(r.Mm)} kN·m`, 'shear'], ['Deflection', `${n3(r.y)} mm`], ['Share of the fixed-end moment', `${n3(r.part)}%`]],
  look: (v, r) => `The beam is 450 mm deep with I = 400 × 10⁶ mm⁴ and E = 200 GPa, between columns that do not turn. No real connection is a perfect pin or perfectly fixed. Each one turns in proportion to its moment. The end moment is (wL²/12)/[1 + 2EI/(kL)], where 2EI/(kL) = ${n3(r.q)} compares the beam with its connections. The end moment and the middle moment always add up to wL²/8 = ${n3((v.w * v.L * v.L) / 8)} kN·m. ${r.Me < r.Mm ? 'Stiffer connections would move moment from the middle to the ends.' : 'The ends now carry at least as much as the middle.'} The best use of the steel is when both are equal, which happens at 2EI/(kL) = 1/3. The deflection changes even more: a fixed beam sags only one fifth as much as a simple one.`,
};

export const surge = {
  id: 'surge', name: 'Surge tank', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the wall of the tank to make it wider. Then change the speed in the tunnel.',
  vars: { D: range('Diameter of the tank', 5, 15, 0.5, 'm'), V: range('Speed in the tunnel', 0.5, 3, 0.1, 'm/s'), L: range('Length of the tunnel', 300, 2000, 50, 'm') },
  start: { D: 10, V: 1.6, L: 1000 },
  solve: (v) => { const r = surgeTank({ L: v.L, Dt: 3, Ds: v.D, V: v.V, Z: 8 }); return { ...r, up: (v.V * 9) / (v.D * v.D) }; }, figure: figLiveSurge,
  drag: { wall: (x) => ({ D: surgeWall(x) }) },
  stats: (v, r) => [['Highest rise', `${n3(r.z)} m`, 'moment'], ['Time of one swing', `${n3(r.T)} s`, 'shear'], ['Speed of the rise at first', `${n3(r.up)} m/s`], ['Least diameter for 8 m', `${n3(r.Dn)} m`]],
  look: (v, r) => `The tunnel is 3 m in diameter, and the wall of the tank ends 8 m above the lake. When the plant stops, the water in the long tunnel keeps moving. It has nowhere to go but up into the tank. Its kinetic energy lifts the water by z = V(D<sub>t</sub>/D<sub>s</sub>)√(L/g) = ${n3(r.z)} m. Then the water flows back, and the level swings around that of the lake with a period of 2π(D<sub>s</sub>/D<sub>t</sub>)√(L/g). The level also falls as far below the lake, and the tunnel must stay under water then. A wide tank rises less but swings more slowly. Friction is left out, so the curve does not die out. In a real tunnel the first rise is smaller and every later swing is smaller still. Without the tank, the sudden stop would send a strong pressure wave through the whole tunnel.`,
};

export const slurry = {
  id: 'slurry', name: 'Trench held open by slurry', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag the bottom of the trench deeper. Then make the slurry heavier.',
  vars: { H: range('Depth', 3, 20, 0.5, 'm'), c: range('Undrained strength of the clay', 10, 60, 1, 'kPa'), gs: range('Slurry', 10, 12.5, 0.1, 'kN/m³') },
  start: { H: 12, c: 30, gs: 10.6 },
  solve: (v) => { const r = slurryTrench({ ...v, g: 17, F: 1.5 }); return { ...r, clay: (17 * v.H * v.H) / 2 - 2 * v.c * v.H, mud: (v.gs * v.H * v.H) / 2 }; }, figure: figLiveSlurry,
  drag: { bottom: (x, y) => ({ H: slurryBottom(y) }) },
  stats: (v, r) => [['Safety', n3(r.FS)], ['Push of the clay', r.clay > 0 ? `${n3(r.clay)} kN/m` : 'none', 'moment'], ['Push of the slurry', `${n3(r.mud)} kN/m`, 'shear'], ['Depth without slurry', `${n3(r.Hc)} m`]],
  look: (v, r) => `The clay weighs 17 kN/m³, and φ is zero. Its active pressure is γz − 2c, so it starts with −${2 * v.c} kPa at the top. An empty trench could stand to a depth of 4c/γ = ${n3(r.Hc)} m, and only for a short time. The slurry pushes back with γ<sub>s</sub>z from the surface down. The safety is 4c/[(γ − γ<sub>s</sub>)H]. It divides the strength of the clay, so it is not the ratio of the two pushes. ${+r.FS.toPrecision(3) >= 1.5 ? 'The slurry is heavy enough for a safety of 1.5.' : `For a safety of 1.5 the slurry would have to weigh ${n3(r.gn)} kN/m³.${r.gn > 12 ? ' Common slurry weighs only about 10.3 to 12 kN/m³, so a shallower trench is better.' : ''}`} The slurry must stay up to the top of the trench. If its level falls, the push is lost quickly. The clay is taken as able to carry the tension near the surface, and no load stands beside the trench.`,
};

export const fall = {
  id: 'fall', name: 'Swing of a worker on a lifeline', subject: 'MSTE', topic: 'mste.construction-occupational-safety-and-health',
  hint: 'Drag the worker away from the anchor. Then bring the floor closer.',
  vars: { x: range('Distance to the side', 0.2, 6, 0.1, 'm'), h: range('Anchor above the harness', 2, 7, 0.1, 'm'), f: range('Floor below the harness', 1.6, 4, 0.1, 'm') },
  start: { x: 3, h: 4, f: 3 },
  solve: (v) => { const r = swingFall({ h: v.h, x: v.x }); return { ...r, a: (Math.atan2(v.x, v.h) * 180) / Math.PI, left: v.f - 1.5 - r.y }; }, figure: figLiveFall,
  drag: { worker: (x, y) => fallPoint(x, y) },
  stats: (v, r) => [['Speed at the lowest point', r.left >= 0 ? `${n3(r.v)} m/s` : 'hits the floor', 'moment'], ['Drop', `${n3(r.y)} m`, 'shear'], ['Line from the vertical', `${n3(r.a)}°`], ['Space under the feet', r.left >= 0 ? `${n3(r.left)} m` : 'none']],
  look: (v, r) => `The line is tight and ${n3(r.L)} m long. A worker who slips cannot fall straight down but swings around the anchor. ${r.left >= 0 ? `At the lowest point the harness hangs ${n3(r.L)} m below the anchor, which is ${n3(r.y)} m lower than before. All of this height turns into speed: v = √(2gy) = ${n3(r.v)} m/s, the same as after a free fall of ${n3(r.y)} m.` : `Without the floor, the harness would drop ${n3(r.y)} m, to ${n3(r.L)} m below the anchor. The feet touch the floor after a drop of only ${n3(v.f - 1.5)} m, at v = √(2gy) = ${n3(Math.sqrt(19.62 * (v.f - 1.5)))} m/s.`} The feet are taken as 1.5 m below the harness. The lifeline does not stop this swing. The worker can hit a column or a wall at this speed. The drop grows roughly with the square of the distance to the side, so half the distance gives about a quarter of the drop. The stretch of the line is left out, and it would take away more of the space under the feet.`,
};
