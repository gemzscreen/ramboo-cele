// Plumbing Live Figures, drainage: P-trap, S-trap, soil stack, sloping drain, toilet tank, septic tank.
// The format of a definition is in figures.js. They belong to no board topic, so topic is null.
import { trapSeal } from '../models/trapSeal.js';
import { basinSiphon } from '../models/basinSiphon.js';
import { soilStack } from '../models/soilStack.js';
import { houseDrain } from '../models/houseDrain.js';
import { flushTank } from '../models/flushTank.js';
import { septicYears } from '../models/septicYears.js';
import { figLivePtrap, trapPressure, figLiveStrap, siphonDrop, figLiveStack, stackWide, figLiveDrainslope, drainSlope, figLiveToilettank, flushTime, figLiveSeptic, septicVolume } from '../figures/livePlumbingDrain.js';
import { n3, range } from './parts.js';

const n0 = (x) => Math.round(x).toLocaleString('en-US');
const subject = 'Plumbing'; const topic = null;

export const ptrap = {
  id: 'ptrap', name: 'P-trap and its seal', subject, topic,
  hint: 'Drag the pressure in the drain to either side.',
  vars: { s: range('Suction in the drain', -150, 150, 1, 'mm'), H: range('Depth of the seal', 25, 100, 1, 'mm'), days: range('Days without use', 0, 60, 1, 'days') },
  start: { s: 25, H: 50, days: 0 },
  solve: trapSeal, figure: figLivePtrap,
  drag: { pressure: (x) => ({ s: trapPressure(x) }) },
  stats: (v, r) => [['Seal left when it is over', `${n3(r.left)} mm`, 'shear'], ['Suction it can take', `${n3(r.suck)} mm`, 'moment'], ['Push it can take', `${n3(r.push)} mm`], ['Lost by drying', `${n3(r.a)} mm`]],
  look: (v, r) => `The water in the bend closes the way for the gas of the sewer. Water that falls in the stack pulls or pushes the air in the drain, and the two levels then differ by that pressure, in mm of water. Minus on the slider means push. With suction in a full trap the drain side cannot rise, since it runs over, so the whole difference comes off the fixture side: a full trap takes a suction equal to its seal. With push both sides move by half, so it takes twice its seal. The water that ran over is lost, and the next suction finds a weaker trap. A vent keeps the pressure near zero. Drying is taken as 1 mm a day; air conditioning and wind make it faster. Plumbing codes ask for a seal of about 50 to 100 mm.`,
};

export const strap = {
  id: 'strap', name: 'S-trap that empties itself', subject, topic,
  hint: 'Press play on the time. Then add the vent and play it again.',
  vars: { t: range('Time', 0, 20, 0.1, 's'), h: range('Drop after the trap', 0, 1000, 10, 'mm'), vent: range('Vent (0 no, 1 yes)', 0, 1, 1, ''), H: range('Depth of the seal', 50, 100, 1, 'mm') },
  start: { t: 3, h: 400, vent: 0, H: 50 },
  solve: basinSiphon, figure: figLiveStrap,
  drag: { drop: (x, y) => ({ h: siphonDrop(y) }) },
  stats: (v, r) => [['Seal now', `${n3(r.seal)} mm`, 'shear'], ['Pull on the trap', `${n3(r.pull)} mm`, 'moment'], ['Flow out of the basin', `${n3(r.Q)} L/s`], ['Basin empty after', `${n3(r.te)} s`]],
  look: (v, r) => `The basin holds 12 L and the pipe is 32 mm wide. ${v.vent ? 'The vent lets air in behind the trap. The falling water cannot pull, the basin empties a little more slowly, and the trap stays full. Without the vent the drop would pull the trap empty. A vent can clog, so plumbing codes do not allow S-traps at all.' : v.h === 0 ? 'Without a drop after the trap nothing hangs in the pipe to pull it empty.' : `Without a vent the water in the drop hangs on the water in the trap and pulls it over, up to ${v.h} mm of suction. The basin empties fast, with a gurgle, and then the trap itself is sucked ${r.left === 0 ? 'dry' : `down to ${n3(r.left)} mm`}.` + ' This is the worst case, with a pipe that runs full, and it is why plumbing codes do not allow S-traps.'} The basin outlet is 250 mm above the trap. A P-trap runs almost level to a vented pipe instead, so it has no drop right behind it.`,
};

export const stack = {
  id: 'stack', name: 'Soil stack', subject, topic,
  hint: 'Raise the flow, or drag the wall of the pipe.',
  vars: { Q: range('Flow', 0.5, 12, 0.1, 'L/s'), D: range('Pipe', 75, 150, 1, 'mm') },
  start: { Q: 4, D: 100 },
  solve: soilStack, figure: figLiveStack,
  drag: { wall: (x) => ({ D: stackWide(x) }) },
  stats: (v, r) => [['Speed of the water', `${n3(r.v)} m/s`, 'shear'], ['Reached after a fall of', `${n3(r.Lt)} m`], ['Share of the pipe with water', `${n3(100 * r.r)}%`, 'moment'], ['Flow at 7/24 full', `${n3(r.Qmax)} L/s`]],
  look: (v, r) => `The water does not fill the stack. It clings to the wall as a ring ${n3(r.film)} mm thick, with a core of air in the middle. Friction on the wall soon balances the weight, so the water does not go faster in a tall building: here it reaches ${n3(r.v)} m/s after ${n3(r.Lt)} m, about one floor or less. The water drags the air along, so fresh air must come from the vent at the top. Above about 7/24 of the pipe the water starts to close the core. The formulas are those of Wyly and Eaton for cast-iron stacks. Pipe tables of the code give smaller flows for a branch at one floor.`,
};

export const drainslope = {
  id: 'drainslope', name: 'Slope of a soil pipe', subject, topic,
  hint: 'Drag the low end of the pipe.',
  vars: { S: range('Slope', 0.5, 4, 0.1, '%'), Q: range('Flow', 0.5, 10, 0.1, 'L/s'), D: range('Pipe', 75, 200, 5, 'mm') },
  start: { S: 2, Q: 2, D: 100 },
  solve: houseDrain, figure: figLiveDrainslope,
  drag: { fall: (x, y) => ({ S: drainSlope(y) }) },
  stats: (v, r) => [['Speed of the water', `${n3(r.V)} m/s`, 'shear'], ['Depth of the water', r.full ? 'full' : `${n3(100 * r.y)}% of the pipe`], ['Flow when half full', `${n3(r.Qh)} L/s`], ['Drag on the bottom', `${n3(r.tau)} Pa`, 'moment']],
  look: (v, r) => `The water must be fast enough to carry the solids, at least about 0.6 m/s, and the pipe should run no more than about half full, so that air can pass above. Codes ask for at least 2%, which is 2 cm in each meter, and allow 1% only for pipes of 100 mm or more, with approval. A wider pipe at the same flow does not help the solids: the water spreads out, becomes shallow and slows down. Manning's n is taken as 0.012 at every depth, and the flow as steady. A real flush is a short wave that flattens on its way.${r.full ? ' Here the pipe runs full and the water backs up toward the fixtures.' : ''}`,
};

export const toilettank = {
  id: 'toilettank', name: 'Toilet tank and flush', subject, topic,
  hint: 'Press play on the time after the flush.',
  vars: { t: range('Time after the flush', 0, 90, 0.5, 's'), V: range('Tank water of one flush', 3, 9, 0.5, 'L'), q: range('Fill valve', 2, 12, 0.5, 'L/min') },
  start: { t: 1, V: 6, q: 7 },
  solve: (v) => { const r = flushTank(v); const at = (t) => [t, flushTank({ ...v, t }).y]; return { ...r, curve: [0, r.td / 3, (2 * r.td) / 3, r.td, Math.min(90, r.ready), 90].map(at) }; }, figure: figLiveToilettank,
  drag: { time: (x) => ({ t: flushTime(x) }) },
  stats: (v, r) => [['Water left in the tank', `${n3(0.06 * r.y)} L`, 'shear'], ['Flow into the bowl now', `${n3(r.out)} L/s`, 'moment'], ['Flapper shuts after', `${n3(r.td)} s`], ['Ready again after', `${n3(r.ready)} s`]],
  look: (v, r) => `The handle lifts the flapper, and the tank pours into the bowl at up to ${n3(r.peak)} L/s. That is about ${n0((60 * r.peak) / v.q)} times what the fill valve gives, which is the reason for a tank. In a siphon bowl, as drawn, the fast water fills the trap, a siphon starts and pulls everything out. A washdown bowl is pushed clean instead. When the tank has dropped enough the flapper falls shut. The flush counted here is what the tank loses; the fill valve adds a little while it runs. The float has opened that valve, and it closes again as the float rises. The pipe in the middle is the overflow. In a real tank a small part of the fill goes through it to restore the water in the bowl.`,
};

export const septic = {
  id: 'septic', name: 'Septic tank through the years', subject, topic,
  hint: 'Press play on the years, or drag the end wall of the tank.',
  vars: { yr: range('Years since it was emptied', 0, 10, 0.1, 'years'), n: range('Persons', 4, 30, 1, ''), V: range('Size of the tank', 1.5, 10, 0.1, 'm³'), q: range('Waste water of a person', 50, 200, 10, 'L/day') },
  start: { yr: 3, n: 8, V: 4, q: 120 },
  solve: septicYears, figure: figLiveSeptic,
  drag: { size: (x) => ({ V: septicVolume(x) }) },
  stats: (v, r) => [['Sludge and scum', `${n3(r.S)} m³`, 'moment'], ['The water stays', `${n3(r.hours)} hours`, 'shear'], ['Half of the tank is taken after', `${n3(r.half)} years`], ['Waste water in a day', `${n3(r.day)} m³`]],
  look: (v, r) => `The tank works by letting the water rest. Solids sink and form sludge, grease floats and forms scum, and the clearer water in the middle leaves through a tee that dips below the scum. Two thirds of the tank lie before the wall, which stops the solids. Bacteria digest part of the sludge, and what stays is taken as 40 L a year for each person. As it grows, less room is left and the water rests for a shorter time. It should stay at least a day. The tank does not make the water clean: it still carries germs, so the soil or a further treatment must finish the work, far from any well (25 m is the usual rule).`,
};
