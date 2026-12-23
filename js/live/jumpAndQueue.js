// Live Figures added in v1.29.0: hydraulic jump, braced cut, least-squares line and queue at a signal.
// The format of a definition is in figures.js.
import { hydraulicJump } from '../models/hydraulicJump.js';
import { bracedCut } from '../models/bracedCut.js';
import { lineFive } from '../models/lineFive.js';
import { signalQueue } from '../models/signalQueue.js';
import { figLiveJump, depthBefore, speedFrom, figLiveCut, cutDepth, figLiveFit, valueFrom, figLiveQueue, greenFrom, arrivalsFrom } from '../figures/liveJumpAndQueue.js';
import { n3, range } from './parts.js';

export const jump = {
  id: 'jump', name: 'Hydraulic jump', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the water surface before or after the jump.',
  vars: { y1: range('Depth before', 0.1, 0.6, 0.01, 'm'), v1: range('Speed before', 3, 12, 0.1, 'm/s') },
  start: { y1: 0.3, v1: 6 },
  solve: hydraulicJump, figure: figLiveJump,
  drag: { before: (x, y) => ({ y1: depthBefore(y) }), after: (x, y, v) => ({ v1: speedFrom(y, v) }) },
  stats: (v, r) => [['Froude number before', n3(r.F1), 'shear'], ['Depth after', `${n3(r.y2)} m`], ['Energy lost', `${n3(r.loss)} m`, 'moment'], ['Power lost', `${n3(r.power)} kW/m`]],
  look: (v, r) => `${r.F1 < 1.7 ? 'Close to a Froude number of 1 the jump is only a row of waves and wastes little energy.' : `The jump wastes ${n3((100 * r.loss) / (v.y1 + v.v1 ** 2 / 19.62))}% of the energy of the fast water. That is why spillways end in one.`} The depth after comes from momentum, not from energy, because the energy lost is not known in advance. Level floor, one meter of width, lengths along the flow not to scale.`,
};

export const cut = {
  id: 'cut', name: 'Braced cut', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag a strut or the bottom of the cut.',
  vars: { H: range('Depth of the cut', 6, 10, 0.1, 'm'), a: range('Upper strut below the ground', 0.5, 2, 0.1, 'm'), c: range('Lower strut above the bottom', 0.5, 2, 0.1, 'm'), phi: range('Friction angle', 26, 40, 1, '°') },
  start: { H: 8, a: 1.5, c: 2, phi: 32 },
  solve: (v) => bracedCut({ ...v, s: 3, g: 18 }), figure: figLiveCut,
  drag: { upper: (x, y) => ({ a: cutDepth(y) }), lower: (x, y, v) => ({ c: v.H - cutDepth(y) }), floor: (x, y) => ({ H: cutDepth(y) }) },
  stats: (v, r) => [['Pressure on the wall', `${n3(r.p)} kPa`, 'shear'], ['Upper strut', `${n3(r.upper)} kN`, 'moment'], ['Lower strut', `${n3(r.lower)} kN`, 'moment'], ['Both struts', `${n3(r.load)} kN`]],
  look: (v, r) => `${Math.abs(v.a - v.c) < 0.05 ? 'The struts are placed evenly, so they share the load equally.' : r.upper > r.lower ? 'The upper strut carries more, because it is closer to the middle of the cut than the lower one.' : 'The lower strut carries more, because it is closer to the middle of the cut than the upper one.'} In a braced cut the pressure is taken as uniform, 0.65K<sub>a</sub>γH, not as a triangle. Dry sand of 18 kN/m³, struts 3 m apart along the cut, no support from the soil below the bottom.`,
};

export const fit = {
  id: 'fit', name: 'Least-squares line', subject: 'MSTE', topic: 'mste.engineering-data-analysis',
  hint: 'Drag any of the five points up or down.',
  vars: Object.fromEntries([1, 2, 3, 4, 5].map((i) => [`p${i}`, range(`y at x = ${i}`, 0, 10, 0.1, '')])),
  start: { p1: 2, p2: 5, p3: 3, p4: 8, p5: 7 },
  solve: lineFive, figure: figLiveFit,
  drag: Object.fromEntries([1, 2, 3, 4, 5].map((i) => [`p${i}`, (x, y) => ({ [`p${i}`]: valueFrom(y) })])),
  stats: (v, r) => [['Slope', n3(r.b), 'shear'], ['Intercept', n3(r.a)], ['Sum of squared errors', n3(r.sse), 'moment'], ['Correlation r', r.r === null ? 'none' : n3(r.r)]],
  look: (v, r) => `${r.r === null ? 'Every y is the same, so there is no correlation to speak of.' : Math.abs(r.r) > 0.95 ? 'The points are close to a line, so r is near 1 or −1.' : 'The red squares show how far the points are from the line.'} The line is the one for which the areas of the red squares add up to the least. It always passes through the average point, at x = 3 and y = ${n3(r.mean)}. A point at either end turns the line most.`,
};

export const queue = {
  id: 'queue', name: 'Queue at a signal', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the start of the green or the end of the black line.',
  vars: { q: range('Arrivals', 100, 900, 10, 'veh/h'), C: range('Cycle', 40, 120, 5, 's'), g: range('Green', 10, 80, 1, 's') },
  start: { q: 600, C: 90, g: 40 },
  tidy: (v) => ({ ...v, g: Math.min(v.g, v.C - 10) }),
  solve: signalQueue, figure: figLiveQueue,
  drag: { green: (x, y, v) => ({ g: greenFrom(x, v) }), rate: (x, y) => ({ q: arrivalsFrom(y) }) },
  stats: (v, r) => [['Longest queue', `${n3(r.most)} vehicles`], ['Queue gone after', r.clear === null ? 'not in the green' : `${n3(r.clear)} s of green`], ['Mean delay', `${n3(r.delay)} s`, 'moment'], ['Degree of saturation', n3(r.x), 'shear']],
  look: (v, r) => `${r.x > 1 ? 'More vehicles come in a cycle than the green can pass, so the queue grows with every cycle.' : 'The queue grows in the red and is gone before the green ends.'} The red area is the total delay in vehicle-seconds, and its height at any moment is the queue. One lane, steady arrivals, 1800 vehicles an hour leave while there is a queue.`,
};
