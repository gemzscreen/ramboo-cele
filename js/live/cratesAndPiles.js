// Live Figures added in v1.74.0: crate that slides or tips, gate that opens by itself, hydraulic jack, nine piles, earthquake on each floor and level between two rods.
// The format of a definition is in figures.js.
import { pushCrate } from '../models/pushCrate.js';
import { selfOpeningGate } from '../models/selfOpeningGate.js';
import { jackLift } from '../models/jackLift.js';
import { ninePiles } from '../models/ninePiles.js';
import { floorForces } from '../models/floorForces.js';
import { tiltedLevel } from '../models/tiltedLevel.js';
import { figLiveCrate, pushHeight, figLiveTipGate, gateWater, gateShaft, figLiveJack, handPlace, figLivePiles, capPlace, figLiveFloors, floorsFrom, figLiveLevel, levelPlace } from '../figures/liveCratesAndPiles.js';
import { n3, range } from './parts.js';

export const crate = {
  id: 'crate', name: 'Slide or tip?', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the push up and down the back of the crate.',
  vars: { y: range('Height of the push', 0.1, 2.5, 0.05, 'm'), f: range('Friction', 0.1, 0.8, 0.05, ''), b: range('Width', 0.4, 1.4, 0.1, 'm'), h: range('Height', 1, 2.5, 0.1, 'm') },
  start: { y: 0.8, f: 0.4, b: 0.8, h: 2 },
  tidy: (v) => ({ ...v, y: Math.min(v.y, v.h) }),
  solve: (v) => pushCrate({ ...v, W: 2 }), figure: figLiveCrate,
  drag: { push: (x, y) => ({ y: pushHeight(y) }) },
  stats: (v, r) => [['Push that slides it', `${n3(r.slide)} kN`, 'shear'], ['Push that tips it', `${n3(r.tip)} kN`, 'moment'], ['It tips when pushed above', `${n3(r.top)} m`], ['Floor force to the front edge', `${n3(Math.max(0, r.x))} m`]],
  look: (v, r) => `The crate weighs 2 kN. The smaller push wins: ${n3(r.P)} kN, and the crate ${r.tips ? 'tips' : 'slides'}. As you push higher, the upward force of the floor moves to the front edge. ${r.tips ? 'It has reached the edge and can go no farther, so the crate turns.' : `It still has ${n3(r.x)} m to go.`} The weight does not decide which comes first. Only the width and the friction do: the limit is b/(2μ)${r.top >= v.h ? ', and here it is above the top, so this crate always slides on an even floor.' : '.'}`,
};

export const tipgate = {
  id: 'tipgate', name: 'Gate that opens by itself', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the water up until the gate turns. Then move the shaft.',
  vars: { y: range('Water above the gate', 0, 5, 0.1, 'm'), a: range('Shaft above the bottom', 0.4, 1.4, 0.05, 'm'), h: range('Height of the gate', 1.6, 3, 0.1, 'm') },
  start: { y: 1, a: 0.9, h: 2 },
  solve: (v) => selfOpeningGate({ ...v, b: 1.5 }), figure: figLiveTipGate,
  drag: { water: (x, y, v) => ({ y: gateWater(y, v) }), shaft: (x, y) => ({ a: gateShaft(y) }) },
  stats: (v, r) => [['Force of the water', `${n3(r.F)} kN`, 'shear'], ['Center of pressure above the bottom', `${n3(r.c)} m`], [r.M > 0 ? 'Moment that opens it' : 'Moment that holds it shut', `${n3(Math.abs(r.M))} kN·m`, 'moment'], ['It opens with water above it of', r.at === Infinity ? 'never' : r.at < 0 ? 'less than 0 m' : `${n3(r.at)} m`]],
  look: (v, r) => `The gate is 1.5 m wide. The center of pressure starts at a third of the height when the water is at the top edge, and climbs toward the middle as the water rises. It never reaches the middle. ${r.at === Infinity ? 'This shaft is at the middle or above it, so the water can only press the gate shut.' : r.at < 0 ? 'This shaft is below a third of the height, so the gate opens before the water even reaches its top.' : r.M > 0 ? 'It is now above the shaft, so the upper part wins and the gate turns.' : 'It is still below the shaft, so the lower part wins and presses the gate on its stop.'}`,
};

export const jack = {
  id: 'jack', name: 'Hydraulic jack', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the hand along the lever. Then change the pistons.',
  vars: { L: range('Hand to the pivot', 200, 900, 10, 'mm'), P: range('Force of the hand', 50, 400, 10, 'N'), D: range('Lifting piston', 60, 300, 10, 'mm'), d: range('Pump piston', 15, 50, 5, 'mm'), W: range('Load', 5, 150, 5, 'kN') },
  start: { L: 600, P: 100, D: 120, d: 30, W: 20 },
  solve: (v) => jackLift({ ...v, c: 50, s: 30 }), figure: figLiveJack,
  drag: { hand: (x) => ({ L: handPlace(x) }) },
  stats: (v, r) => [['This hand can lift', `${n3(r.can)} kN`, 'shear'], ['Force needed for the load', `${n3(r.need)} N`, 'moment'], ['Oil pressure under the load', `${n3(r.p)} MPa`], ['One stroke lifts it by', `${n3(r.up)} mm`]],
  look: (v, r) => `The lever multiplies the force by ${n3(v.L / 50)} and the pistons by ${n3(r.k)}. Nothing is free: a stroke of 30 mm at the pump lifts the load only ${n3(r.up)} mm, so 100 mm takes ${Math.ceil(100 / r.up - 1e-9).toLocaleString('en-US')} strokes. The pressure is the same everywhere in the oil. It depends on the load and on the large piston, not on the hand.`,
};

export const piles = {
  id: 'piles', name: 'Column on nine piles', subject: 'PSAD', topic: 'psad.footings',
  hint: 'Drag the column away from the middle of the group.',
  vars: { x: range('Column to the right', -1, 1, 0.05, 'm'), y: range('Column to the front', -1, 1, 0.05, 'm'), P: range('Load', 900, 5400, 100, 'kN'), s: range('Spacing', 0.9, 1.8, 0.1, 'm') },
  start: { x: 0.2, y: 0.1, P: 2700, s: 1.2 },
  solve: ninePiles, figure: figLivePiles,
  drag: { column: (x, y) => capPlace(x, y) },
  stats: (v, r) => [['Most loaded pile', `${n3(r.most)} kN`, 'moment'], ['Least loaded pile', `${n3(r.least)} kN`, 'shear'], ['With the column in the middle', `${n3(v.P / 9)} kN`], ['Load that 600 kN piles allow here', `${n3((v.P * 600) / r.most)} kN`]],
  look: (v, r) => `With the column in the middle every pile carries the same. Each step away adds load on one side and takes it from the other, and the pile in the corner gets both steps. ${r.least < 0 ? 'A pile is now pulled up. It needs bars that are anchored in the cap.' : r.most - r.least < 1 ? 'Here all nine carry the same.' : `The most loaded pile carries ${n3((100 * r.most) / (v.P / 9) - 100)}% more than the mean.`} The middle pile never changes. Wider spacing helps, because the same moment is held with longer arms. The cap is taken as stiff, and its weight is part of the load.`,
};

export const floors = {
  id: 'floors', name: 'Earthquake on each floor', subject: 'PSAD', topic: 'psad.application-of-governing-codes',
  hint: 'Drag the roof up to add floors.',
  vars: { n: range('Floors', 2, 12, 1, ''), B: range('Width of the building', 6, 24, 1, 'm'), q: range('Base shear, share of the weight', 5, 30, 1, '%'), h: range('Height of each floor', 3, 4.5, 0.1, 'm') },
  start: { n: 6, B: 14, q: 12, h: 3.2 },
  solve: (v) => floorForces({ ...v, w: 1500 }), figure: figLiveFloors,
  drag: { roof: (x, y, v) => ({ n: floorsFrom(y, v) }) },
  stats: (v, r) => [['Base shear', `${n3(r.V)} kN`, 'shear'], ['Force on the top floor', `${n3(r.F[v.n - 1])} kN`], ['Overturning moment', `${n3(r.M)} kN·m`, 'moment'], ['Safety against overturning', n3(r.safe)]],
  look: (v, r) => `Every floor weighs 1500 kN, but the forces grow with the height, because the top swings the most. The shear adds up from the roof down, so the ground floor carries all of it. ${r.Ft > 0 ? `The period is ${n3(r.T)} s, above 0.7 s, so NSCP adds ${n3(r.Ft)} kN at the top for the whip of a tall frame.` : `The period is ${n3(r.T)} s, not above 0.7 s, so no extra force is put at the top.`} The overturning moment grows almost with the square of the height, but the weight only with the height.`,
};

export const level = {
  id: 'level', name: 'Level between two rods', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag the level to the middle and watch the error.',
  vars: { x: range('Level from rod A', 5, 75, 1, 'm'), t: range('Tilt of the line of sight', -0.5, 0.5, 0.05, 'mm per m'), d: range('B is higher than A by', -1, 1, 0.1, 'm') },
  start: { x: 20, t: 0.2, d: 0.4 },
  solve: (v) => tiltedLevel({ ...v, D: 80 }), figure: (v, r) => figLiveLevel({ ...v, D: 80 }, r),
  drag: { level: (x) => ({ x: levelPlace(x, { D: 80 }) }) },
  stats: (v, r) => [['Reading on A', `${r.a.toFixed(3)} m`], ['Reading on B', `${r.b.toFixed(3)} m`], ['Rise that you would write down', `${r.rise.toFixed(3).replace('-', '−')} m`, 'shear'], ['Error', `${n3(r.err).replace('-', '−')} mm`, 'moment']],
  look: (v, r) => `The rods are 80 m apart. ${v.t === 0 ? 'The line of sight is level now, so unequal distances do no harm.' : ''} A line of sight that rises a little gives readings that are too large, and more so on the farther rod. ${v.x === 40 ? 'In the middle both readings are wrong by the same amount, and the difference is exactly right.' : v.t === 0 ? 'Give it a small tilt to see the error grow.' : `The rods are ${v.x} and ${80 - v.x} m away, so the two errors do not cancel.`} This is why levels are set midway, and why the two-peg test compares a reading from the middle with one from the end. The tilt is drawn much larger than it is.`,
};
