// Live Figures of design, flow and calculus: influence lines, column interaction, prestressed beam,
// footing pressure, consolidation, pipe flow, traffic flow and the open box.
// The format of a definition is in figures.js.
import { influenceBeam } from '../models/influenceBeam.js';
import { rcInteraction } from '../models/rcInteraction.js';
import { prestressRect } from '../models/prestressRect.js';
import { footingPressure } from '../models/footingPressure.js';
import { terzaghiLayer } from '../models/terzaghiLayer.js';
import { reservoirPipe } from '../models/reservoirPipe.js';
import { greenshields } from '../models/greenshields.js';
import { openBoxMaxVolume } from '../models/openBoxMaxVolume.js';
import { figLiveInfluence, spanFrom, figLiveInteraction, axisDepth, figLivePrestress, tendonFrom, figLiveFooting, loadOffset, figLiveConsolidation, yearsFrom, figLiveReservoirs, levelFrom, figLiveTraffic, densityFrom, figLiveBox, cutFrom } from '../figures/liveDesign.js';
import { n3, range } from './parts.js';

const force = (f) => `${n3(Math.abs(f))} MPa ${Math.abs(f) < 0.005 ? '' : f > 0 ? 'C' : 'T'}`.trim();

export const influence = {
  id: 'influence', name: 'Influence lines', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the load, or drag the section on the beam.',
  vars: { x: range('Load position', 0, 20, 0.1, 'm'), a: range('Section position', 1, 19, 0.1, 'm'), P: range('Load P', 10, 150, 5, 'kN'), L: range('Span', 6, 20, 1, 'm') },
  start: { x: 7, a: 4, P: 50, L: 10 },
  tidy: (v) => ({ ...v, x: Math.min(v.x, v.L), a: Math.min(v.a, v.L - 1) }),
  solve: influenceBeam, figure: figLiveInfluence,
  drag: { load: (x, y, v) => ({ x: spanFrom(x, v.L) }), section: (x, y, v) => ({ a: spanFrom(x, v.L) }) },
  stats: (v, r) => [['Left reaction', `${n3(r.RA)} kN`], ['Shear at section', `${n3(r.V)} kN`, 'shear'], ['Moment at section', `${n3(r.M)} kN·m`, 'moment'], ['Largest moment', `${n3(r.Mmax)} kN·m`, 'moment']],
  look: (v) => (Math.abs(v.x - v.a) < 0.05 ? 'The load is at the section: the moment there is at its largest, and the shear changes sign as the load crosses.' : 'The height of each line under the load, times the load, gives the effect at the section. The section stays, and the load moves.'),
};

const FY = 420; const DC = 65;
export const interaction = {
  id: 'interaction', name: 'Column interaction', subject: 'PSAD', topic: 'psad.reinforced-concrete-beams-and-columns',
  hint: 'Drag the neutral axis up or down in the section.',
  vars: { c: range('Neutral axis c', 100, 600, 5, 'mm'), h: range('Depth h', 400, 600, 10, 'mm'), b: range('Width b', 300, 500, 10, 'mm'), As: range('Total steel', 2000, 9000, 250, 'mm²'), fc: range('Concrete f′c', 21, 42, 1, 'MPa') },
  start: { c: 300, h: 500, b: 400, As: 4000, fc: 28 },
  tidy: (v) => {
    const As = Math.min(v.As, Math.floor((0.06 * v.b * v.h) / 250) * 250); let c = Math.min(v.c, v.h);
    while (rcInteraction({ ...v, As, c, dc: DC, fy: FY }).Pn < 0) c += 5;
    return { ...v, As, c };
  },
  solve: (v) => rcInteraction({ ...v, dc: DC, fy: FY }), figure: (v, r) => figLiveInteraction({ ...v, dc: DC, fy: FY }, r),
  drag: { axis: (x, y) => ({ c: axisDepth(y) }) },
  stats: (v, r) => [['Design axial φPn', `${n3(r.phiPn)} kN`, 'moment'], ['Design moment φMn', `${n3(r.phiMn)} kN·m`, 'moment'], ['Far steel strain', r.epsT.toFixed(4), 'shear'], ['Strength factor φ', r.phi.toFixed(3)]],
  look: (v, r) => (r.capped ? 'The axial load has reached the limit for tied columns, 0.80 of φPo, so the top of the curve is flat.' : r.epsT >= 0.005 ? 'The far steel yields well before the concrete crushes. Here more axial load makes the column stronger in bending.' : Math.abs(r.epsT - FY / 200000) < 5e-5 ? 'This is the balanced point: the far steel just yields as the concrete crushes, so φ is still 0.65.' : r.epsT > 0.0021 ? 'The far steel yields in tension, but its strain is below 0.005, so φ is between 0.65 and 0.90.' : 'The concrete crushes before the far steel yields in tension. More axial load now leaves less room for moment. Steel yields at 420 MPa here.'),
};

export const prestress = {
  id: 'prestress', name: 'Prestressed beam', subject: 'PSAD', topic: 'psad.prestressed-concrete-beams',
  hint: 'Drag the tendon down to raise its eccentricity.',
  vars: { e: range('Eccentricity e', 0, 280, 5, 'mm'), P: range('Prestress P', 200, 2000, 50, 'kN'), w: range('Total load w', 0, 40, 1, 'kN/m'), L: range('Span', 6, 14, 0.5, 'm'), h: range('Depth h', 500, 700, 10, 'mm') },
  start: { e: 150, P: 1000, w: 20, L: 10, h: 600 },
  tidy: (v) => ({ ...v, e: Math.min(v.e, v.h / 2 - 50) }),
  solve: (v) => prestressRect({ b: 300, ...v }), figure: (v, r) => figLivePrestress({ b: 300, ...v }, r),
  drag: { tendon: (x, y, v) => ({ e: tendonFrom(y, v) }) },
  stats: (v, r) => [['Top stress', force(r.top), r.top < 0 ? 'shear' : 'moment'], ['Bottom stress', force(r.bottom), r.bottom < 0 ? 'shear' : 'moment'], ['Load moment', `${n3(r.M)} kN·m`], ['Balanced load', `${n3(r.wBalance)} kN/m`]],
  look: (v, r) => (Math.min(r.top, r.bottom) < -3 ? 'Concrete cracks at a tension of about 3 to 4 MPa. Beyond that, these stresses of the uncracked section are no longer the real ones. Red is compression, blue is tension; the beam is 300 mm wide.'
    : r.bottom < -0.005 ? 'The bottom is now in tension at midspan. More prestress or a lower tendon brings it back to compression. Red is compression, blue is tension; the beam is 300 mm wide.'
    : r.top < -0.005 ? 'The top is in tension: the tendon is too low for this small load. This is the usual danger at transfer. Red is compression, blue is tension; the beam is 300 mm wide.' : 'The whole section is in compression, so it stays uncracked. Red is compression, blue is tension; the beam is 300 mm wide.'),
};

export const footing = {
  id: 'footing', name: 'Footing pressure', subject: 'PSAD', topic: 'psad.footings',
  hint: 'Drag the load away from the center.',
  vars: { e: range('Eccentricity e', -1.6, 1.6, 0.02, 'm'), P: range('Load P', 200, 1500, 50, 'kN'), L: range('Length L', 2, 4, 0.1, 'm'), B: range('Width B', 1, 4, 0.1, 'm') },
  start: { e: 0.3, P: 600, L: 3, B: 2 },
  tidy: (v) => { const top = Math.floor(v.L * 20) / 50; return { ...v, e: Math.max(-top, Math.min(top, v.e)) }; },
  solve: footingPressure, figure: figLiveFooting,
  drag: { load: (x) => ({ e: loadOffset(x) }) },
  stats: (v, r) => [['Largest pressure', `${n3(r.qmax)} kPa`, 'moment'], ['Smallest pressure', `${n3(r.qmin)} kPa`], ['Limit L/6', `${n3(r.kern)} m`, 'shear'], ['Base in contact', `${n3((100 * r.contact) / v.L)}%`]],
  look: (v, r) => (r.contact < v.L ? 'The load is outside the middle third, so part of the base lifts. Soil takes no tension, and the pressure at the other edge climbs fast.' : 'The load is inside the middle third, so the whole base presses on the soil. At its edge, e = L/6, the largest pressure is twice the average.'),
};

export const consolidation = {
  id: 'consolidation', name: 'Consolidation with time', subject: 'HGE', topic: 'hge.consolidation-and-settlement',
  hint: 'Drag the point along the curve to let time pass.',
  vars: { t: range('Time', 0.1, 10, 0.1, 'years'), cv: range('Coefficient cv', 0.5, 5, 0.1, 'm²/year'), H: range('Clay thickness', 2, 8, 0.1, 'm'), drains: range('Draining faces', 1, 2, 1, '') },
  start: { t: 1.5, cv: 1.5, H: 5, drains: 2 },
  solve: terzaghiLayer, figure: figLiveConsolidation,
  drag: { time: (x) => ({ t: yearsFrom(x) }) },
  stats: (v, r) => [['Consolidation U', `${n3(r.U)}%`, 'moment'], ['Time factor Tv', n3(r.T)], ['Drainage path', `${n3(r.path)} m`, 'shear'], ['Time for 90%', `${n3(r.t90)} years`]],
  look: (v) => (v.drains === 2 ? 'Water leaves at the top and the bottom, so it is slowest to leave from mid-depth. Close one face and the time becomes four times as long.' : 'Water leaves only at the top, so the pressure stays longest at the bottom. A second draining face would cut the time to one-fourth.'),
};

export const pipe = {
  id: 'pipe', name: 'Pipe between reservoirs', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the upper water level.',
  vars: { H: range('Level difference', 0.5, 12, 0.1, 'm'), D: range('Diameter', 100, 500, 10, 'mm'), L: range('Length', 20, 500, 10, 'm'), f: range('Friction factor', 0.01, 0.04, 0.001, '') },
  start: { H: 8, D: 300, L: 100, f: 0.02 },
  solve: reservoirPipe, figure: figLiveReservoirs,
  drag: { level: (x, y) => ({ H: levelFrom(y) }) },
  stats: (v, r) => [['Discharge', `${n3(r.Q)} L/s`], ['Velocity', `${n3(r.V)} m/s`], ['Friction loss', `${n3(r.hf)} m`, 'moment'], ['Velocity head', `${n3(r.velocityHead)} m`, 'shear']],
  look: (v, r) => (r.frictionShare > 95 ? 'The pipe is long, so friction takes nearly all the head. The two lines almost meet, and entrance and exit losses can be left out.' : 'The energy line drops at the entrance, along the pipe and at the exit. The hydraulic grade line runs one velocity head below it.'),
};

export const traffic = {
  id: 'traffic', name: 'Traffic flow', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the point along the curve to add vehicles.',
  vars: { k: range('Density', 1, 160, 1, 'veh/km'), uf: range('Free speed', 40, 110, 5, 'km/h'), kj: range('Jam density', 100, 160, 5, 'veh/km') },
  start: { k: 30, uf: 80, kj: 140 },
  tidy: (v) => ({ ...v, k: Math.min(v.k, v.kj) }),
  solve: greenshields, figure: figLiveTraffic,
  drag: { density: (x, y, v) => ({ k: densityFrom(x, v) }) },
  stats: (v, r) => [['Speed', `${n3(r.speed(v.k))} km/h`, 'shear'], ['Flow', `${n3(r.flow(v.k))} veh/h`], ['Capacity', `${n3(r.qMax)} veh/h`, 'moment'], ['Average spacing', `${n3(1000 / v.k)} m`]],
  look: (v, r) => (Math.abs(v.k - r.kCap) <= 1 ? 'This is practically capacity, which comes at half the jam density and half the free speed.' : v.k < r.kCap ? 'Flow is free: more vehicles still raise the flow. The slope of the straight line from the origin is the speed.' : 'The road is congested: more vehicles now lower the flow. The same flow can pass at a lower density and a higher speed.'),
};

export const box = {
  id: 'box', name: 'Box of largest volume', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the corner of the cut square.',
  vars: { x: range('Cut x', 0.5, 11, 0.1, 'cm'), a: range('Sheet length', 20, 28, 1, 'cm'), b: range('Sheet width', 12, 24, 1, 'cm') },
  start: { x: 2, a: 26, b: 18 },
  tidy: (v) => { const b = Math.min(v.a, v.b); return { ...v, b, x: Math.min(v.x, Math.round((b / 2 - 1) * 10) / 10) }; },
  solve: openBoxMaxVolume, figure: figLiveBox,
  drag: { cut: (x) => ({ x: cutFrom(x) }) },
  stats: (v, r) => [['Volume', `${n3(r.V(v.x))} cm³`], ['Largest volume', `${n3(r.Vmax)} cm³`, 'moment'], ['Best cut', `${n3(r.x)} cm`, 'shear'], ['Slope dV/dx', `${n3(12 * v.x * v.x - 4 * (v.a + v.b) * v.x + v.a * v.b)} cm²`]],
  look: (v, r) => (Math.abs(v.x - r.x) <= 0.05 ? 'The tangent is almost level: dV/dx is close to zero, so this cut is practically the best.' : v.x < r.x ? 'The curve still climbs, so a deeper cut gives a larger box.' : 'The curve falls: the box is deeper, but its base has become too small.'),
};
