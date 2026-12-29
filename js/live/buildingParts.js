// Live Figures of the parts of a building (v1.144.0), asked for by Gemz: slabs, floor beam, doubly reinforced beam, column, flat plate, stair.
// The format of a definition is in figures.js.
import { floorStrip } from '../models/floorStrip.js';
import { panelOnBeams } from '../models/panelOnBeams.js';
import { floorBeamSteel } from '../models/floorBeamSteel.js';
import { doublyDesign } from '../models/doublyDesign.js';
import { buildingColumn } from '../models/buildingColumn.js';
import { platePunch } from '../models/platePunch.js';
import { stairFlight } from '../models/stairFlight.js';
import { figLiveOneway, slabSpan, figLiveTwoway, panelCorner, figLiveFloorbeam, floorBeamSpan, floorBeamDepth, figLiveDoubly, doublyDepth, figLiveBldgcolumn, buildingFloors, buildingBay, figLiveFlatplate, plateDepth, plateColumn, figLiveStair, stairTop } from '../figures/liveBuildingParts.js';
import { n3, range } from './parts.js';

const n0 = (x) => Math.round(x).toLocaleString('en-US');
const subject = 'PSAD'; const RC = 'psad.reinforced-concrete-beams-and-columns';
const people = range('Live load', 1.9, 4.8, 0.1, 'kPa');

export const oneway = {
  id: 'oneway', name: 'One-way slab of a building', subject, topic: RC,
  hint: 'Drag the beam to make the slab span longer.',
  vars: { s: range('Clear span between beams', 2, 6, 0.1, 'm'), h: range('Thickness', 80, 250, 5, 'mm'), q: people },
  start: { s: 3.5, h: 125, q: 2.4 },
  solve: floorStrip, figure: figLiveOneway,
  drag: { beam: (x) => ({ s: slabSpan(x) }) },
  stats: (v, r) => [['Factored load', `${n3(r.wu)} kPa`, 'shear'], ['Moment over the beams', `${n3(r.Mn)} kN·m`, 'moment'], ['Top bars, 12 mm, every', r.gap === null ? 'slab too thin' : `${n0(r.gap)} mm`], ['Thickness for stiffness', `${n0(r.least)} mm`]],
  look: (v, r) => `Each strip 1 m wide works like a small beam from beam to beam. It carries its own weight, 1.5 kPa of tiles and ceiling, and the people. The slab continues over the beams, so it bends upward there and needs bars near the top. At midspan the moment is ${n3(r.Mp)} kN·m and the bars are near the bottom. Twice the span gives four times the moment. This is an inner span with 21 MPa concrete and 420 MPa bars; an end span needs more.`,
};

export const twoway = {
  id: 'twoway', name: 'Two-way slab of a building', subject, topic: RC,
  hint: 'Drag the corner to change the shape of the panel.',
  vars: { b: range('Long side', 3, 9, 0.1, 'm'), a: range('Short side', 3, 6, 0.1, 'm'), h: range('Thickness', 80, 250, 5, 'mm'), q: people },
  start: { b: 5, a: 4, h: 125, q: 2.4 },
  tidy: (v) => ({ ...v, b: Math.max(v.a, v.b) }),
  solve: panelOnBeams, figure: figLiveTwoway,
  drag: { corner: (x, y) => panelCorner(x, y) },
  stats: (v, r) => [['Load that goes the short way', `${n3(100 * r.part)}%`], ['Moment, short way', `${n3(r.Ma)} kN·m`, 'moment'], ['Moment, long way', `${n3(r.Mb)} kN·m`, 'shear'], ['Least thickness', `${n0(r.least)} mm`]],
  look: (v, r) => `With beams on all four sides the slab bends both ways. ${r.ratio === 1 ? 'In a square panel both strips are equally stiff and share the load equally.' : 'The short strip is stiffer, so it takes more of the load.'} ${r.ratio >= 2 ? 'The panel is at least twice as long as it is wide, so nearly everything goes the short way and it is designed as a one-way slab.' : `The long side is ${n3(r.ratio)} times the short one. From 2 on the slab is taken as one way.`} The colors show which beam gets the load of each part: a long beam gets ${n0(r.long)} kN from this panel and a short beam ${n0(r.short)} kN. The moments are for 1 m of width, over the beams, by the strip method for an inner panel. Code tables give somewhat different values.`,
};

export const floorbeam = {
  id: 'floorbeam', name: 'Floor beam of a building', subject, topic: RC,
  hint: 'Drag the column for the span, or the bottom of the beam for its depth.',
  vars: { L: range('Clear span', 4, 9, 0.1, 'm'), h: range('Depth of the beam', 300, 800, 25, 'mm'), s: range('Beams apart', 2, 6, 0.1, 'm'), q: people },
  start: { L: 6, h: 450, s: 4, q: 2.4 },
  solve: floorBeamSteel, figure: figLiveFloorbeam,
  drag: { span: (x) => ({ L: floorBeamSpan(x) }), depth: (x, y) => ({ h: floorBeamDepth(y) }) },
  stats: (v, r) => [['Factored load', `${n3(r.wu)} kN/m`, 'shear'], ['Moment at the columns', `${n3(r.Mn)} kN·m`, 'moment'], ['Top steel there', r.As === null ? 'not enough alone' : `${n0(r.As)} mm²`], ['Depth for stiffness', `${n0(r.least)} mm`]],
  look: (v, r) => `The beam carries a strip of floor as wide as the distance between beams: ${v.s.toFixed(1)} m of slab, tiles and people, and its own weight. It has tension steel only: at the top beside the columns and at the bottom at midspan, where the moment is ${n3(r.Mp)} kN·m. A deeper beam needs less steel, because the steel has a longer arm. The beam is 300 mm wide with a slab of 125 mm, 28 MPa concrete and 420 MPa bars, in an inner span. An earthquake adds moment at the columns and is not in these numbers.`,
};

// Least tension steel, NSCP 2015, Section 409.6.1.2.
const least = (v) => (Math.max(1.4, 0.25 * Math.sqrt(v.fc)) / 420) * v.b * v.d;
export const doubly = {
  id: 'doubly', name: 'Doubly reinforced beam', subject, topic: RC,
  hint: 'Make the beam shallower and see when steel is needed in the pressed side.',
  vars: { d: range('Effective depth', 300, 700, 5, 'mm'), Mu: range('Factored moment', 50, 800, 10, 'kN·m'), b: range('Width', 250, 500, 25, 'mm'), fc: range('Concrete f′c', 21, 42, 1, 'MPa') },
  start: { d: 435, Mu: 400, b: 300, fc: 28 },
  solve: doublyDesign, figure: figLiveDoubly,
  drag: { depth: (x, y) => ({ d: doublyDepth(y) }) },
  stats: (v, r) => [['Most with tension steel alone', `${n3(r.alone)} kN·m`, 'moment'], ['Tension steel', `${n0(r.As)} mm²`, 'shear'], ['Compression steel', `${n0(r.Ap)} mm²`], ['Stress of that steel', r.fs === null ? 'not needed' : `${n0(r.fs)} MPa`]],
  look: (v, r) => (r.fs === null ? `Tension steel alone can carry up to ${n3(r.alone)} kN·m here, so the beam is singly reinforced. The two open circles are only there to hold the stirrups. Raise the moment or cut the depth to change that.${r.As < least(v) ? ` The code asks for at least ${n0(least(v))} mm² in a beam of this size, or one third more than the moment needs.` : ''}` : `Tension steel alone can carry only ${n3(r.alone)} kN·m, because with more steel the concrete would be crushed before the steel stretches enough. The other ${n3(v.Mu - r.alone)} kN·m come from a pair of forces: bars at the top that push and extra bars at the bottom that pull. The top bars reach ${n0(r.fs)} MPa${r.fs < 419.9 ? ', less than their yield stress, because they are close to the neutral axis' : ', their full yield stress'}. The steel is 420 MPa and the top bars lie 65 mm deep.`),
};

export const bldgcolumn = {
  id: 'bldgcolumn', name: 'Column of a building', subject, topic: RC,
  hint: 'Drag the roof to add floors, or the outer column to widen the bays.',
  vars: { n: range('Floors above, with the roof', 1, 12, 1, ''), s: range('Bay each way', 4, 8, 0.1, 'm'), c: range('Side of the column', 250, 900, 10, 'mm'), p: range('Steel', 1, 4, 0.1, '%') },
  start: { n: 5, s: 6, c: 400, p: 2 },
  solve: buildingColumn, figure: figLiveBldgcolumn,
  drag: { floors: (x, y) => ({ n: buildingFloors(y) }), bay: (x) => ({ s: buildingBay(x) }) },
  stats: (v, r) => [['Load on the column', `${n0(r.Pu)} kN`, 'moment'], ['It can carry', `${n0(r.strength)} kN`, 'shear'], ['Strength in use', `${n3(100 * r.used)}%`], ['Floor that hangs on it', `${n0(v.n * r.floor)} m²`]],
  look: (v, r) => `An inner column carries the floor halfway to its neighbors on every side: ${n3(r.floor)} m² on each floor, times ${v.n}. The load is 7 kPa for slab, beams, columns, walls and tiles, and 2.4 kPa for people. It is unlikely that every floor is full at once, so only ${n3(100 * r.cut)}% of the live load is counted. The wider the bays, the faster the load grows: with the square of the bay. Only the axial load is in these numbers. An earthquake also bends the column, so a real column is made larger. Concrete of 28 MPa and bars of 420 MPa, held by ties.`,
};

export const flatplate = {
  id: 'flatplate', name: 'Flat slab on a column', subject, topic: 'psad.footings',
  hint: 'Drag the bottom of the slab, or the face of the column.',
  vars: { h: range('Slab', 150, 350, 5, 'mm'), c: range('Side of the column', 250, 800, 10, 'mm'), l: range('Columns apart', 4, 9, 0.1, 'm'), q: people },
  start: { h: 200, c: 400, l: 6, q: 2.4 },
  solve: platePunch, figure: figLiveFlatplate,
  drag: { slab: (x, y) => ({ h: plateDepth(y) }), column: (x) => ({ c: plateColumn(x) }) },
  stats: (v, r) => [['Push around the column', `${n0(r.Vu)} kN`, 'moment'], ['The slab can hold', `${n0(r.strength)} kN`, 'shear'], ['Strength in use', `${n3(100 * r.used)}%`], ['Thickness for stiffness', `${n0(r.least)} mm`]],
  look: (v, r) => `Condominiums, offices and parking floors often have no beams, so the whole floor hangs on a small ring around each column. If it fails, the column punches through the slab and leaves a cone. The check is made half the effective depth away from the column, on four sides of ${n0(r.bo / 4)} mm. A thicker slab helps twice: more depth and a longer ring. The numbers leave out the moment between slab and column, which uses up part of the strength in a real building. No shear steel, 28 MPa concrete.`,
};

export const stair = {
  id: 'stair', name: 'Stair of a building', subject, topic: RC,
  hint: 'Drag the top of the stair to change riser and tread.',
  vars: { T: range('Tread', 220, 330, 5, 'mm'), R: range('Riser', 120, 220, 5, 'mm'), n: range('Treads', 5, 16, 1, ''), t: range('Slab', 100, 250, 5, 'mm') },
  start: { T: 280, R: 170, n: 10, t: 150 },
  solve: stairFlight, figure: figLiveStair,
  drag: { top: (x, y, v) => stairTop(x, y, v) },
  stats: (v, r) => [['Moment in the slab', `${n3(r.Mu)} kN·m`, 'moment'], ['Bars, 12 mm, every', r.gap === null ? 'slab too thin' : `${n0(r.gap)} mm`], ['Two risers and a tread', `${n0(r.comfort)} mm`], ['Thickness for stiffness', `${n0(r.least)} mm`]],
  look: (v, r) => `The flight is a slab that lies at a slope between two beams, with the steps cast on top. For the design the span is measured on the level, ${n3(r.L)} m. The slope and the steps make each level square meter heavier: ${n3(r.D)} kPa with 1 kPa of finish. People add 4.8 kPa, because a stair fills up when a building is emptied. The main bars run along the bottom from beam to beam. A stair is easy to walk when two risers and a tread add up to about 600 to 650 mm. All risers of a flight must be equal.`,
};
