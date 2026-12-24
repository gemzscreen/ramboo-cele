// Live Figures added in v1.123.0: lifting tongs, thick pipe, frame on two hinges, oxygen in a river, canal bend, plate that hangs in a jet.
// The format of a definition is in figures.js.
import { liftingTongs } from '../models/liftingTongs.js';
import { thickPipe } from '../models/thickPipe.js';
import { hingedPortal } from '../models/hingedPortal.js';
import { riverSag } from '../models/riverSag.js';
import { canalBend } from '../models/canalBend.js';
import { hangingPlate } from '../models/hangingPlate.js';
import { figLiveTongs, tongsHook, tongsJaw, figLiveThick, thickInside, thickWall, figLivePortal, portalKnee, figLiveOxygen, oxygenTime, figLiveBendflow, bendRadius, figLiveFlap, flapJet } from '../figures/liveTongsAndRivers.js';
import { n3, range } from './parts.js';

export const tongs = {
  id: 'tongs', name: 'Lifting tongs', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the hook up or down, or the jaws. Then change the friction.',
  vars: { q: range('Chains from the vertical', 20, 60, 1, '°'), d: range('Jaws below the pin', 0.3, 0.7, 0.01, 'm'), m: range('Friction of the jaws', 0.2, 0.8, 0.02, '') },
  start: { q: 50, d: 0.4, m: 0.7 },
  solve: (v) => { const r = liftingTongs({ W: 10, a: 0.3, c: 0.2, h: 0.4, d: v.d, q: v.q }); return { ...r, FS: v.m / r.mu }; }, figure: figLiveTongs,
  drag: { hook: (x, y) => ({ q: tongsHook(y) }), jaw: (x, y) => ({ d: tongsJaw(y) }) },
  stats: (v, r) => [['Pull in each chain', `${n3(r.T)} kN`, 'shear'], ['Push of each jaw', `${n3(r.N)} kN`, 'moment'], ['Friction needed', n3(r.mu)], ['Safety against slipping', n3(r.FS)]],
  look: (v, r) => `The block weighs 10 kN, and the weight of the tongs is left out. The upper ends of the arms are 0.3 m from the center line and 0.4 m above the pin, and the jaws are 0.2 m from the center line. Each jaw must hold 5 kN by friction. Moments about the pin of one arm give the push of the jaw: N(${v.d.toFixed(2)}) = 5(0.3 + 0.2) + ${n3(r.H)}(0.4), where ${n3(r.H)} kN is the side pull of the chain. Flatter chains pull harder to the side and press the jaws harder, but the chains themselves carry more. Long lower arms make the grip weaker. The weight cancels out of the friction needed, W/(2N) = ${n3(r.mu)}. A heavier block is gripped harder in the same proportion.`,
};

export const thick = {
  id: 'thick', name: 'Thick pipe under pressure', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the outer edge to change the wall, or the inner edge to change the bore.',
  vars: { t: range('Wall', 5, 60, 1, 'mm'), di: range('Inside diameter', 40, 120, 2, 'mm'), p: range('Pressure', 10, 80, 1, 'MPa') },
  start: { t: 30, di: 100, p: 40 },
  solve: (v) => { const r = thickPipe({ ...v, S: 1000 }); return { ...r, mean: (v.p * r.a) / v.t, Y: r.si + v.p }; }, figure: figLiveThick,
  drag: { bore: (x) => ({ di: thickInside(x) }), wall: (x, y, v) => ({ t: thickWall(x, v) }) },
  stats: (v, r) => [['Hoop stress at the inside', `${n3(r.si)} MPa`, 'moment'], ['Hoop stress at the outside', `${n3(r.so)} MPa`, 'shear'], ['Average, pr/t', `${n3(r.mean)} MPa`], ['Inside over average', n3(r.si / r.mean)]],
  look: (v, r) => `The curve shows the hoop stress through the wall, from the inside to the outside. By Lamé it is [pr<sub>i</sub>²/(r<sub>o</sub>² − r<sub>i</sub>²)](1 + r<sub>o</sub>²/r²). The dashed line is the average pr<sub>i</sub>/t, which the thin-wall formula gives. Both have the same area, because the wall must balance the pressure on the bore. ${v.t / r.a <= 0.1 ? 'The wall is not thicker than a tenth of the inside radius, so the two are close.' : `The wall is ${n3(v.t / r.a)} times the inside radius, so the two differ.`} The stress at the outside is always lower than at the inside by the pressure, ${v.p} MPa. At the inside the wall is pulled around the pipe and pressed by the water at the same time, so the two are added for the check against yielding. However thick the wall is, the inside stress never falls below the pressure. So a thicker wall alone does not help at very high pressures. Stronger steel is used, or one pipe is shrunk over another.`,
};

export const portal = {
  id: 'portal', name: 'Frame on two hinges', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the right knee to change the span and the height. Then make the beam stiffer.',
  vars: { L: range('Span', 6, 15, 0.5, 'm'), h: range('Height', 3, 6, 0.5, 'm'), q: range('I of the beam over I of a column', 0.5, 4, 0.1, '') },
  start: { L: 12, h: 4, q: 2 },
  solve: (v) => hingedPortal({ ...v, w: 20 }), figure: figLivePortal,
  drag: { knee: (x, y) => portalKnee(x, y) },
  stats: (v, r) => [['Thrust at each hinge', `${n3(r.H)} kN`], ['Moment at the knees', `${n3(r.Mk)} kN·m`, 'moment'], ['Moment in the middle', `${n3(r.Mm)} kN·m`, 'shear'], ['Zero moment from the column', `${n3(r.x)} m`]],
  look: (v, r) => `The beam carries 20 kN/m over its full length, and the feet cannot move apart. The knees and the middle of the beam share the moment of a simple beam: ${n3(r.Mk)} + ${n3(r.Mm)} = wL²/8 = ${n3((20 * v.L * v.L) / 8)} kN·m. How they share it depends on k = (I<sub>beam</sub>/I<sub>column</sub>)(h/L) = ${n3(r.k)}. Stiff columns hold the ends of the beam firmly and draw moment to the knees. A stiff beam on slender columns works almost like a simple beam. The hinges push the feet inward with H = M/h, so the ground or a tie must take ${n3(r.H)} kN. The moment is drawn on the side that is in tension. It is zero at the hinges and at two points of the beam, where a splice has little moment to carry, but it must still carry the shear. These points move if the load changes.`,
};

export const oxygen = {
  id: 'oxygen', name: 'Oxygen in a river below an outlet', subject: 'MSTE', topic: 'mste.differential-equations',
  hint: 'Drag the marker down the river. Then change how much sewage goes in.',
  vars: { t: range('Time of travel', 0, 12, 0.1, 'days'), L0: range('Oxygen demand at the outlet', 5, 40, 1, 'mg/L'), k2: range('Uptake from the air', 0.35, 1.2, 0.05, '/day') },
  start: { t: 1, L0: 12, k2: 0.6 },
  solve: (v) => { const r = riverSag({ k1: 0.3, k2: v.k2, L0: v.L0, D0: 1, t: v.t }); return { ...r, O: 8 - r.D, Oc: 8 - r.Dc }; }, figure: figLiveOxygen,
  drag: { point: (x) => ({ t: oxygenTime(x) }) },
  stats: (v, r) => [['Oxygen at the marker', r.O > 0 ? `${n3(r.O)} mg/L` : 'none', 'shear'], ['Lowest oxygen', r.Oc > 0 ? `${n3(r.Oc)} mg/L` : 'none', 'moment'], [r.Oc > 0 ? 'Lowest after' : 'Lowest by the equation after', `${n3(r.tc)} days`], ['Demand left at the marker', `${n3(r.B)} mg/L`]],
  look: (v, r) => `Clean water holds about 8 mg/L of oxygen when it is warm. At the outlet 1 mg/L is missing already. Bacteria eat the sewage and use up oxygen. Each day they use it at a rate of k₁ = 0.3 times the demand L that is left. The air gives new oxygen in proportion to what is missing. The lack D follows dD/dt = k₁L₀e<sup>−k₁t</sup> − k₂D. At first the bacteria win and the oxygen falls. ${r.Oc > 0 ? `After ${n3(r.tc)} days both are equal, and then the river recovers. Without any sewage the oxygen would rise along the dashed curve.` : `The equation has its lowest point after ${n3(r.tc)} days, but it gives less than zero oxygen there, so it does not hold on that reach. The water there has no oxygen and begins to smell. Farther down the river recovers, and the values there are only approximate.`} A fast, shallow river takes up oxygen quickly and has a large k₂. A deep, slow one has a small k₂.`,
};

export const bendflow = {
  id: 'bendflow', name: 'Water in a canal bend', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the bend to a smaller or a larger radius. Then change the velocity.',
  vars: { R: range('Radius of the bend', 8, 30, 0.5, 'm'), V: range('Velocity', 0.5, 5, 0.1, 'm/s') },
  start: { R: 14, V: 2.4 },
  solve: (v) => { const r = canalBend({ Q: v.V * 6, b: 4, y: 1.5, R: v.R, F: 0.3, D: 100 }); return { ...r, out: 1.5 + r.d / 2, push: (v.V * v.V * 6) / v.R }; }, figure: figLiveBendflow,
  drag: { bend: (x) => ({ R: bendRadius(x) }) },
  stats: (v, r) => [['Difference of level', `${n3(1000 * r.d)} mm`, 'moment'], ['Depth at the outside wall', `${n3(r.out)} m`, 'shear'], ['Froude number', n3(r.Fr)], ['Side push on each meter of canal', `${n3(r.push)} kN`]],
  look: (v, r) => `The canal is 4 m wide and 1.5 m deep on average, and its walls are 2 m high. The water would like to run straight on. The outside wall must push it around the bend, and for this the water has to stand higher there. The surface tilts by V²/(gR), which is ${n3(250 * r.d)} mm for each meter of width. Over the width this gives V²b/(gR) = ${n3(1000 * r.d)} mm. The velocity counts with its square, so twice the velocity gives four times the difference of level. In a flood this comes on top of the higher mean level. The formula assumes the same velocity everywhere, R to the center line and slow flow, with a Froude number below 1. ${+r.Fr.toPrecision(3) >= 1 ? 'The flow is fast now, so slanting waves from the walls add to this rise.' : 'The heights in the cross-section are drawn larger than the width.'}`,
};

export const flap = {
  id: 'flap', name: 'Plate that hangs in a jet', subject: 'HGE', topic: 'hge.hydrodynamics',
  hint: 'Drag the nozzle up or down. Then change the speed of the jet and the weight of the plate.',
  vars: { y: range('Jet below the hinge', 0.3, 0.7, 0.01, 'm'), V: range('Speed of the jet', 2, 12, 0.1, 'm/s'), W: range('Weight of the plate', 200, 800, 10, 'N') },
  start: { y: 0.6, V: 9, W: 250 },
  solve: (v) => { const r = hangingPlate({ d: 30, L: 1.2, ...v }); return { ...r, Fn: r.F * Math.cos((r.q * Math.PI) / 180) }; }, figure: figLiveFlap,
  drag: { jet: (x, y) => ({ y: flapJet(y) }) },
  stats: (v, r) => [['Angle from the vertical', `${n3(r.q)}°`, 'moment'], ['Force on the plate at rest', `${n3(r.Fn)} N`, 'shear'], ['Force if it were upright', `${n3(r.F)} N`], ['To hold it upright at the edge', `${n3(r.P)} N`]],
  look: (v, r) => `The jet is round, 30 mm thick, and stays level. The plate is 1.2 m long, and the water leaves along it without friction. The force of the jet comes from the change of its momentum, ρAV² = ${n3(r.F)} N on an upright plate. On a tilted plate only the part at right angles to it counts, ρAV² cos θ = ${n3(r.Fn)} N. But the jet then strikes farther along the plate, at y/cos θ = ${n3(v.y / Math.cos((r.q * Math.PI) / 180))} m from the hinge. The two effects cancel, so the moment about the hinge stays ρAV²y = ${n3(r.F * v.y)} N·m. The weight gives W(L/2) sin θ, which grows as the plate swings out. The plate rests where the two are equal: sin θ = 2ρAV²y/(WL). The angle therefore shows the speed of the jet.`,
};
