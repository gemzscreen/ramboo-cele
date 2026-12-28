// Plumbing Live Figures, water supply: tanks and pump, suction lift, throat in a pipe, deep well, artesian water, air chamber, pressure tank, roof tank.
// The format of a definition is in figures.js. They belong to no board topic, so topic is null.
import { roofTankDay } from '../models/roofTankDay.js';
import { suctionLiftPump } from '../models/suctionLiftPump.js';
import { throatFlow } from '../models/throatFlow.js';
import { deepWellPump } from '../models/deepWellPump.js';
import { artesianLevel } from '../models/artesianLevel.js';
import { airChamber } from '../models/airChamber.js';
import { airCushionTank } from '../models/airCushionTank.js';
import { roofTankPressure } from '../models/roofTankPressure.js';
import { figLiveDaytanks, dayTime, clock, figLiveSuctionlift, pumpHeight, figLiveThroat, throatWide, throatHead, figLiveSubmersible, wellDepth, figLiveArtesian, artesianPlace, artesianHead, figLiveArrester, chamberTime, figLivePressuretank, pressureTime, figLiveRoofpressure, roofHeight } from '../figures/livePlumbingSupply.js';
import { n3, range } from './parts.js';

const n0 = (x) => Math.round(x).toLocaleString('en-US');
const subject = 'Plumbing'; const topic = null;

export const daytanks = {
  id: 'daytanks', name: 'Ground tank to roof tank', subject, topic,
  hint: 'Press play on the hour, or drag the point through the day.',
  vars: { t: range('Hour of the day', 0, 24, 0.1, 'h'), q: range('Pump', 20, 120, 5, 'L/min'), n: range('Persons', 5, 60, 1, ''), c: range('Street supply', 0, 30, 1, 'L/min') },
  start: { t: 7, q: 60, n: 25, c: 4 },
  solve: roofTankDay, figure: figLiveDaytanks,
  drag: { time: (x) => ({ t: dayTime(x) }) },
  stats: (v, r) => [['Water in the roof tank', `${n0(r.roof)} L`, 'shear'], ['Water in the ground tank', `${n0(r.ground)} L`], ['Pump starts since midnight', `${r.starts}`], ['Water missed at the taps', `${n0(r.short)} L`, 'moment']],
  look: (v, r) => `It is ${clock(v.t)}. The roof tank holds 2,000 L and the ground tank 5,000 L. A float switch starts the pump when the roof tank is down to 30% and stops it at 95%. Each person uses 150 L a day, most of it in the early morning and the evening. The use is ${n0(150 * v.n)} L a day and the street can give ${n0(1440 * v.c)} L. The roof tank covers the peaks, so the pump can be small. The ground tank covers the hours when the use is higher than the supply, which is steady here. At midnight the roof tank is 60% full and the ground tank 80%.`,
};

export const suctionlift = {
  id: 'suctionlift', name: 'Pump above a tank', subject, topic,
  hint: 'Drag the pump up until it starts to rattle.',
  vars: { z: range('Pump above the water', -2, 9, 0.1, 'm'), Q: range('Flow', 1, 8, 0.1, 'L/s'), D: range('Suction pipe', 40, 100, 5, 'mm') },
  start: { z: 3, Q: 3, D: 50 },
  solve: suctionLiftPump, figure: figLiveSuctionlift,
  drag: { pump: (x, y) => ({ z: pumpHeight(y) }) },
  stats: (v, r) => [['Suction head there (NPSH)', `${n3(r.NPSHa).replace('-', '−')} m`, 'shear'], ['Suction head needed', `${n3(r.NPSHr)} m`], ['Gauge at the pump inlet', r.NPSHa > 0 ? `${n3(r.p).replace('-', '−')} kPa` : 'no steady flow', 'moment'], ['Speed in the suction pipe', `${n3(r.V)} m/s`]],
  look: (v, r) => `A pump does not pull water up. It lowers the pressure at its inlet, and the air on the tank pushes the water in. That push is worth about 10.3 m of water at sea level, and the lift, the friction and the vapor pressure of the water (0.43 m at 30 °C) are taken from it. This pump needs ${n3(r.NPSHr)} m at ${v.Q.toFixed(1)} L/s, taken here as 1.5 + 0.05Q²; the real one is on the curve of the maker. ${r.zmax === null ? 'With this pipe no place is low enough.' : r.zmax < -2 ? 'With this pipe the pump would have to stand more than 2 m below the water.' : `With this pipe it starts to rattle ${n3(Math.abs(r.zmax))} m ${r.zmax < 0 ? 'below' : 'above'} the water, so keep it about 1 m lower than that.`} The suction pipe is 3 m longer than the lift. A wider and shorter one helps.`,
};

export const throat = {
  id: 'throat', name: 'Bernoulli in a pipe', subject, topic,
  hint: 'Drag the wall of the throat to make it narrower.',
  vars: { D2: range('Throat', 50, 100, 1, 'mm'), Q: range('Flow', 2, 15, 0.5, 'L/s'), p1: range('Pressure in the pipe', 10, 60, 1, 'kPa') },
  start: { D2: 60, Q: 8, p1: 40 },
  solve: (v) => throatFlow({ ...v, D1: 100 }), figure: figLiveThroat,
  drag: { throat: (x, y) => ({ D2: throatWide(y) }), head: (x, y) => ({ p1: throatHead(y) }) },
  stats: (v, r) => [['Speed in the throat', `${n3(r.V2)} m/s`, 'shear'], ['Pressure in the throat', `${n3(r.p2).replace('-', '−')} kPa`, 'moment'], ['Speed in the pipe', `${n3(r.V1)} m/s`], ['Drop of the water in the tube', `${n3(r.h1 - r.h2)} m`]],
  look: (v, r) => `The pipe is 100 mm wide. The same flow must pass the throat, so the water runs ${n3(r.V2 / r.V1)} times as fast there. Its pressure turns into speed: the tube at the throat stands ${n3(r.h1 - r.h2)} m lower. The red energy line stays level because friction is left out. In a real pipe it falls a little, and the water behind the throat does not climb all the way back. A venturi meter reads the drop to find the flow.`,
};

export const submersible = {
  id: 'submersible', name: 'Deep well and its pump', subject, topic,
  hint: 'Drag the pump, or raise the flow until it runs dry.',
  vars: { Q: range('Flow', 1, 15, 0.5, 'L/s'), d: range('Pump below the ground', 20, 100, 1, 'm'), sw: range('Water at rest below the ground', 5, 60, 1, 'm'), T: range('Transmissivity', 40, 300, 10, 'm²/day') },
  start: { Q: 5, d: 60, sw: 25, T: 80 },
  solve: deepWellPump, figure: figLiveSubmersible,
  drag: { rest: (x, y) => ({ sw: wellDepth(y) }), pump: (x, y) => ({ d: wellDepth(y) }) },
  stats: (v, r) => [['Drawdown', `${n3(r.s)} m`, 'moment'], ['Pumping level below the ground', `${n3(r.level)} m`], ['Water above the pump', r.over > 0 ? `${n3(r.over)} m` : 'none', 'shear'], ['Power of the pump', r.over > 0 ? `${n3(r.P)} kW` : 'runs dry']],
  look: (v, r) => `The aquifer lies 110 to 130 m deep between clays, and its water rises to ${v.sw} m below the ground. Pumping lowers the water most at the well and less and less around it, up to 300 m away. Transmissivity tells how easily the aquifer gives water: half of it doubles the drawdown. The pump lifts from the pumping level, not from the level at rest, and here up to a tank 15 m above the ground, with 60% efficiency. Friction in the pipe and in the well screen is left out. The well is 0.2 m wide. By the drawdown alone, ${n3(r.Qmax)} L/s would leave 5 m of water above the pump. The screen, the casing and the pumping test set a lower limit.`,
};

export const artesian = {
  id: 'artesian', name: 'Aquifers and artesian wells', subject, topic,
  hint: 'Drag the well along the valley, or the water level in the hills.',
  vars: { x: range('Well from the hills', 1, 9, 0.1, 'km'), H: range('Water level in the hills', 60, 105, 1, 'm'), i: range('Fall of the pressure level', 2, 8, 0.1, 'm/km'), w: range('Depth to shallow water', 1, 8, 0.5, 'm') },
  start: { x: 5, H: 80, i: 5, w: 4 },
  solve: artesianLevel, figure: figLiveArtesian,
  drag: { well: (x) => ({ x: artesianPlace(x) }), rain: (x, y) => ({ H: artesianHead(y) }) },
  stats: (v, r) => [['Water of the deep well', `${n3(r.u)} m above sea`, 'moment'], ['Ground at the well', `${n3(r.g)} m above sea`], [r.over > 0 ? 'Pressure at the ground' : 'Water below the ground', r.over > 0 ? `${n3(r.p)} kPa` : `${n3(-r.over)} m`, 'shear'], ['Water of the shallow well', `${n3(r.table)} m above sea`]],
  look: (v, r) => `Rain enters the deep aquifer in the hills, where it comes to the surface. Farther down a layer of clay closes it, so its water is under pressure. The red line shows how high the water would rise in a well. It falls along the way because the flow loses head. ${r.over > 0 ? `Here it is ${n3(r.over)} m above the ground, so the well flows without a pump.` : `Here it is ${n3(-r.over)} m below the ground. The well is still artesian, because its water rises above the aquifer, but it needs a pump.`} The shallow well beside it only reaches the free ground water above the clay. Such a well is the first to be spoiled by septic tanks.`,
};

export const arrester = {
  id: 'arrester', name: 'Water hammer and air chamber', subject, topic,
  hint: 'Press play on the time, or drag the point.',
  vars: { t: range('Time after closing', 0, 2, 0.01, 's'), V: range('Speed before', 0.5, 3, 0.1, 'm/s'), L: range('Length of the pipe', 5, 50, 1, 'm'), C: range('Air at line pressure', 0.1, 2, 0.1, 'L') },
  start: { t: 0.1, V: 1.5, L: 20, C: 0.5 },
  solve: airChamber, figure: figLiveArrester,
  drag: { time: (x) => ({ t: chamberTime(x) }) },
  stats: (v, r) => [['Bang without the chamber', `${n0(r.bang)} kPa`, 'moment'], ['Highest pressure with it', `${n0(r.peak)} kPa`, 'shear'], ['Pressure at the faucet now', `${n0(r.p)} kPa`], ['Air in the chamber now', `${n3(r.air)} L`]],
  look: (v, r) => `The faucet shuts at once. Without a chamber the water stops in an instant, and a wave runs through the pipe at about 1,200 m/s and back, as in metal pipe; in plastic it is much slower and the bang smaller. The pressure at the faucet swings by ${n0(r.bang)} kPa above and below the 300 kPa of the line, until it reaches the vapor pressure on the low side, and the whole cycle takes only ${n3(r.T)} s. With a chamber the water flows on into it and squeezes the air like a spring, so the ${n3(r.E)} J of the moving water are taken up slowly. The pipe is 16 mm inside. Friction, which makes the swing die out, is left out. The air is taken to keep its temperature; in a fast squeeze the peak is somewhat higher. Its volume is counted at the pressure of the line, so a plain chamber filled at the pressure of the open air must be about four times as large. The air dissolves in the water with time, so a plain chamber must be drained and refilled. An arrester with a piston keeps its air.`,
};

export const pressuretank = {
  id: 'pressuretank', name: 'Pressure tank', subject, topic,
  hint: 'Press play on the time and watch the gauge and the pump.',
  vars: { t: range('Time', 0, 30, 0.1, 'min'), U: range('Water used', 5, 45, 1, 'L/min'), VT: range('Size of the tank', 50, 500, 10, 'L'), p1: range('Pump starts at', 140, 300, 5, 'kPa') },
  start: { t: 2, U: 20, VT: 200, p1: 200 },
  solve: airCushionTank, figure: figLivePressuretank,
  drag: { time: (x) => ({ t: pressureTime(x) }) },
  stats: (v, r) => [['Pressure now', `${n0(r.p)} kPa`, 'moment'], ['Water in the tank now', `${n3(r.water)} L`, 'shear'], ['Water between the two pressures', `${n3(r.Vd)} L`], ['Pump starts in an hour', `${n3(r.starts)}`]],
  look: (v, r) => `The time starts with the tank just filled. The pump gives 50 L/min. It starts at ${v.p1} kPa and stops at ${v.p1 + 140} kPa. In between the squeezed air pushes the water out, so the pump can rest. Pressure times volume of the air stays the same, with the pressure counted from vacuum: add 101 kPa to the gauge. Of the ${v.VT} L only ${n3(r.Vd)} L are water you can use before the pump starts again. The air is charged to ${v.p1 - 14} kPa while the tank is empty of water. The pump starts most often when the use is half of what it gives.`,
};

export const roofpressure = {
  id: 'roofpressure', name: 'Roof tank and the floors below', subject, topic,
  hint: 'Drag the roof tank up, or add floors.',
  vars: { h: range('Water above the top tap', 1, 15, 0.5, 'm'), n: range('Floors', 2, 20, 1, ''), Q: range('Flow to the top floor', 0.2, 2, 0.1, 'L/s'), D: range('Pipe', 25, 65, 1, 'mm') },
  start: { h: 4, n: 10, Q: 0.6, D: 40 },
  solve: roofTankPressure, figure: figLiveRoofpressure,
  drag: { tank: (x, y, v) => ({ h: roofHeight(y, v) }) },
  stats: (v, r) => [['Top tap, water running', `${n3(r.top)} kPa`, 'shear'], ['Top tap, no flow', `${n3(r.top0)} kPa`], ['Lowest tap, no flow', `${n3(r.low0)} kPa`, 'moment'], ['Loss in the pipe', `${n3(r.hf)} m`]],
  look: (v, r) => `Every meter of water gives 9.81 kPa. The floors are 3 m apart, so each floor down has 29 kPa more. The top floor has the least pressure and also loses some to friction: ${n3(r.hf)} m in ${v.h + 10} m of straight pipe at ${n3(r.V)} m/s, with fittings left out. Raise the tank, widen the pipe or add a small booster pump for the top floors. The lowest floors have the opposite problem. Plumbing codes ask for a pressure regulator above about 550 kPa (80 psi), the dashed line.`,
};
