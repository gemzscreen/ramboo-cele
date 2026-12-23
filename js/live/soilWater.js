// Live Figures of soil, water and roads. The format of a definition is in figures.js.
import { rankineWall } from '../models/rankineWall.js';
import { soilEffectiveStress } from '../models/soilEffectiveStress.js';
import { mohrCoulomb } from '../models/mohrCoulomb.js';
import { boxStability } from '../models/boxStability.js';
import { specificEnergy } from '../models/specificEnergy.js';
import { verticalCurveLowPoint } from '../models/verticalCurveLowPoint.js';
import { figLiveWall, wallHeight, figLiveStress, depthFrom, figLiveStrength, majorFrom, figLiveHull, gravityFrom, figLiveEnergy, channelDepth, figLiveSag, gradeFrom } from '../figures/liveSoilWater.js';
import { n3, range } from './parts.js';

export const wall = {
  id: 'wall', name: 'Retaining wall', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag the top of the wall.',
  vars: { H: range('Wall height', 2, 8, 0.1, 'm'), phi: range('Friction angle', 25, 40, 1, '°'), gamma: range('Unit weight', 16, 20, 0.5, 'kN/m³'), q: range('Surcharge', 0, 30, 1, 'kPa') },
  start: { H: 5, phi: 30, gamma: 18, q: 10 },
  solve: rankineWall, figure: figLiveWall,
  drag: { top: (x, y) => ({ H: wallHeight(y) }) },
  stats: (v, r) => [['Coefficient Ka', n3(r.Ka)], ['Active thrust', `${n3(r.P)} kN/m`, 'moment'], ['Its height', `${n3(r.y)} m`], ['Overturning moment', `${n3(r.moment)} kN·m/m`, 'moment']],
  look: (v) => (v.q === 0 ? 'With no surcharge the thrust acts at one-third of the height. Doubling the height gives four times the thrust and eight times the overturning moment.' : 'The surcharge adds the same pressure at every depth, so it lifts the line of the thrust above one-third of the height.'),
};

export const stress = {
  id: 'stress', name: 'Effective stress', subject: 'HGE', topic: 'hge.stresses-in-soil-mass',
  hint: 'Drag the water table (left handle) or the point in the clay (right handle).',
  vars: { dw: range('Depth of water', 0, 4, 0.1, 'm'), z2: range('Point below the clay top', 0, 5, 0.1, 'm'), gamma1: range('Sand above water', 15, 18, 0.1, 'kN/m³'), gammaSat1: range('Sand below water', 18, 21, 0.1, 'kN/m³'), gammaSat2: range('Saturated clay', 16, 21, 0.1, 'kN/m³') },
  start: { dw: 2, z2: 3, gamma1: 16.5, gammaSat1: 19.5, gammaSat2: 18.5 },
  solve: (v) => soilEffectiveStress({ H1: 4, ...v }), figure: figLiveStress,
  drag: { water: (x, y) => ({ dw: depthFrom(y) }), point: (x, y) => ({ z2: depthFrom(y) - 4 }) },
  stats: (v, r) => [['Depth of the point', `${r.depth.toFixed(1)} m`], ['Total stress', `${r.total.toFixed(1)} kPa`], ['Water pressure', `${r.u.toFixed(1)} kPa`, 'shear'], ['Effective stress', `${r.effective.toFixed(1)} kPa`, 'moment']],
  look: () => 'Lowering the water table cuts the water pressure more than the total stress, so the effective stress rises. That is why pumping from a well can make the ground settle.',
};

export const strength = {
  id: 'strength', name: 'Soil strength', subject: 'HGE', topic: 'hge.soil-strength-and-tests',
  hint: 'Drag σ₁ until the circle touches the strength line.',
  vars: { s1: range('Major stress σ₁', 50, 1200, 1, 'kPa'), s3: range('Cell pressure σ₃', 50, 200, 5, 'kPa'), c: range('Cohesion c', 0, 50, 1, 'kPa'), phi: range('Friction angle', 10, 40, 1, '°') },
  start: { s1: 220, s3: 100, c: 10, phi: 30 },
  tidy: (v) => ({ ...v, s1: Math.max(v.s3, Math.min(v.s1, Math.floor(mohrCoulomb({ ...v, s1: v.s3 }).s1f))) }),
  solve: mohrCoulomb, figure: figLiveStrength,
  drag: { major: (x, y, v, r) => ({ s1: majorFrom(x, r) }) },
  stats: (v, r) => [['Deviator stress', `${n3(r.deviator)} kPa`, 'shear'], ['Strength used', `${n3(r.used)}%`], ['σ₁ at failure', `${n3(r.s1f)} kPa`, 'moment'], ['Failure plane', `${n3(r.theta)}°`]],
  look: (v, r) => (r.used > 98 ? 'The circle practically touches the line: the soil is at failure, on a plane at 45° + φ/2 from the plane of σ₁.' : 'The soil is safe while the circle stays under the line. A higher cell pressure moves the circle to where the line is higher, so the soil can carry more.'),
};

export const hull = {
  id: 'hull', name: 'Floating stability', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the centre of gravity G up until the hull is unstable.',
  vars: { KG: range('Height of G', 0.5, 9, 0.1, 'm'), B: range('Beam', 4, 10, 0.1, 'm'), d: range('Draft', 1, 2.6, 0.1, 'm') },
  start: { KG: 2, B: 6, d: 1.5 },
  solve: boxStability, figure: figLiveHull,
  drag: { gravity: (x, y) => ({ KG: gravityFrom(y) }) },
  stats: (v, r) => [['Buoyancy centre B', `${n3(r.KB)} m`, 'shear'], ['Distance BM', `${n3(r.BM)} m`], ['Height of M', `${n3(r.KM)} m`, 'moment'], ['GM', `${n3(r.GM)} m`, r.GM < 0 ? 'moment' : 'shear']],
  look: (v, r) => (r.GM > 0.005 ? 'G is below the metacentre M, so the hull rights itself after a small tilt. BM grows with the square of the beam: a wider hull is far more stable.' : r.GM < -0.005 ? 'G is above the metacentre M: the upright position is unstable, so a small tilt grows and the hull may capsize.' : 'G and M are at the same height: the hull stays wherever a small tilt leaves it.'),
};

export const energy = {
  id: 'energy', name: 'Specific energy', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the point along the curve to change the depth.',
  vars: { y: range('Depth y', 0.2, 4.5, 0.05, 'm'), q: range('Flow per metre', 1, 6, 0.1, 'm²/s') },
  start: { y: 2, q: 4 },
  tidy: (v) => { let y = v.y; while (specificEnergy({ q: v.q, y }).E > 6.2) y = Number((y + 0.05).toFixed(2)); return { ...v, y }; },
  solve: specificEnergy, figure: figLiveEnergy,
  drag: { depth: (x, y) => ({ y: channelDepth(y) }) },
  stats: (v, r) => [['Specific energy', `${n3(r.E)} m`], ['Froude number', n3(r.Fr), 'shear'], ['Critical depth', `${n3(r.yc)} m`, 'moment'], ['Alternate depth', `${n3(r.alternate)} m`]],
  look: (v, r) => (Math.abs(r.Fr - 1) < 0.03 ? 'This is practically critical flow, with a Froude number of 1: the energy is about the least that can carry this discharge.' : r.Fr < 1 ? 'Subcritical flow: deep and slow. The dot marks the other depth that has the same energy.' : 'Supercritical flow: shallow and fast. The dot marks the other depth that has the same energy.'),
};

export const sag = {
  id: 'sag', name: 'Vertical curve', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag PVC or PVT up and down to change the grades.',
  vars: { g1: range('Grade in', -6, -0.5, 0.1, '%'), g2: range('Grade out', 0.5, 6, 0.1, '%'), L: range('Length', 100, 300, 10, 'm') },
  start: { g1: -3, g2: 2, L: 200 },
  solve: (v) => verticalCurveLowPoint({ ...v, E: 100 - (v.g1 / 100) * (v.L / 2) }), figure: figLiveSag,
  drag: { g1: (x, y, v) => ({ g1: -gradeFrom(y, v.L) }), g2: (x, y, v) => ({ g2: gradeFrom(y, v.L) }) },
  stats: (v, r) => [['Low point from PVC', `${n3(r.x)} m`, 'moment'], ['Its height above PVI', `${n3(r.y - 100)} m`], ['Curve above PVI', `${n3(((v.g2 - v.g1) * v.L) / 800)} m`], ['K value', `${n3(v.L / (v.g2 - v.g1))} m per %`]],
  look: (v) => (Math.abs(v.g1 + v.g2) < 0.05 ? 'The grades are equal and opposite, so the low point is at the middle of the curve.' : 'The low point lies on the side of the flatter grade, not at the PVI. A drain goes there. Heights are drawn ten times larger.'),
};
