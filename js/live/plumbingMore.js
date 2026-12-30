// More plumbing Live Figures (v1.143.0): lift pit, drain field, hose in a pail, grease trap, water heater, gutter and downspout, flat roof, well near a septic tank, faucets used at once.
// The format of a definition is in figures.js. They belong to no board topic, so topic is null.
import { liftPit } from '../models/liftPit.js';
import { soakTrench } from '../models/soakTrench.js';
import { backSiphon } from '../models/backSiphon.js';
import { greaseTrap } from '../models/greaseTrap.js';
import { heaterExpansion } from '../models/heaterExpansion.js';
import { roofDrain } from '../models/roofDrain.js';
import { flatRoof } from '../models/flatRoof.js';
import { wellPlume } from '../models/wellPlume.js';
import { fixtureUse } from '../models/fixtureUse.js';
import { figLiveLiftpit, pitTime, figLiveDrainfield, fieldWater, fieldLength, figLiveBackflow, hoseHeight, figLiveGreasetrap, trapLength, figLiveHeater, heaterDegrees, figLiveDownspout, gutterDepth, figLiveFlatroof, roofTime, figLiveWellplume, wellAway, figLiveFixtures, busyTime } from '../figures/livePlumbingMore.js';
import { n3, range } from './parts.js';

const n0 = (x) => Math.round(x).toLocaleString('en-US');
const minus = (s) => s.replace('-', '−');
const subject = 'Plumbing'; const topic = null;

export const liftpit = {
  id: 'liftpit', name: 'Sewage lift pit', subject, topic,
  hint: 'Press play on the time and watch the floats start the pump.',
  vars: { t: range('Time', 0, 30, 0.1, 'min'), qi: range('Waste water coming in', 0.2, 4, 0.1, 'L/s'), qp: range('Pump', 2, 8, 0.5, 'L/s'), V: range('Water between the floats', 100, 1500, 50, 'L') },
  start: { t: 4, qi: 1, qp: 4, V: 400 },
  solve: liftPit, figure: figLiveLiftpit,
  drag: { time: (x) => ({ t: pitTime(x) }) },
  stats: (v, r) => [['Depth in the pit', `${n3(r.level)} m`, 'shear'], ['Pump starts in an hour', r.starts === null ? 'runs without stopping' : n3(r.starts), 'moment'], ['Time to fill', `${n3(r.tf)} min`], ['Each run of the pump', r.te === null ? 'does not stop' : `${n3(r.te)} min`]],
  look: (v, r) => `Toilets below the level of the street sewer drain into a pit, and a pump lifts the waste water up. The upper float starts the pump and the lower one stops it before it sucks air. The pit has 1.2 m² of floor. ${r.te === null ? 'Here more comes in than the pump can lift, so the level keeps rising.' : `Between the floats lie ${v.V} L. They fill in ${n3(r.tf)} min, and the pump needs ${n3(r.te)} min to clear them, because water keeps coming while it runs.`} A small pit makes the pump start often. A pit that is too large keeps the waste water so long that it rots and smells. Starts are most frequent when the inflow is half of what the pump lifts. The check valve keeps the pipe from emptying back. Real pits have two pumps, a high-water alarm and a vent. Never climb into one: the gas can kill.`,
};

export const drainfield = {
  id: 'drainfield', name: 'Drain field after a septic tank', subject, topic,
  hint: 'Drag the length of the trench, or the ground water.',
  vars: { L: range('Length of trench', 5, 100, 1, 'm'), Q: range('Water in a day', 300, 3000, 50, 'L'), s: range('What the soil takes', 8, 50, 1, 'L/m² a day'), g: range('Ground water below the trench', 0, 3, 0.1, 'm') },
  start: { L: 60, Q: 900, s: 30, g: 1.8 },
  solve: soakTrench, figure: figLiveDrainfield,
  drag: { water: (x, y) => ({ g: fieldWater(y) }), length: (x) => ({ L: fieldLength(x) }) },
  stats: (v, r) => [['Trench needed', `${n3(r.need)} m`, 'moment'], ['Bottom in use', `${n3(100 * r.wet)}%`, 'shear'], ['Water standing in the trench', `${n3(r.h)} m`], ['Soil above the ground water', `${v.g.toFixed(1)} m`]],
  look: (v, r) => `The water of a septic tank is still full of germs. The soil does the last cleaning, if the water passes slowly through soil that is not soaked. The trench is 0.6 m wide with gravel and a pipe with holes. Its bottom alone takes ${n0(0.6 * v.s * v.L)} L a day at this length. ${r.h > 0.45 ? `The sides would need ${n3(r.h)} m of water to take the rest, more than the trench can hold.` : r.h > 0 ? `More comes, so the water rises to ${n3(r.h)} m until the sides take the rest.` : 'That is enough, and nothing stands in the gravel.'} A percolation test uses clean water. The design rate is set much lower, because a slimy layer grows on the soil: here from 8 for heavy clay to 50 for sand. At least 1.2 m of soil should remain between the trench and the ground water in the wet season.`,
};

export const backflow = {
  id: 'backflow', name: 'Hose that sucks dirty water back', subject, topic,
  hint: 'Lower the pressure in the main and watch the pail.',
  vars: { p: range('Pressure in the main', -60, 200, 5, 'kPa'), h: range('Faucet above the main', 1, 10, 0.1, 'm'), b: range('Vacuum breaker (0 no, 1 yes)', 0, 1, 1, '') },
  start: { p: 10, h: 5, b: 0 },
  solve: backSiphon, figure: figLiveBackflow,
  drag: { faucet: (x, y) => ({ h: hoseHeight(y) }) },
  stats: (v, r) => [[r.Q < 0 ? 'Drawn out of the pail' : 'Flow into the pail', `${n3(Math.abs(r.Q))} L/min`, 'moment'], ['Head toward the pail', `${minus(n3(r.H))} m`, 'shear'], [v.b ? 'Would turn back below' : 'Flow turns back below', `${n3(r.hold)} kPa`], ['Speed in the hose', `${n3(Math.abs(r.V))} m/s`]],
  look: (v, r) => `A fire truck, a broken main or a pump that draws from the line can take the pressure away. The water in the pail stands ${n3(v.h - 0.5)} m above the main, so below ${n3(r.hold)} kPa it ${v.b ? 'would run backward without the breaker' : 'runs backward'}: the full hose works as a siphon, and soap or poison from the pail reaches the drinking water of the street. ${v.b ? 'The vacuum breaker lets air into the pipe as soon as the pressure falls, and the siphon breaks. It does not stop a pump or a higher pressure that pushes water back.' : 'A vacuum breaker at the faucet, or simply a hose that ends above the pail, stops this.'} An air gap is the safest of all. Hose and pipe are 19 mm wide here, and 5 m longer than the faucet is high.`,
};

export const greasetrap = {
  id: 'greasetrap', name: 'Grease trap', subject, topic,
  hint: 'Drag the end wall to make the tank longer.',
  vars: { L: range('Length of the tank', 0.6, 2.5, 0.1, 'm'), Q: range('Flow from the kitchen', 0.2, 3, 0.1, 'L/s'), d: range('Size of the drops', 50, 200, 5, 'µm'), T: range('Water', 20, 50, 1, '°C') },
  start: { L: 1.2, Q: 1.5, d: 120, T: 30 },
  solve: greaseTrap, figure: figLiveGreasetrap,
  drag: { length: (x) => ({ L: trapLength(x) }) },
  stats: (v, r) => [['Drops of this size caught', `${n3(100 * r.part)}%`, 'shear'], ['The drops rise at', `${n3(r.vs)} mm/s`, 'moment'], ['Always caught from', `${n3(r.dmin)} µm`], ['The water stays', `${n3(r.stay)} min`]],
  look: (v, r) => `Grease is lighter than water, so its drops float up while the water crosses the tank. 1,000 µm are one millimeter. A drop that reaches the top before the outlet is caught; the others leave under the baffle. The tank is 0.6 m wide with 0.6 m of water. The depth does not matter for the share caught, only the area seen from above: ${n3(0.6 * v.L)} m² here. A drop twice as large rises four times as fast. Dish soap breaks the grease into tiny drops, and these pass. Warmer water is thinner and lets the drops rise faster, but above about 50 °C the grease stays melted and goes through, to harden in the cold pipe behind. The rise follows Stokes' law, which is a little too high for the largest drops.`,
};

export const heater = {
  id: 'heater', name: 'Water heater and expansion tank', subject, topic,
  hint: 'Drag the temperature up and watch the gauge.',
  vars: { T: range('Water', 20, 95, 1, '°C'), V: range('Heater', 50, 300, 10, 'L'), C: range('Expansion tank', 0, 24, 1, 'L'), p0: range('Pressure of the line', 200, 500, 10, 'kPa') },
  start: { T: 60, V: 100, C: 8, p0: 300 },
  solve: heaterExpansion, figure: figLiveHeater,
  drag: { heat: (x, y) => ({ T: heaterDegrees(y) }) },
  stats: (v, r) => [['Pressure', `${n0(r.p)} kPa`, 'moment'], ['The water grows by', `${n3(r.dV)} L`, 'shear'], ['Out of the relief valve', `${n3(r.lost)} L`], ['Tank for at most 700 kPa', `${n3(r.need)} L`]],
  look: (v, r) => `Water grows when it is heated, and it can hardly be squeezed. From 20 °C to ${v.T} °C these ${v.V} L grow by ${n3(r.dV)} L. Behind a check valve the extra water has nowhere to go. ${v.C ? `In the expansion tank it squeezes the air, which was charged to ${v.p0} kPa.` : 'Without an expansion tank the pressure jumps at once until the relief valve opens.'} The valve is set at 1,000 kPa here. It also opens near 99 °C, because water that is much hotter than 100 °C turns to steam in an instant if the tank breaks. Never plug the pipe of a relief valve that drips: find out why it drips. Water above about 49 °C can scald, so fit a mixing valve before the taps. The small stretch of the steel is left out.`,
};

export const downspout = {
  id: 'downspout', name: 'Roof gutter and downspout', subject, topic,
  hint: 'Raise the rain until the gutter runs over.',
  vars: { i: range('Rain', 25, 300, 5, 'mm/h'), A: range('Roof', 20, 200, 5, 'm²'), D: range('Downspout', 50, 150, 5, 'mm'), G: range('Depth of the gutter', 75, 200, 5, 'mm') },
  start: { i: 150, A: 80, D: 75, G: 120 },
  solve: roofDrain, figure: figLiveDownspout,
  drag: { gutter: (x, y) => ({ G: gutterDepth(y) }) },
  stats: (v, r) => [['Water from the roof', `${n3(r.Q)} L/s`, 'shear'], ['Depth needed over the outlet', `${n3(r.h)} mm`, 'moment'], ['Outlet with a full gutter', `${n3(r.Qmax)} L/s`], ['Rain that fills the gutter', `${n0(r.imax)} mm/h`]],
  look: (v, r) => `One millimeter of rain on one square meter is one liter, so ${v.i} mm/h on ${v.A} m² gives ${n3(r.Q)} L/s. The roof area is measured flat, as seen from above. The hole at the bottom of the gutter decides, not the pipe below it: the water needs some depth to push itself in. ${r.weir ? 'At this depth it falls over the edge of the hole as over a weir.' : 'At this depth it fills the hole, and doubling the flow takes four times the depth.'} A wider outlet or a second downspout helps far more than a deeper gutter. Leaves can close half of it. Use the short, hard rain of your place: a burst of 5 to 10 minutes in the Philippines can pass 150 mm/h. The slope of the gutter is not counted.`,
};

export const flatroof = {
  id: 'flatroof', name: 'Flat roof with a clogged drain', subject, topic,
  hint: 'Press play on the time. Then clog the drain and take the scupper away.',
  vars: { t: range('Rain so far', 0, 120, 1, 'min'), i: range('Rain', 25, 300, 5, 'mm/h'), c: range('Drain clogged', 0, 100, 5, '%'), s: range('Scupper (0 no, 1 yes)', 0, 1, 1, ''), A: range('Roof', 30, 300, 5, 'm²') },
  start: { t: 60, i: 120, c: 80, s: 1, A: 100 },
  solve: flatRoof, figure: figLiveFlatroof,
  drag: { time: (x) => ({ t: roofTime(x) }) },
  stats: (v, r) => [['Water on the roof', `${n3(r.y)} mm`, 'shear'], ['Load on the roof', `${n3(r.load)} kPa`, 'moment'], ['Through the drain', `${n3(r.drain)} L/s`], ['Through the scupper', `${n3(r.scupper)} L/s`]],
  look: (v, r) => `The rain brings ${n3(r.rain)} L/s. The drain is 100 mm wide, with the same outlet rule as a gutter, and leaves cover ${v.c}% of it. ${v.s ? 'The scupper is a hole in the parapet, 300 mm wide and 50 mm above the roof. It works only when the drain cannot keep up, and water that pours out of it tells people below that the drain is clogged or too small for the rain.' : 'Without a scupper the water can only rise until it runs over the parapet at 300 mm.'} Every 100 mm of water weighs 0.98 kPa, about as much as the whole live load of many roofs. A roof that bends under it holds still more water, so a flat roof can fail step by step. The roof is taken as level, stiff and empty at the start, under steady rain.`,
};

export const wellplume = {
  id: 'wellplume', name: 'Well near a septic tank', subject, topic,
  hint: 'Press play on the days, or drag the well away.',
  vars: { t: range('Days since the leak began', 0, 200, 1, 'days'), x: range('Well from the tank', 5, 100, 1, 'm'), K: range('Permeability of the soil', 1, 50, 1, 'm/day'), i: range('Fall of the water table', 1, 20, 0.5, 'm/km') },
  start: { t: 40, x: 30, K: 20, i: 5 },
  solve: wellPlume, figure: figLiveWellplume,
  drag: { well: (x) => ({ x: wellAway(x) }) },
  stats: (v, r) => [['Time to the well', `${n0(r.days)} days`, 'moment'], ['The water moves', `${n3(r.v)} m a day`, 'shear'], ['Distance travelled', `${n3(r.front)} m`], ['Germs alive at the well', r.left < 5e-5 ? 'almost none' : `${n3(100 * r.left)}%`]],
  look: (v, r) => `Ground water moves slowly through the pores, downhill along the water table. Only a quarter of the soil is pore space, so the water in it runs four times as fast as the flow divided by the whole area. Germs die on the way: here nine of ten are taken to die every 10 days, though some viruses last longer. A travel time of 50 days is a common rule for a protected well. The usual 25 m between a septic tank and a well is ${r.v * 50 > 25.05 ? `not enough in this soil: 50 days need ${n0(50 * r.v)} m.` : `enough in this soil, since 50 days need only ${n3(50 * r.v)} m.`} Put the well on the side that the ground water comes from. A pump that draws hard can turn the flow around, and cracks in rock or coral let the water pass almost unfiltered. Nitrate does not die off at all.`,
};

export const fixtures = {
  id: 'fixtures', name: 'Faucets used at the same time', subject, topic,
  hint: 'Press play on the minute, then add faucets.',
  vars: { t: range('Minute of the busy hour', 0, 60, 0.1, 'min'), n: range('Faucets', 4, 60, 1, ''), d: range('Each use lasts', 5, 40, 1, 's'), T: range('One use every', 1, 15, 0.5, 'min') },
  start: { t: 12, n: 30, d: 25, T: 4 },
  solve: fixtureUse, figure: figLiveFixtures,
  drag: { time: (x) => ({ t: busyTime(x) }) },
  stats: (v, r) => [['Running now', `${r.on.filter(Boolean).length}`, 'shear'], ['Design for this many at once', `${r.m}`, 'moment'], ['Design flow', `${n3(r.design)} L/s`], ['All open at once', `${n3(r.every)} L/s`]],
  look: (v, r) => `Nobody opens all the faucets of a building together. Each one here runs ${v.d} s in every ${v.T} min, so it is open ${n3(100 * r.p)}% of the time. The pipe is made for the number that is exceeded less than 1% of the time: ${r.m} of ${v.n}. That is ${n3((100 * r.m) / v.n)}% of all of them, and the share falls as the building grows. This is the idea of Roy Hunter, who gave each kind of fixture a weight, the fixture unit, so that toilets, showers and sinks can be added up in one table. The blue line is one random hour. Each faucet gives 0.2 L/s. In a school at recess or a stadium at half time people do not come at random, and this rule gives too little.`,
};
