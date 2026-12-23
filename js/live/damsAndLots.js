// Live Figures added in v1.49.0: three-hinged arch, bolted bracket, stirrups, concrete dam, jet from a tank and a lot.
// The format of a definition is in figures.js.
import { archWithLoad } from '../models/archWithLoad.js';
import { boltPattern } from '../models/boltPattern.js';
import { stirrupsAlong } from '../models/stirrupsAlong.js';
import { damStands } from '../models/damStands.js';
import { holeInTank } from '../models/holeInTank.js';
import { lotOfFour } from '../models/lotOfFour.js';
import { figLiveArch, archLoad, archRise, figLiveBolts, bracketLoad, figLiveStirrups, stirrupPlace, stirrupLevel, figLiveDam, damWater, damBase, figLiveJet, jetHole, figLiveLot, lotX, lotY } from '../figures/liveDamsAndLots.js';
import { n3, range } from './parts.js';

const minus = (s) => String(s).replace('-', '−');

export const arch = {
  id: 'arch', name: 'Three-hinged arch', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the load across the arch, or the crown up and down.',
  vars: { x: range('Load position', 0, 40, 0.5, 'm'), P: range('Load P', 20, 300, 10, 'kN'), h: range('Rise', 4, 10, 0.5, 'm'), w: range('Uniform load', 0, 20, 1, 'kN/m') },
  start: { x: 10, P: 100, h: 8, w: 0 },
  solve: (v) => archWithLoad({ L: 40, ...v }), figure: figLiveArch,
  drag: { load: (x) => ({ x: archLoad(x) }), crown: (x, y) => ({ h: archRise(y) }) },
  stats: (v, r) => [['Thrust at the supports', `${n3(r.H)} kN`, 'shear'], ['Reaction at the left', `${n3(r.RA)} kN`], ['Largest sagging moment', `${n3(r.Mmax)} kN·m`, 'moment'], ['Largest hogging moment', `${n3(-r.Mmin)} kN·m`, 'moment']],
  look: (v, r) => `The red line is the path of the thrust. It must pass through all three hinges, and its height above or below the arch, times the thrust, is the bending moment. ${v.w > 0 && v.P < 2 * v.w ? 'The uniform load rules here, so the thrust stays close to the arch.' : r.Mmax < 1 ? 'Here the thrust hardly leaves the arch on the upper side.' : 'A single load pulls the thrust away from the arch, so the arch must bend.'} A uniform load on a parabola gives no bending at all: raise w and watch the two lines come together. A flatter arch pushes harder on its supports.`,
};

export const bolts = {
  id: 'bolts', name: 'Bolted bracket', subject: 'PSAD', topic: 'psad.steel-beams-columns-and-connections',
  hint: 'Drag the load away from the column.',
  vars: { e: range('Load from the middle of the bolts', 0, 400, 5, 'mm'), P: range('Load P', 20, 200, 5, 'kN'), n: range('Rows of bolts', 2, 4, 1, ''), p: range('Between rows', 60, 100, 5, 'mm'), g: range('Between columns', 80, 160, 10, 'mm'), d: range('Bolt diameter', 16, 24, 2, 'mm') },
  start: { e: 200, P: 100, n: 3, p: 80, g: 120, d: 20 },
  solve: boltPattern, figure: figLiveBolts,
  drag: { load: (x) => ({ e: bracketLoad(x) }) },
  stats: (v, r) => [['Force in the worst bolt', `${n3(r.Fmax)} kN`, 'moment'], ['Its shear stress', `${n3(r.stress)} MPa`, 'moment'], ['Share of each bolt without e', `${n3(r.direct)} kN`, 'shear'], ['Moment on the group', `${n3(r.M / 1000)} kN·m`]],
  look: (v, r) => `Each arrow is the push of the plate on a bolt. ${v.e === 0 ? 'The load passes through the middle of the group, so all the bolts share it equally.' : `The plate tries to turn about the still point, and each arrow is square to the line from that point. The bolts at the right get both effects in one direction, so the worst one takes ${n3(r.Fmax / r.direct)} times its plain share.`} More rows help much more than thicker bolts, because the far bolts have a longer arm. This is the elastic method, with one shear plane for each bolt.`,
};

export const stirrups = {
  id: 'stirrups', name: 'Stirrups of a beam', subject: 'PSAD', topic: 'psad.reinforced-concrete-beams-and-columns',
  hint: 'Drag a stirrup to change the spacing, or drag the strength line.',
  vars: { s: range('Spacing', 80, 400, 10, 'mm'), w: range('Factored load', 20, 110, 5, 'kN/m'), b: range('Width', 200, 400, 25, 'mm'), d: range('Effective depth', 350, 650, 25, 'mm'), fc: range('Concrete', 21, 35, 1, 'MPa') },
  start: { s: 200, w: 70, b: 250, d: 450, fc: 21 },
  solve: (v) => stirrupsAlong({ ln: 6, fy: 275, Av: 157, ...v }), figure: figLiveStirrups,
  drag: { stirrup: (x) => ({ s: stirrupPlace(x) }), strength: (x, y, v, r) => ({ s: stirrupLevel(y, v, r) }) },
  stats: (v, r) => [['Shear at d', `${n3(r.Vud)} kN`, 'shear'], ['Design strength', `${n3(r.phiVn)} kN`], ['Largest spacing allowed', r.small ? 'none' : `${n3(r.sOk)} mm`, 'moment'], ['Stirrups across a crack', n3(r.legs)]],
  look: (v, r) => `${r.small ? 'The section is too small: the code does not count more stirrups than this, so the beam must be wider or deeper.' : r.phiVn < r.Vud ? 'The red part of the shear is not covered, so the stirrups must be closer.' : v.s > r.sOk + 0.5 ? 'The strength is enough, but the spacing is larger than the code allows. A crack could pass between two stirrups.' : 'The strength covers the shear at d from the support, and the spacing is within the code.'} The slanted red line is a crack at 45°. Only the stirrups that it crosses can hold it. Shear is largest at the support, so real beams have closer stirrups there and wider ones toward midspan. The clear span is 6 m, with 10 mm stirrups of two legs and f<sub>yt</sub> = 275 MPa. Half of the beam is drawn.`,
};

export const dam = {
  id: 'dam', name: 'Will the dam stand?', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the water up, or the toe in and out.',
  vars: { h: range('Water depth', 0, 20, 0.25, 'm'), B: range('Base', 4, 20, 0.25, 'm'), H: range('Height', 8, 20, 0.5, 'm'), t: range('Top width', 1, 4, 0.5, 'm'), mu: range('Friction', 0.5, 0.8, 0.05, ''), u: range('Uplift at the heel', 0, 100, 10, '%') },
  start: { h: 13, B: 12, H: 15, t: 2, mu: 0.7, u: 50 },
  tidy: (v) => ({ ...v, h: Math.min(v.h, v.H) }),
  solve: damStands, figure: figLiveDam,
  drag: { water: (x, y, v) => ({ h: Math.min(v.H, damWater(y)) }), base: (x) => ({ B: damBase(x) }) },
  stats: (v, r) => [['Safety against turning over', Number.isFinite(r.over) ? n3(r.over) : 'no water', 'shear'], ['Safety against sliding', Number.isFinite(r.slide) ? n3(r.slide) : 'no water', 'shear'], ['Pressure at the toe', r.x > 0 ? `${n3(r.qToe)} kPa` : 'none', 'moment'], ['Pressure at the heel', r.x > 0 ? `${n3(r.qHeel)} kPa` : 'none', 'moment']],
  look: (v, r) => `${r.x <= 0 || r.over < 1 ? 'The water and the uplift turn the dam over its toe.' : r.slide < 1 ? 'The push of the water is larger than the friction, so the dam slides before it turns over.' : r.middle ? 'The resultant, the red arrow, falls in the middle third of the base, the thick black part. So the whole base presses on the rock.' : r.e > 0 ? 'The resultant has left the middle third, so the heel would lift from the rock and water could enter there.' : 'With little water the weight sits near the heel, and the toe would lift.'} The push of the water grows with the square of its depth, and its turning moment with the cube. Uplift makes the dam lighter, so drains under a real dam reduce it. Concrete has 24 kN/m³ here, and everything is for one meter of the dam. Earthquake and silt are left out.`,
};

export const jet = {
  id: 'jet', name: 'Jet from a tank', subject: 'HGE', topic: 'hge.hydrodynamics',
  hint: 'Drag the hole up and down. Where does the jet go farthest?',
  vars: { y: range('Hole above the bottom', 0, 3, 0.05, 'm'), H: range('Water in the tank', 1, 3, 0.1, 'm'), a: range('Tank above the ground', 0, 2, 0.1, 'm'), Cv: range('Velocity coefficient', 0.9, 1, 0.01, '') },
  start: { y: 0.6, H: 3, a: 0.6, Cv: 0.98 },
  tidy: (v) => ({ ...v, y: Math.min(v.y, v.H) }),
  solve: holeInTank, figure: figLiveJet,
  drag: { hole: (x, y, v) => ({ y: Math.min(v.H, jetHole(y, v)) }) },
  stats: (v, r) => [['Speed at the hole', `${n3(r.v)} m/s`], ['Lands at', `${n3(r.X)} m`, 'shear'], ['Time in the air', `${n3(r.t)} s`], ['Best height of the hole', `${n3(r.best)} m`, 'moment']],
  look: (v, r) => `${Math.abs(v.y - r.best) < 0.06 ? 'This is the best place: no other hole in this tank throws the water farther.' : v.y > r.best ? 'The hole is high. The water has a long time to fall, but it leaves slowly.' : 'The hole is low. The water leaves fast, but it soon reaches the ground.'} The best hole is halfway between the ground and the water surface, or at the bottom when the tank stands higher than its water is deep. The dotted path is the farthest one. ${r.twin === null ? '' : 'The dashed path is from another hole, and it lands at the same place. '}The hole is small, so the water level is taken as constant.`,
};

export const lot = {
  id: 'lot', name: 'Lot you can reshape', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag the corners B, C and D.',
  vars: { xb: range('B to the east', 20, 60, 0.5, 'm'), xc: range('C to the east', 24, 60, 0.5, 'm'), yc: range('C to the north', 12, 36, 0.5, 'm'), xd: range('D to the east', -8, 12, 0.5, 'm'), yd: range('D to the north', 12, 36, 0.5, 'm') },
  start: { xb: 40, xc: 46, yc: 30, xd: 4, yd: 24 },
  solve: lotOfFour, figure: figLiveLot,
  drag: { b: (x) => ({ xb: lotX(x) }), c: (x, y) => ({ xc: lotX(x), yc: lotY(y) }), d: (x, y) => ({ xd: lotX(x), yd: lotY(y) }) },
  stats: (v, r) => [['Area', `${n3(r.area)} m²`, 'shear'], ['Perimeter', `${n3(r.perimeter)} m`], ['Bearing of BC', r.sides[1].bearing], ['Bearing of CD', r.sides[2].bearing]],
  look: (v, r) => `The area comes from the coordinates alone: go around the lot, multiply each x by the next y, subtract each y times the next x, and take half of the sum. ${r.half ? `The red line from A cuts the lot into equal halves. It meets side ${r.half.side} at ${minus(n3(r.half.d))} m from ${r.half.from}.` : 'The lot bends inward at D, so no line from A is drawn to cut it into halves.'} Move C along a line parallel to BD and the area does not change, although the shape and the perimeter do. The grid has squares of 10 m, and north is up.`,
};
