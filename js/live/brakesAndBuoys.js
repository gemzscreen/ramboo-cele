// Live Figures added in v1.135.0: band brake, post on a spring, whirl over an outlet, buoy on a chain, horizontal lifeline, footbridge pushed in step.
// The format of a definition is in figures.js.
import { bandBrake } from '../models/bandBrake.js';
import { springPost } from '../models/springPost.js';
import { whirl } from '../models/whirl.js';
import { tideBuoy } from '../models/tideBuoy.js';
import { levelLifeline } from '../models/levelLifeline.js';
import { resonanceGrowth } from '../models/resonanceGrowth.js';
import { figLiveBrake, brakeBand, figLiveSpringPost, postLoad, figLiveWhirl, whirlPoint, figLiveBuoy, buoySea, figLiveLifeline, lifelineMiddle, figLiveInstep, instepTime } from '../figures/liveBrakesAndBuoys.js';
import { n3, range } from './parts.js';

export const brake = {
  id: 'brake', name: 'Band brake of a winch', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the end of the band around the drum. Then make the band oily: lower the friction factor.',
  vars: { W: range('Load on the rope', 2, 20, 0.5, 'kN'), mu: range('Friction factor', 0.1, 0.5, 0.01, ''), beta: range('Contact of the band', 120, 240, 5, '°') },
  start: { W: 6, mu: 0.3, beta: 200 },
  solve: (v) => bandBrake({ T: 150 * v.W, D: 400, beta: v.beta, mu: v.mu, a: 60, L: 600 }), figure: figLiveBrake,
  drag: { band: (x, y) => ({ beta: brakeBand(x, y) }) },
  stats: (v, r) => [['Push of the hand', `${n3(r.P)} N`, 'moment'], ['Pull at the loose end', `${n3(r.T2 / 1000)} kN`, 'shear'], ['Pull at the tight end', `${n3(r.T1 / 1000)} kN`], ['Tight end over loose end', n3(r.k)]],
  look: (v, r) => `The rope winds on a radius of 150 mm, and the band holds a drum of 400 mm in diameter. The load tries to turn the drum clockwise. The drum drags the band along, so the loose end needs less pull than the tight end: T<sub>1</sub>/T<sub>2</sub> = e<sup>μβ</sup> = ${n3(r.k)}, with β in radians. Only the difference of the two pulls holds the drum, and it is ${n3(r.df / 1000)} kN here. The lever holds the loose end 60 mm from its pivot, and the hand pushes 600 mm from it, so the hand needs one tenth of T<sub>2</sub>. With the tight end on the lever, the hand would need ${n3(r.P2)} N. The band is just about to slip here. A load that is being lowered needs a larger push to stop it. Oil or water on the band lowers μ, and the push grows fast.`,
};

export const springpost = {
  id: 'springpost', name: 'Tall or short post on a spring', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the load up. Watch the lean of the post near the red line.',
  vars: { h: range('Height', 1.5, 4, 0.1, 'm'), k: range('Spring', 10, 60, 1, 'kN/m'), P: range('Load', 5, 150, 1, 'kN'), d0: range('Lean at the start', 2, 30, 1, 'mm') },
  start: { h: 2.5, k: 30, P: 35, d0: 10 },
  solve: (v) => { const Pc = Math.round(v.k * v.h * 1e6) / 1e6; if (v.P >= Pc) return { Pc, falls: true, D: Infinity }; const r = springPost(v); return { ...r, Pc, falls: false, D: v.d0 + r.d, grow: (v.d0 + r.d) / v.d0 }; }, figure: figLiveSpringPost,
  drag: { load: (x, y, v) => ({ P: postLoad(y, v) }) },
  stats: (v, r) => [['Load that topples it', `${n3(r.Pc)} kN`, 'moment'], ['Lean of the top', r.falls ? 'it falls' : `${n3(r.D)} mm`, 'shear'], ['Force in the spring', r.falls ? 'not enough' : `${n3(r.Fs)} kN`], ['Lean over lean at the start', r.falls ? 'no limit' : n3(r.grow)]],
  look: (v, r) => `The post is stiff and stands on a hinge. Only the spring at the top keeps it up. The load has a lever arm equal to the lean, and this moment P·Δ must be balanced by the spring force times the height. ${r.falls ? `The load is not smaller than kh = ${n3(r.Pc)} kN. Now each millimeter of lean gives at least as much moment from the load as from the spring, so nothing can stop the post.` : `The balance gives Δ = Δ₀/(1 − P/kh). At ${n3((100 * v.P) / r.Pc)}% of the toppling load the lean is ${n3(r.grow)} times the lean at the start.`} The toppling load kh does not depend on the lean at the start. But a post that leans more at the start moves more at every load. Columns in a frame act in the same way: the stiffness of the frame plays the part of the spring, and engineers call the extra moment the P-delta effect. The lean is drawn many times larger than it is.`,
};

export const vortex = {
  id: 'whirl', name: 'Whirl over an outlet', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the point on the water toward the middle. Then make the whirl faster.',
  vars: { V1: range('Speed at 1 m from the middle', 0.02, 0.4, 0.01, 'm/s'), d: range('Depth of the water', 0.9, 3, 0.1, 'm'), r2: range('Point from the middle', 50, 900, 10, 'mm') },
  start: { V1: 0.18, d: 1.6, r2: 150 },
  tidy: (v) => { const edge = (1000 * v.V1) / Math.sqrt(19.62 * v.d); return v.r2 >= edge ? v : { ...v, r2: 10 * Math.ceil(edge / 10) }; },
  solve: (v) => { const r = whirl({ r1: 1, ...v }); return { ...r, deep: (1000 * r.V2 * r.V2) / 19.62, part: (100 * r.core * r.core) / 200 ** 2 }; }, figure: figLiveWhirl,
  drag: { point: (x) => ({ r2: whirlPoint(x) }) },
  stats: (v, r) => [['Speed at the point', `${n3(r.V2)} m/s`, 'moment'], ['Water surface lower by', `${n3(r.deep)} mm`, 'shear'], ['Width of the air core', `${n3(r.core)} mm`], ['Part of the outlet filled with air', `${n3(r.part)}%`]],
  look: (v, r) => `Water moves in from all sides, and nothing pushes it around the axis. So its angular momentum stays the same, and speed times radius is ${n3(r.C)} m²/s everywhere. At half the radius the speed is twice as large, and the surface drops four times as much. Without friction the drop is V²/(2g) below the level far away. On the wall of the air core at the outlet the whole depth has become velocity head, √(2g(${n3(v.d)})) = ${n3(Math.sqrt(19.62 * v.d))} m/s. The outlet is 200 mm wide. Air in it takes the place of water, shakes the pump and makes noise. A plate over the outlet or a cross of walls stops the whirl. Deeper water makes the core thinner. A real whirl turns like a solid body very close to its axis, so its core is not so sharp. Only the speed around the axis is counted. The widths are drawn about 3.4 times larger than the depths.`,
};

export const buoy = {
  id: 'buoy', name: 'Buoy on a chain', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the sea level up. The chain becomes tight, and the buoy cannot rise any more.',
  vars: { u: range('Sea above the level at which the chain is tight', -1, 1.8, 0.05, 'm'), D: range('Diameter', 1.4, 2.6, 0.1, 'm'), m: range('Mass of the buoy', 1000, 6000, 100, 'kg') },
  start: { u: 0.5, D: 2, m: 3000 },
  tidy: (v) => { const top = 100 * Math.floor((1.8 * 1025 * Math.PI * v.D * v.D) / 400); return v.m <= top ? v : { ...v, m: top }; },
  solve: (v) => { const r = tideBuoy({ D: v.D, H: 2.4, m: v.m, t: 1, T: 40 }); const free = 2.4 - r.d; const down = Math.min(free, Math.max(0, v.u)); return { ...r, free, P: r.k * down, draft: r.d + down, dry: free - down }; }, figure: figLiveBuoy,
  drag: { sea: (x, y, v, r) => ({ u: buoySea(y, r) }) },
  stats: (v, r) => [['Pull in the chain', r.P > 0 ? `${n3(r.P)} kN` : 'none', 'moment'], ['Buoy under water', `${n3(r.draft)} m`, 'shear'], ['Buoy above the water', r.dry > 0.005 ? `${n3(r.dry)} m` : 'none'], ['Pull for each meter of rise, tight chain', `${n3(r.k)} kN`]],
  look: (v, r) => `The buoy is 2.4 m high and floats in sea water of 1025 kg/m³. While the chain is loose, the buoy pushes away its own mass of water and is ${n3(r.d)} m deep, however high the sea is. ${v.u <= 0 ? 'It goes up and down with the tide.' : `Now the chain is tight and holds it. The sea has come ${n3(v.u)} m higher since then.`} Each meter that goes under water with a tight chain adds ρgA = ${n3(r.k)} kN, and the chain must hold all of this, because the weight was already carried. When the whole buoy is under water, the pull stays at its largest value, ${n3(r.k * r.free)} kN. A wider buoy pulls harder. Waves add sudden pulls, so a real chain is made longer than the depth at the highest tide. The weight of the chain is left out, and ballast at the bottom keeps the buoy upright. The slider for the mass stops where 1.8 m of the buoy would be under water.`,
};

export const lifeline = {
  id: 'lifeline', name: 'Horizontal lifeline', subject: 'MSTE', topic: 'mste.construction-occupational-safety-and-health',
  hint: 'Drag the middle of the line up. A flat line pulls much harder on its posts.',
  vars: { s: range('Drop of the middle', 0.2, 2, 0.05, 'm'), L: range('Distance of the posts', 7, 16, 0.5, 'm'), F: range('Force of the lanyard', 3, 6, 0.1, 'kN') },
  start: { s: 0.6, L: 10, F: 4 },
  solve: (v) => { const r = levelLifeline(v); const H = (v.F * v.L) / (4 * v.s); return { ...r, H, M: 1.2 * H, ratio: r.T / v.F }; }, figure: figLiveLifeline,
  drag: { middle: (x, y) => ({ s: lifelineMiddle(y) }) },
  stats: (v, r) => [['Pull in the line', `${n3(r.T)} kN`, 'moment'], ['Pull over force of the lanyard', n3(r.ratio)], ['Level pull on a post', `${n3(r.H)} kN`, 'shear'], ['Moment at the foot of a post', `${n3(r.M)} kN·m`]],
  look: (v, r) => `A worker falls, and the lanyard stops the fall at the middle of the line. Only the upward parts of the two pulls can hold the force of ${n3(v.F)} kN: 2T(s/l) = F, where l = ${n3(r.l)} m is half of the line. The flatter the line, the larger the pull. Here T is ${n3(r.ratio)} times F. A drop twice as large halves the level part of the pull. A drop of zero would need a pull without limit, so no line can stay level under a load. The posts are 1.2 m high, and the level part of the pull bends them at the foot. But a larger drop also means a deeper fall, so the clear height below must be checked too. A shock absorber in the lanyard keeps F low. The drop is drawn about twice as large as it is.`,
};

export const instep = {
  id: 'instep', name: 'Footbridge pushed in step', subject: 'MSTE', topic: 'mste.differential-equations',
  hint: 'Drag the point along the time. Then add a little damping.',
  vars: { t: range('Time', 1, 40, 1, 's'), F: range('Push', 0.1, 1, 0.05, 'kN'), m: range('Mass of the bridge', 20, 60, 2, 't'), z: range('Damping', 0, 3, 0.1, '%') },
  start: { t: 20, F: 0.3, m: 40, z: 0 },
  solve: (v) => { const r = resonanceGrowth({ m: v.m, F: v.F, f: 2, t: v.t }); const c = v.z / 100; const grow = (t) => (c > 0 ? (r.s * (1 - Math.exp(-c * r.w * t))) / (2 * c) : (r.s * r.w * t) / 2); const A = grow(v.t); return { ...r, grow, A, acc: (A * r.w * r.w) / 1000, times: A / r.s, top: c > 0 ? r.s / (2 * c) : Infinity }; }, figure: figLiveInstep,
  drag: { time: (x) => ({ t: instepTime(x) }) },
  stats: (v, r) => [['Amplitude', `${n3(r.A)} mm`, 'moment'], ['Largest acceleration', `${n3(r.acc)} m/s²`, 'shear'], ['Amplitude over steady deflection', n3(r.times)], ['Amplitude after a very long time', r.top === Infinity ? 'no limit' : `${n3(r.top)} mm`]],
  look: (v, r) => `The bridge acts like a mass on a spring with a natural frequency of 2 Hz, and people walk with two steps in each second. Their push F sin ωt always comes at the right moment, like the push on a playground swing. ${v.z === 0 ? 'Without damping the amplitude is Ft/(2mω). It grows by the same amount in each second and has no limit.' : `Damping takes some energy out in each cycle. The amplitude comes closer and closer to F/(2ζk) = ${n3(r.top)} mm, which is ${n3(50 / v.z)} times the steady deflection.`} A push of the same size that does not change would move the bridge only ${n3(r.s)} mm. Real footbridges have a damping of about 0.5 to 1.5%. So designers keep the natural frequency away from about 1.6 to 2.4 Hz, or they hang a tuned mass under the deck. The wave is exact without damping and very close with small damping.`,
};
