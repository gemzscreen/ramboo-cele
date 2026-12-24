// Live Figures added in v1.103.0: tower crane, step ladder, wall held by strips, narrow stretch of a stream, survey drone, building on a lot.
// The format of a definition is in figures.js.
import { trolleyCrane } from '../models/trolleyCrane.js';
import { tiedLadder } from '../models/tiedLadder.js';
import { stripFill } from '../models/stripFill.js';
import { narrowStream } from '../models/narrowStream.js';
import { droneMap } from '../models/droneMap.js';
import { plotChoice } from '../models/plotChoice.js';
import { figLiveTower, towerReach, towerLoad, figLiveSteps, stepsFoot, stepsAlong, figLiveStrips, stripsLength, stripsHeight, figLiveNarrows, narrowsWidth, figLiveDrone, droneHeight, droneOverlap, figLivePlot, plotWidth } from '../figures/liveCranesAndStrips.js';
import { n3, range } from './parts.js';

export const tower = {
  id: 'tower', name: 'Tower crane', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the trolley along the arm, or the dot on the chart.',
  vars: { r: range('Reach', 5, 50, 1, 'm'), P: range('Load', 5, 100, 1, 'kN'), C: range('Counterweight', 60, 320, 10, 'kN') },
  start: { r: 30, P: 40, C: 160 },
  solve: (v) => trolleyCrane({ ...v, W: 600, J: 80, c: 13, j: 18, b: 2.5 }), figure: figLiveTower,
  drag: { trolley: (x) => ({ r: towerReach(x) }), chart: (x, y) => ({ r: towerReach(x), P: towerLoad(y) }) },
  stats: (v, r) => [['Load that tips it at this reach', `${n3(r.Pt)} kN`, 'moment'], ['Safety with the load', n3(r.F)], ['Safety without a load', n3(r.Fb)], ['Moment in the mast', `${n3(Math.abs(r.M))} kN·m ${r.M >= 0 ? 'to the load' : 'to the back'}`, 'shear']],
  look: (v, r) => `The crane stands on a base 5 m wide and is not tied down. Base and mast weigh 600 kN, the long arm 80 kN, which acts 18 m in front of the mast. The counterweight hangs 13 m behind the mast. It pulls the crane back, so that the load may pull it forward. The same load does more harm farther out: only load times distance counts. So the limit falls along a curve, and every crane has a load chart. Near the mast, the ropes and the arm set the limit of a real crane, not tipping. ${r.M >= 0 ? `Now the mast bends toward the load with ${n3(r.M)} kN·m.` : `Now the counterweight is stronger and the mast bends to the back with ${n3(-r.M)} kN·m.`} With no load at all, ${r.B >= 0 ? `it bends to the back with ${n3(r.B)} kN·m` : 'the long arm is still stronger than this small counterweight'}. The safety with the load is the tipping load divided by the load. Without a load it is the moment that holds the crane divided by the moment of the counterweight, both about the rear edge. Wind and the swing of the load are left out.`,
};

export const steps = {
  id: 'steps', name: 'Step ladder with a chain', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the person up the ladder, or the front foot outward.',
  vars: { s: range('Person, part of the leg', 0.1, 1, 0.05, ''), a: range('Half of the foot distance', 0.3, 1.2, 0.05, 'm'), k: range('Chain, part of the leg', 0.1, 0.85, 0.05, ''), W: range('Person', 0.5, 1.5, 0.05, 'kN') },
  start: { s: 0.6, a: 0.7, k: 0.4, W: 0.8 },
  solve: (v) => tiedLadder({ ...v, l: 2.5 }), figure: figLiveSteps,
  drag: { person: (x, y, v) => ({ s: stepsAlong(y, v) }), foot: (x) => ({ a: stepsFoot(x) }) },
  stats: (v, r) => [['Pull in the chain', `${n3(r.T)} kN`, 'moment'], ['Front foot', `${n3(r.RA)} kN`, 'shear'], ['Rear foot', `${n3(r.RB)} kN`, 'shear'], ['Height', `${n3(r.h)} m`]],
  look: (v, r) => `Both legs are 2.5 m long and hinged at the top. The floor is taken as smooth, so it only pushes up. The rear foot carries ${n3(r.RB)} kN, although nobody stands on that side: the hinge passes the load on. This push tries to turn the rear leg outward, and only the chain holds it. About the hinge, ${n3(r.RB)}(${v.a.toFixed(2)}) = T(${n3(r.h * (1 - v.k))}), so T = ${n3(r.T)} kN. The pull grows when the person climbs, when the feet stand farther apart and when the chain is fixed higher up. A real floor has friction and helps, but wet tiles do not. With a chain on each side of the ladder, each takes about half of this pull. The weight of the ladder is left out.`,
};

export const strips = {
  id: 'strips', name: 'Wall held by strips', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag the end of the strips, or the top of the wall.',
  vars: { H: range('Height of the wall', 4, 8, 0.1, 'm'), L: range('Length of the strips', 2.5, 8, 0.1, 'm'), sv: range('Strips apart, up', 0.4, 1, 0.1, 'm'), q: range('Friction angle of the fill', 28, 40, 1, '°') },
  start: { H: 6, L: 5, sv: 0.5, q: 34 },
  solve: (v) => stripFill({ ...v, sh: 0.6, g: 18, a: 22, w: 100, t: 1.5, fy: 240 }), figure: figLiveStrips,
  drag: { end: (x) => ({ L: stripsLength(x) }), top: (x, y) => ({ H: stripsHeight(y) }) },
  stats: (v, r) => [['Safety against pulling out', n3(r.Fp), 'moment'], ['Safety against yielding', n3(r.Fb), 'shear'], ['Largest pull in a strip', `${n3(r.T)} kN`], ['Rows of strips', `${r.n}`]],
  look: (v, r) => `The facing is thin. The steel strips and the friction of the fill on them do the work. The strips are 100 mm wide and 0.6 m apart along the wall, and 1.5 mm of their thickness is left after years of rust. Their steel yields at 240 MPa. The fill weighs 18 kN/m³, is level, drained and carries no load, and the friction angle between it and a strip is 22°. A wedge of fill, ${n3(v.H * r.k)} m wide at the top, wants to slide out. Only the part of a strip behind this wedge can hold it. The deepest strip has the largest pull, ${n3(r.T)} kN, so it is the first to yield. The top strip has the shortest part behind the wedge, so it is the first to slip out. Longer strips help against slipping. More rows help against both.`,
};

export const narrows = {
  id: 'narrows', name: 'Bridge that narrows a stream', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the lower bridge wall inward.',
  vars: { b: range('Opening of the bridge', 3, 8, 0.1, 'm'), Q: range('Flow', 10, 50, 1, 'm³/s') },
  start: { b: 5, Q: 20 },
  solve: (v) => narrowStream({ ...v, B: 8, y: 2 }), figure: figLiveNarrows,
  drag: { gap: (x, y) => ({ b: narrowsWidth(y) }) },
  stats: (v, r) => [['Depth under the bridge', `${n3(r.y2)} m`, 'shear'], ['Speed under the bridge', `${n3(r.V2)} m/s`, 'moment'], ['Depth before the bridge', `${n3(r.y1)} m`], ['Least opening with no rise', `${n3(r.bm)} m`]],
  look: (v, r) => `The stream is 8 m wide on a level bed, and farther down the river keeps it 2 m deep. ${r.choked ? `The opening is smaller than ${n3(r.bm)} m, so the water needs more energy to get through. It takes it by rising ${n3(r.rise)} m before the bridge. In the opening it flows at the critical depth of ${n3(r.y2)} m. Downstream of the bridge it falls and jumps back to the river level.` : `${v.b >= 8 ? 'Without a narrow part nothing changes.' : `In the opening the water flows faster, and its surface drops to ${n3(r.y2)} m. The speed is paid for with depth, so the surface goes down where many people expect it to go up.`} The water before the bridge does not rise as long as the opening is at least ${n3(r.bm)} m.`} Losses at the walls are left out. They always add a little rise.`,
};

export const drone = {
  id: 'drone', name: 'Survey drone', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag the first drone up or down, or the second one sideways.',
  vars: { H: range('Height', 40, 120, 1, 'm'), p: range('Overlap', 50, 90, 1, '%'), V: range('Speed', 3, 15, 0.5, 'm/s') },
  start: { H: 80, p: 70, V: 8 },
  solve: (v) => droneMap({ ...v, w: 13.2, f: 8.8, px: 5472 }), figure: figLiveDrone,
  drag: { first: (x, y) => ({ H: droneHeight(y) }), next: (x, y, v) => ({ p: droneOverlap(x, v) }) },
  stats: (v, r) => [['Ground in one photo', `${n3(r.G)} m`, 'shear'], ['Move between photos', `${n3(r.B)} m`, 'moment'], ['Time between photos', `${n3(r.t)} s`], ['Ground in one pixel', `${n3(r.c)} cm`]],
  look: (v, r) => `The camera has a sensor 13.2 mm long and a focal length of 8.8 mm, so each photo shows 1.5 times the height: ${n3(r.G)} m of ground. The long side of the photo, 5472 pixels, lies along the flight here. With ${v.p}% overlap only ${n3(r.B)} m of it is new. Each point then shows up in ${n3(r.s)} photos on average, seen from different places. That is how the computer finds its height, much as two eyes do. One kilometer of flight takes ${r.n} photos. A higher flight needs fewer photos but shows less detail: one pixel now covers ${n3(r.c)} cm. Many countries, the Philippines among them, limit such flights to about 120 m.`,
};

export const plot = {
  id: 'plot', name: 'Smallest lot for a building', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag the side of the building to change its shape.',
  vars: { w: range('Width of the building', 8, 30, 0.1, 'm'), a: range('Strip at each side', 1, 4, 0.5, 'm'), b: range('Strip at front and rear', 1, 6, 0.5, 'm') },
  start: { w: 20, a: 2, b: 4 },
  solve: (v) => plotChoice({ ...v, A: 240 }), figure: figLivePlot,
  drag: { side: (x) => ({ w: plotWidth(x) }) },
  stats: (v, r) => [['Lot', `${n3(r.S)} m²`, 'moment'], ['Smallest lot', `${n3(r.best.S)} m²`, 'shear'], ['Best width', `${n3(r.best.w)} m`], ['Depth of the building', `${n3(r.d)} m`]],
  look: (v, r) => `The building always covers 240 m². Around it, ${v.a.toFixed(1)} m must stay open at each side and ${v.b.toFixed(1)} m at the front and at the rear. A narrow building makes the side strips long, and a wide one makes the front and rear strips long. The least lot lies between, where the curve is level: its slope is zero at a width of √(${v.a.toFixed(1)} × 240/${v.b.toFixed(1)}) = ${n3(r.best.w)} m. ${v.a === v.b ? 'With equal strips the best building is a square.' : 'With unequal strips the best building is not a square. The wider strips should lie along its shorter sides.'} Close to the best width the curve is flat, so a small change of shape costs almost nothing.`,
};
