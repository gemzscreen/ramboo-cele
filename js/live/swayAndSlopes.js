// Live Figures added in v1.64.0: story that sways, tank in the wind, wet slope, town main by day and night, curve past a tree and uneven vertical curve.
// The format of a definition is in figures.js.
import { swayColumn } from '../models/swayColumn.js';
import { towerWind } from '../models/towerWind.js';
import { partWetSlope } from '../models/partWetSlope.js';
import { nightPressure } from '../models/nightPressure.js';
import { curveThroughPoint } from '../models/curveThroughPoint.js';
import { unequalCurve } from '../models/unequalCurve.js';
import { figLiveDrift, storyDrift, figLiveTank, tankHeight, figLiveWet, waterInSlope, figLiveNight, tankLevel, figLiveTree, treePlace, figLiveUneven, curveEnd } from '../figures/liveSwayAndSlopes.js';
import { n3, range } from './parts.js';

const minus = (s) => String(s).replace('-', '−');

export const drift = {
  id: 'drift', name: 'Story that sways', subject: 'PSAD', topic: 'psad.reinforced-concrete-beams-and-columns',
  hint: 'Drag the top of the story to the side. The black frame shows where it ends up.',
  vars: { d: range('First movement', 1, 30, 0.5, 'mm'), P: range('Vertical load of the story', 2000, 12000, 200, 'kN'), V: range('Story shear', 240, 800, 10, 'kN') },
  start: { d: 14, P: 7000, V: 300 },
  solve: (v) => { const r = swayColumn({ ...v, l: 3.5, Mns: 30, Ms: 100 }); return { ...r, end: v.d * r.ds }; }, figure: figLiveDrift,
  drag: { drift: (x) => ({ d: storyDrift(x) }) },
  stats: (v, r) => [['Stability index Q', n3(r.Q)], ['Magnifier', n3(r.ds), 'moment'], ['Movement in the end', `${n3(r.end)} mm`, 'shear'], ['Moment of 30 + 100 becomes', `${n3(r.M)} kN·m`]],
  look: (v, r) => `The shear pushes the story over a little. The vertical load then stands off center and pushes it farther, and that adds more moment again. All these steps add up to 1/(1 − Q). ${r.Q <= 0.05 ? 'Q is not more than 0.05 here, so the code lets you treat the story as one that does not sway.' : r.ds <= 1.5 ? 'Q is more than 0.05, so the sway moments must be magnified.' : 'The magnifier is over 1.5, so the simple formula is no longer allowed. The story needs stiffer columns or a shear wall.'} The story is 3.5 m high.`,
};

export const tank = {
  id: 'tank', name: 'Water tank in the wind', subject: 'PSAD', topic: 'psad.application-of-governing-codes',
  hint: 'Drag the tank up and down. Then empty it with the slider for the weight.',
  vars: { H: range('Middle of the tank', 6, 20, 0.5, 'm'), V: range('Wind speed', 20, 85, 1, 'm/s'), b: range('Side of the square of posts', 2, 6, 0.5, 'm'), W: range('Weight of tank and water', 80, 850, 10, 'kN') },
  start: { H: 14, V: 60, b: 4, W: 80 },
  solve: (v) => towerWind({ ...v, K: 1, G: 0.85, C: 0.7, D: 5, h: 4 }), figure: figLiveTank,
  drag: { height: (x, y) => ({ H: tankHeight(y) }) },
  stats: (v, r) => [['Velocity pressure', `${n3(r.q)} kPa`], ['Moment at the ground', `${n3(r.M)} kN·m`, 'moment'], [r.up > 0 ? 'Uplift at a windward foot' : 'Push at a windward foot', `${n3(Math.abs(r.up))} kN`, 'shear'], ['Push at a leeward foot', `${n3(r.down)} kN`]],
  look: (v, r) => `The force of the wind grows with the square of its speed: twice the speed gives four times the force. ${r.up > 0 ? 'The windward feet want to leave the ground, so anchor bolts must hold them down.' : 'The weight keeps all four feet on the ground.'} An empty tank is the dangerous one for uplift, and a full tank is the dangerous one for the leeward posts. The tank is 5 m across and 4 m high, and weighs 80 kN when it is empty.`,
};

export const wet = {
  id: 'wet', name: 'Slope after rain', subject: 'HGE', topic: 'hge.slope-stability',
  hint: 'Drag the water table up from the rock.',
  vars: { hw: range('Water above the rock', 0, 4, 0.1, 'm'), b: range('Slope', 8, 35, 1, '°'), c: range('Cohesion', 0, 20, 1, 'kPa'), f: range('Friction angle', 20, 40, 1, '°') },
  start: { hw: 1.5, b: 22, c: 5, f: 30 },
  solve: (v) => partWetSlope({ ...v, H: 4, g: 18, gs: 20 }), figure: figLiveWet,
  drag: { water: (x, y, v) => ({ hw: waterInSlope(y, v) }) },
  stats: (v, r) => [['Factor of safety', n3(r.FS), 'moment'], ['With no water', n3(r.dry)], ['Pore pressure', `${n3(r.u)} kPa`, 'shear'], ['Effective stress on the rock', `${n3(r.s)} kPa`]],
  look: (v, r) => `${r.FS < 1 ? 'The slope slides: the soil pulls harder than the rock surface can hold.' : r.FS < 1.5 ? 'The slope stands, but with less than the usual margin of 1.5.' : 'The slope is safe.'} Water does two things at once. It makes the soil heavier, and it lifts the soil off the rock, so there is less friction. This is why hillsides fail after days of rain, and why drains are often the cheapest repair. The soil is 4 m thick, measured vertically.`,
};

export const night = {
  id: 'night', name: 'Town water by day and night', subject: 'HGE', topic: 'hge.water-supply',
  hint: 'Drag the water level in the tank. Then change the flow.',
  vars: { E: range('Water level above the street', 16, 60, 0.5, 'm'), Q: range('Flow now', 1, 70, 1, 'L/s'), D: range('Main', 150, 350, 10, 'mm'), z: range('Tap above the street', 2, 14, 1, 'm') },
  start: { E: 45, Q: 45, D: 200, z: 8 },
  solve: (v) => { const { V, hf } = nightPressure({ Q: v.Q, D: v.D, L: 1200, f: 0.02, z: v.z, p: 1 }); return { V, hf, day: 9.81 * (v.E - hf - v.z), night: 9.81 * (v.E - v.z) }; }, figure: figLiveNight,
  drag: { level: (x, y) => ({ E: tankLevel(y) }) },
  stats: (v, r) => [['Speed in the main', `${n3(r.V)} m/s`], ['Head lost on the way', `${n3(r.hf)} m`, 'shear'], ['Pressure at the tap now', r.day > 0 ? `${n3(r.day)} kPa` : 'no water', 'moment'], ['Pressure at night', `${n3(r.night)} kPa`]],
  look: (v, r) => `The sloping line shows how high the water would rise in open tubes along the main. ${r.day <= 0 ? 'It falls below the tap, so the main cannot bring this flow and the tap runs dry. Raise the tank or use a larger main.' : r.day < 140 ? 'The tap has little pressure left. People on upper floors complain first.' : 'The tap has enough pressure.'} The loss grows with the square of the flow and falls with the fifth power of the diameter. At night nobody uses water, the line goes flat, and the pipes carry their highest pressure. The main is 1,200 m long.`,
};

export const tree = {
  id: 'tree', name: 'Curve past a tree', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag the tree. The curve must just pass it.',
  vars: { d: range('Tree from the meeting point', 6, 40, 0.5, 'm'), w: range('Tree off the middle line', -35, 35, 1, '°'), I: range('Deflection angle', 40, 100, 2, '°') },
  start: { d: 18, w: 12, I: 70 },
  solve: (v) => { const r = curveThroughPoint({ I: v.I, d: v.d, q: 90 - v.I / 2 + v.w }); return { ...r, Lc: (r.R * v.I * Math.PI) / 180, middle: v.d / (1 / Math.cos((v.I * Math.PI) / 360) - 1) }; }, figure: figLiveTree,
  drag: { tree: (x, y) => treePlace(x, y) },
  stats: (v, r) => [['Radius', `${n3(r.R)} m`, 'shear'], ['Tangent distance', `${n3(r.T)} m`], ['Length of the curve', `${n3(r.Lc)} m`], ['Radius if the tree were on the middle line', `${n3(r.middle)} m`]],
  look: (v, r) => `Only one curve touches both roads and passes the tree on the side where the roads meet. ${Math.abs(v.w) < 3 ? 'The tree is near the middle line, so the short formula with the external distance gives almost the same radius.' : 'The tree is off the middle line. The external distance is then not the distance to the tree, and the radius comes from a quadratic equation.'} A tree farther from the meeting point allows a larger radius, and a larger radius is safer at speed.`,
};

export const uneven = {
  id: 'uneven', name: 'Uneven vertical curve', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag the start or the end of the curve.',
  vars: { L1: range('Length before', 20, 120, 2, 'm'), L2: range('Length after', 20, 120, 2, 'm'), g1: range('Grade before', -6, 6, 0.5, '%'), g2: range('Grade after', -6, 6, 0.5, '%') },
  start: { L1: 60, L2: 110, g1: 4, g2: -3 },
  solve: (v) => {
    const { h } = unequalCurve(v); const p = (200 * h) / v.L1; const at = v.g1 - p; let peak = null; let level = 0; // at: grade under the point of intersection
    if (v.g1 * v.g2 < 0) { if (v.g1 * at <= 0) { const x = (v.g1 * v.L1 * v.L1) / (200 * h); peak = x - v.L1; level = (v.g1 / 100) * peak - h * (x / v.L1) ** 2; } else { const x = (-v.g2 * v.L2 * v.L2) / (200 * h); peak = v.L2 - x; level = (v.g2 / 100) * peak - h * (x / v.L2) ** 2; } }
    return { h, at, peak, level };
  },
  figure: figLiveUneven,
  drag: { start: (x) => ({ L1: curveEnd(x) }), end: (x) => ({ L2: curveEnd(x) }) },
  stats: (v, r) => [[r.h < 0 ? 'Curve above the point' : 'Curve below the point', `${n3(Math.abs(r.h))} m`], ['Grade where the parabolas meet', `${minus(n3(r.at))}%`], [v.g1 > v.g2 ? 'Highest point' : 'Lowest point', r.peak === null ? 'none on the curve' : `${n3(Math.abs(r.peak))} m ${r.peak < 0 ? 'before' : 'after'}`, 'shear'], ['With two equal parts', `${n3((Math.abs(v.g1 - v.g2) * (v.L1 + v.L2)) / 800)} m`]],
  look: (v, r) => `Two parabolas meet under the point where the grades cross, and both have the same slope there, so a car feels no kink. That common slope is parallel to the straight line from the start to the end of the curve. ${v.L1 === v.L2 ? 'With equal lengths this is the ordinary vertical curve.' : 'Engineers use unequal lengths when a bridge or a crossing leaves less room on one side.'} ${r.peak === null ? 'The road only climbs or only falls here, so there is no highest or lowest point on the curve.' : 'The small circle marks the highest or lowest point, where rain water needs a drain on a sag.'}`,
};
