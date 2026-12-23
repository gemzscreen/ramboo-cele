// Live Figures added in v1.41.0: cable with two loads, hauled block, sluice gate with a jump, settling jar,
// trapezoidal footing and tilted floating cylinder. The format of a definition is in figures.js.
import { cableTwoLoads } from '../models/cableTwoLoads.js';
import { haulInTime } from '../models/haulInTime.js';
import { gateAndJump } from '../models/gateAndJump.js';
import { settlingJar } from '../models/settlingJar.js';
import { footingPlan } from '../models/footingPlan.js';
import { tiltedLog } from '../models/tiltedLog.js';
import { figLiveCable, cablePlace, cableSag, figLiveHaul, HAUL_ROOM, haulTime, haulSlope, figLiveSluice, sluiceLevel, figLiveJar, sampleDepth, jarTime, figLivePlan, planPlace, figLiveLog, tiltAt } from '../figures/liveCablesAndGates.js';
import { n3, range } from './parts.js';

const tenth = (x) => Math.round(x * 10) / 10;

// The slider sets the deepest sag. The other point then hangs where the forces put it.
const solveCable = (v) => {
  const at = { a: v.b, b: v.c - v.b, c: 20 - v.c, P1: v.P1, P2: v.P2 }; const one = cableTwoLoads({ ...at, y1: 1 }); const yb = one.y2 > 1 ? v.f / one.y2 : v.f;
  const r = cableTwoLoads({ ...at, y1: yb }); return { ...r, yb, yc: r.y2, TM: Math.hypot(r.H, r.RA - v.P1) };
};
export const cable = {
  id: 'cable', name: 'Cable with two loads', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag either load along the span, or up and down.',
  vars: { f: range('Deepest sag', 1, 6, 0.1, 'm'), b: range('First load at', 1, 18, 0.1, 'm'), c: range('Second load at', 2, 19, 0.1, 'm'), P1: range('First load', 5, 80, 5, 'kN'), P2: range('Second load', 5, 80, 5, 'kN') },
  start: { f: 4, b: 6, c: 13, P1: 40, P2: 20 },
  tidy: (v, changed) => (v.c - v.b >= 1 ? v : changed === 'c' ? { ...v, b: Math.max(1, tenth(v.c - 1)) } : { ...v, c: Math.min(19, tenth(v.b + 1)) }),
  solve: solveCable, figure: figLiveCable,
  drag: { B: (x, y, v, r) => ({ b: Math.min(v.c - 1, cablePlace(x)), f: (cableSag(y) * v.f) / r.yb }), C: (x, y, v, r) => ({ c: Math.max(v.b + 1, cablePlace(x)), f: (cableSag(y) * v.f) / r.yc }) },
  stats: (v, r) => [['Level pull', `${n3(r.H)} kN`], ['Largest pull', `${n3(r.Tmax)} kN`, 'shear'], ['Upright reaction, left', `${n3(r.RA)} kN`], ['Upright reaction, right', `${n3(r.RD)} kN`]],
  look: (v) => `${v.f < 2.05 ? 'A flat cable pulls very hard on its supports. ' : ''}A cable cannot bend, so it takes the shape of the moment diagram that a simple beam would have under the same loads. The sag times the level pull is that moment. Halve the sag and the level pull doubles. The pull is largest in the steepest part. Supports at one level, 20 m apart, weight of the cable left out.`,
};

export const haul = {
  id: 'haul', name: 'Block on a rope', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Play the time, or drag the point on the curve or the slope.',
  vars: { t: range('Time', 0, 2.5, 0.02, 's'), m2: range('Hanging block B', 2, 30, 1, 'kg'), m1: range('Block A', 15, 40, 1, 'kg'), th: range('Slope', 20, 45, 1, '°'), mu: range('Friction', 0, 0.6, 0.01, ''), h: range('Height of B', 0.5, 1.3, 0.05, 'm') },
  start: { t: 0.5, m2: 25, m1: 20, th: 30, mu: 0.2, h: 1.2 },
  solve: haulInTime, figure: (v, r) => figLiveHaul(v, r, haulInTime),
  drag: { time: (x) => ({ t: haulTime(x) }), slope: (x, y) => ({ th: haulSlope(x, y) }) },
  stats: (v, r) => [['Acceleration at first', `${n3(r.a)} m/s²`], ['Pull in the rope at first', `${n3(r.T)} N`, 'shear'], ['Speed now', `${n3(r.u)} m/s`, 'moment'], ['Travel after B lands', r.state === 'up' ? `${n3(r.s)} m` : 'none']],
  look: (v, r) => `${r.state === 'rest' ? 'Friction holds both blocks where they are. The rope then carries the full weight of B.' : r.state === 'down' ? 'Block A is too heavy for B and slides down the slope. The rope carries more than the weight of B, because B speeds up on its way up.' : `Block A goes up. While B falls faster and faster, the rope carries less than its weight. ${v.t > r.tL ? 'B has landed and the rope is slack, so gravity and friction now stop A.' : 'When B lands, A keeps going for a while.'} ${r.stays ? 'At its highest point friction can hold A.' : 'Friction is too small to hold A at its highest point, so it would slide back. The curve stops there.'}`}${r.state === 'up' && v.h + r.s > HAUL_ROOM ? ' Here A would reach the pulley first.' : ''} Friction at rest and in motion is taken equal, and the rope and the pulley have no weight.`,
};

export const sluice = {
  id: 'sluice', name: 'Sluice gate and jump', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the lower edge of the gate or the water level.',
  vars: { y1: range('Depth upstream', 1, 4, 0.05, 'm'), w: range('Opening of the gate', 0.1, 1, 0.02, 'm') },
  start: { y1: 3, w: 0.6 },
  tidy: (v, changed) => (v.w <= v.y1 / 2 ? v : changed === 'w' ? { ...v, y1: Math.min(4, Math.ceil(v.w * 40) / 20) } : { ...v, w: Math.floor(v.y1 * 25) / 50 }),
  solve: gateAndJump, figure: figLiveSluice,
  drag: { level: (x, y) => ({ y1: sluiceLevel(y) }), gate: (x, y, v) => ({ w: Math.min(v.y1 / 2, sluiceLevel(y)) }) },
  stats: (v, r) => [['Flow for each meter', `${n3(r.q)} m³/s`], ['Speed of the jet', `${n3(r.V2)} m/s`, 'shear'], ['Push on the gate', `${n3(r.F)} kN/m`, 'moment'], ['Energy lost in the jump', `${n3(r.part)}%`]],
  look: (v, r) => `${r.Fr2 > 9 ? 'The Froude number of the jet is above 9: a strong and rough jump.' : r.Fr2 >= 4.5 ? 'The Froude number of the jet is 4.5 to 9: a steady jump, the kind that designers like for a stilling basin.' : r.Fr2 >= 2.5 ? 'The Froude number of the jet is 2.5 to 4.5: an unsteady jump that sends waves downstream.' : r.Fr2 >= 1.7 ? 'The Froude number of the jet is under 2.5: a weak jump with little loss.' : 'The jet is only a little faster than critical, so the jump is a row of smooth waves.'} It is ${n3(r.Fr2)} here. The gate itself loses almost nothing, and the jump turns the lost energy into heat. The push on the gate is less than that of still water, because the water speeds up near the opening. Free flow, contraction 0.61, level bed. The tailwater is taken just deep enough to hold the jump there.`,
};

export const jar = {
  id: 'jar', name: 'Grains settling in water', subject: 'HGE', topic: 'hge.soil-properties',
  hint: 'Play the time, or drag the time and the sampling line.',
  vars: { t: range('Time', 0, 60, 0.25, 'min'), L: range('Depth of the sample', 20, 190, 5, 'mm'), T: range('Water temperature', 10, 35, 1, '°C') },
  start: { t: 6, L: 100, T: 25 },
  solve: settlingJar, figure: figLiveJar,
  drag: { sample: (x, y) => ({ L: sampleDepth(y) }), time: (x) => ({ t: jarTime(x) }) },
  stats: (v, r) => [['Largest grain at the sample', r.d === null ? 'all sizes' : `${n3(r.d / 1000)} mm`, 'moment'], ['Speed of a 0.02 mm grain', `${n3(r.v20)} mm/min`, 'shear'], ['Speed of a 0.002 mm grain', `${n3(r.v20 * 0.6)} mm/h`], ['Viscosity of the water', `${n3(r.mu)} × 10⁻³ Pa·s`]],
  look: (v, r) => `${v.t === 0 ? 'At the start every jar is mixed evenly.' : r.d > 40 ? 'Even the coarsest of these grains can still be found at the sampling line.' : 'Every grain coarser than the size above has passed the sampling line, so a sample taken there tells how much of the soil is finer. The hydrometer test works this way.'} The speed goes with the square of the diameter: a grain half as wide falls four times slower. Clay of 0.002 mm needs many hours. Warm water is thinner, so the test sheet asks for the temperature. Round grains of specific gravity 2.65. In a real jar all sizes are mixed, and here they are shown apart.`,
};

export const plan = {
  id: 'plan', name: 'Trapezoidal footing', subject: 'PSAD', topic: 'psad.footings',
  hint: 'Drag column 2 or the right end of the footing.',
  vars: { P1: range('Column 1', 500, 1500, 50, 'kN'), P2: range('Column 2', 500, 1500, 50, 'kN'), S: range('Between the columns', 4, 7, 0.1, 'm'), r: range('Footing beyond column 2', 0.3, 3, 0.1, 'm'), q: range('Net allowable pressure', 150, 250, 10, 'kPa') },
  start: { P1: 1200, P2: 800, S: 5, r: 0.4, q: 160 },
  solve: footingPlan, figure: figLivePlan,
  drag: { column: (x) => ({ S: planPlace(x) - 0.4 }), end: (x, y, v) => ({ r: planPlace(x) - 0.4 - v.S }) },
  stats: (v, r) => [['Resultant from the left end', `${n3(r.x)} m`, 'moment'], ['Area', `${n3(r.A)} m²`], ['Width, left end', r.fits ? `${n3(r.B1)} m` : 'none', 'shear'], ['Width, right end', r.fits ? `${n3(r.B2)} m` : 'none', 'shear']],
  look: (v, r) => `${!r.fits ? (r.B2 < 0 ? 'The resultant lies in the left third of the footing. A trapezoid cannot put its centroid there, so make the footing shorter or let it reach past column 1.' : 'The resultant lies in the right third of the footing, so no trapezoid works. Let the footing reach farther past column 2.') : Math.abs(r.B1 - r.B2) < 0.06 * r.sum ? 'The resultant is close to the middle, so a plain rectangle does the job.' : `The wide end is on the ${r.B1 > r.B2 ? 'left, because the resultant is left of the middle. Shorten the part beyond column 2 and the shape comes closer to a rectangle.' : 'right, because the resultant is right of the middle. Let the footing reach farther past column 2 and it comes closer to a rectangle.'}`} The soil pressure is uniform only when the centroid of the plan is right under the resultant of the loads. Column 1 stands 0.4 m from the property line, the thick line on the left. The dotted mark is the middle of the footing.`,
};

export const tilt = {
  id: 'tilt', name: 'Will it float upright?', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the top of the axis to tilt the cylinder, then make it taller.',
  vars: { q: range('Tilt', 0, 30, 1, '°'), h: range('Height', 0.2, 1, 0.02, 'm'), D: range('Diameter', 0.4, 1.2, 0.02, 'm'), s: range('Specific gravity', 0.3, 0.85, 0.01, '') },
  start: { q: 10, h: 0.5, D: 0.9, s: 0.6 },
  tidy: (v) => ({ ...v, q: Math.min(v.q, Math.floor(tiltedLog(v).most)) }),
  solve: tiltedLog, figure: figLiveLog,
  drag: { tilt: (x, y) => ({ q: tiltAt(x, y) }) },
  stats: (v, r) => [['Metacentric height GM', `${n3(1000 * r.GM)} mm`, r.GM > 0 ? 'shear' : 'moment'], ['B up to M', `${n3(1000 * r.BM)} mm`], ['B up to G', `${n3(1000 * r.BG)} mm`], ['Tallest that floats upright', `${n3(1000 * r.hmax)} mm`]],
  look: (v, r) => `${r.GM > 0 ? 'The center of buoyancy B moves to the low side farther than the weight does, so the two forces turn the cylinder back.' : v.q === 0 ? 'Upright it is balanced, but the smallest push makes it lean.' : r.GZ > 0 ? 'Upright it is unstable, but at this tilt it would come back a little: it settles at a slant.' : 'The weight now acts farther to the low side than the buoyancy, so the two forces tip the cylinder over.'} M is where the upward push crosses the axis after a small tilt. It must be above the center of gravity G. A wide and low body is stable, and one with half the density of water is the hardest to keep upright. The red arrow is the weight and the blue one the push of the water. The tilt stops where an edge would cross the water. Fresh water.`,
};
