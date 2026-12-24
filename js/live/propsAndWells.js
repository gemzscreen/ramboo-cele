// Live Figures added in v1.107.0: beam with a prop and a gap, sign in the wind, gabion wall, two wells, headlights on a sag curve, risk of a budget.
// The format of a definition is in figures.js.
import { propGap } from '../models/propGap.js';
import { signBase } from '../models/signBase.js';
import { gabionStack } from '../models/gabionStack.js';
import { wellPair } from '../models/wellPair.js';
import { headlightSag } from '../models/headlightSag.js';
import { costRisk } from '../models/costRisk.js';
import { figLiveShore, shoreGap, shoreLoad, figLiveSign, signHeight, signWidth, figLiveGabion, gabionToe, gabionTop, figLivePair, pairApart, pairFlow, figLiveLights, lightsLength, lightsSpeed, figLiveRisk, riskCost } from '../figures/livePropsAndWells.js';
import { n3, range } from './parts.js';

export const shore = {
  id: 'shore', name: 'Beam with a late prop', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the top of the prop down to open a gap, or the load up.',
  vars: { g: range('Gap above the prop', 0, 30, 1, 'mm'), w: range('Load', 10, 40, 1, 'kN/m'), k: range('Stiffness of the prop', 1, 40, 1, 'kN/mm') },
  start: { g: 5, w: 25, k: 10 },
  solve: (v) => propGap({ ...v, L: 8, I: 200 }), figure: figLiveShore,
  drag: { prop: (x, y) => ({ g: shoreGap(y) }), load: (x, y) => ({ w: shoreLoad(y) }) },
  stats: (v, r) => [['Force in the prop', `${n3(r.R)} kN`, 'shear'], ['Sag at midspan', `${n3(r.d)} mm`], ['Largest sagging moment', `${n3(r.Mp)} kN·m`, 'moment'], ['Moment over the prop', `${n3(r.M)} kN·m`]],
  look: (v, r) => `The steel beam spans 8 m (E = 200 GPa, I = 200 × 10⁶ mm⁴). Without the prop it would sag ${n3(r.d0)} mm. ${r.R === 0 ? `The gap of ${v.g} mm is larger than that, so the prop never touches the beam and carries nothing.` : `The prop starts to work only after the beam has come down ${v.g} mm. From then on both move together: the beam sags ${n3(r.d)} mm, and the prop is pressed ${n3(r.R / v.k)} mm shorter. That one equation gives the force of ${n3(r.R)} kN.`} A rigid prop with no gap would take 5/8 of the load, ${n3(5 * v.w)} kN here. A softer prop or a gap lowers this force. ${r.M < 0 ? 'Now the beam bends upward over the prop, so there its top is in tension.' : 'Now the beam sags along its whole length, so its bottom is in tension everywhere.'} The weight of the beam is part of the load. The prop itself must be checked against buckling: many adjustable steel posts carry only 10 to 40 kN.`,
};

export const sign = {
  id: 'sign', name: 'Road sign in the wind', subject: 'PSAD', topic: 'psad.footings',
  hint: 'Drag the sign up, or the edge of the block outward.',
  vars: { H: range('Wind force', 5, 40, 1, 'kN'), h: range('Height of the sign', 3, 8, 0.1, 'm'), B: range('Width of the block', 1.5, 5, 0.1, 'm') },
  start: { H: 12, h: 5, B: 3 },
  solve: (v) => signBase({ Ws: 15, H: v.H, z: v.h + 0.8, B: v.B, L: 2, t: 0.8 }), figure: figLiveSign,
  drag: { sign: (x, y) => ({ h: signHeight(y) }), edge: (x) => ({ B: signWidth(x) }) },
  stats: (v, r) => [['Safety against overturning', n3(r.F), 'moment'], ['Largest soil pressure', r.tips ? 'none, it tips' : `${n3(r.q)} kPa`, 'shear'], ['Part of the block that presses', `${n3((100 * r.c) / v.B)}%`], ['Moment at the base', `${n3(r.M)} kN·m`]],
  look: (v, r) => `The sign and its post weigh 15 kN. The block of concrete (24 kN/m³) is 2 m long into the page and 0.8 m thick, so it weighs ${n3(r.W - 15)} kN. The wind acts ${v.h.toFixed(1)} m above the ground, which is ${n3(v.h + 0.8)} m above the base. The moment shifts the push of the soil by e = ${n3(r.M)}/${n3(r.W)} = ${n3(r.e)} m. ${r.tips ? `That is outside the block, so nothing can hold the sign.` : r.e > v.B / 6 ? `That is more than a sixth of the width, ${n3(v.B / 6)} m, so the windward edge lifts off. Soil cannot pull, and only ${n3(r.c)} m of the block still presses on it.` : `That is within a sixth of the width, ${n3(v.B / 6)} m, so the whole base stays in contact.`} A wider block helps twice: it is heavier and it has a longer arm. The soil at the sides of the block is left out, which is on the safe side. The ground is taken as dry: with water up to the surface the block would lose about 40% of its weight. Sliding and the post itself need their own checks.`,
};

export const gabion = {
  id: 'gabion', name: 'Gabion wall', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag the toe outward, or the top up to add layers.',
  vars: { n: range('Layers, each 1 m high', 2, 5, 1, ''), b: range('Width of the lowest layer', 1, 5, 0.1, 'm'), q: range('Friction angle of the sand', 28, 40, 1, '°') },
  start: { n: 4, b: 2.5, q: 32 },
  solve: (v) => gabionStack({ ...v, p: 30, gs: 25, g: 18, u: 0.6 }), figure: figLiveGabion,
  drag: { toe: (x) => ({ b: gabionToe(x) }), top: (x, y) => ({ n: gabionTop(y) }) },
  stats: (v, r) => [['Safety against sliding', n3(r.Fs), 'shear'], ['Safety against overturning', n3(r.Fo), 'moment'], ['Pressure under the toe', r.x > 0 ? `${n3(r.qt)} kPa` : 'none, it tips'], ['Push of the sand', `${n3(r.Pa)} kN per m`]],
  look: (v, r) => `Gabions are wire baskets filled with stones. The stone weighs 25 kN/m³, but 30% of a basket is empty space, so the wall weighs only ${n3(r.gg)} kN/m³. Each layer is 0.5 m narrower than the one below, but at least 1 m wide. The ground behind is level and carries no traffic. The dry sand weighs 18 kN/m³ and pushes with ½K<sub>a</sub>γH² = ${n3(r.Pa)} kN on each meter of wall, at a third of the height. One more layer would raise this push to ${n3((r.Pa * (v.n + 1) ** 2) / v.n ** 2)} kN. Under the wall the friction factor is 0.6. Rain water flows out through the stones, so above the river level no water pressure builds up. That is the great strength of this wall, as long as a filter cloth keeps the sand in. A flood or a truck near the edge makes the wall less safe. The joints between the layers and the soil below need their own checks.`,
};

export const pair = {
  id: 'pair', name: 'Two wells near each other', subject: 'HGE', topic: 'hge.water-supply',
  hint: 'Drag well B away, or the water level in well A down.',
  vars: { x: range('Distance between the wells', 10, 200, 1, 'm'), Qa: range('Flow of well A', 2, 15, 0.5, 'L/s'), Qb: range('Flow of well B', 0, 15, 0.5, 'L/s') },
  start: { x: 60, Qa: 8, Qb: 8 },
  solve: (v) => wellPair({ ...v, k: 20, b: 10, Ro: 300, rw: 100 }), figure: figLivePair,
  drag: { well: (x) => ({ x: pairApart(x) }), level: (x, y, v) => ({ Qa: pairFlow(y, v) }) },
  stats: (v, r) => [['Drawdown in well A', `${n3(r.sa)} m`, 'moment'], ['Part caused by well B', `${n3(r.ab)} m`, 'shear'], ['Drawdown in well B', `${n3(r.sb)} m`], ['Halfway between them', `${n3(r.mid)} m`]],
  look: (v, r) => `The sand layer is 10 m thick, has a permeability of 20 m/day and lies under tight clay. Each well has a radius of 0.1 m. Before pumping, the water in a well stands 10 m above the top of the sand. Each well lowers this level, most of all at the well itself, and up to 300 m away once the flow is steady. In such a layer the drawdowns simply add up. Well A alone would drop ${n3(r.sa - r.ab)} m. ${v.Qb > 0 ? `Well B adds ${n3(r.ab)} m, ${n3((100 * r.ab) / r.sa)}% of the total, so the pump in well A lifts the water higher and uses more power.` : 'Well B is not pumped now, yet its level falls too, by ' + n3(r.sb) + ' m.'} Distance helps only slowly, because the drawdown follows the logarithm of the distance. The solid line is the real level and the dashed lines show each well alone. Losses at the well screens are left out.`,
};

export const lights = {
  id: 'lights', name: 'Headlights in a dip', subject: 'MSTE', topic: 'mste.highway-engineering',
  hint: 'Drag the end of the curve, or the stopping distance.',
  vars: { L: range('Length of the curve', 40, 400, 5, 'm'), V: range('Speed', 40, 100, 5, 'km/h'), g1: range('Grade down', 1.5, 6, 0.5, '%'), g2: range('Grade up', 1.5, 6, 0.5, '%') },
  start: { L: 120, V: 70, g1: 4, g2: 4 },
  solve: headlightSag, figure: figLiveLights,
  drag: { end: (x) => ({ L: lightsLength(x) }), stop: (x) => ({ V: lightsSpeed(x) }) },
  stats: (v, r) => [['Beam meets the road after', `${n3(r.S)} m`, 'moment'], ['Stopping distance', `${n3(r.D)} m`, 'shear'], ['Least length for this speed', r.Lm > 0 ? `${n3(r.Lm)} m` : 'no limit'], ['Change of grade', `${n3(r.A)}%`]],
  look: (v, r) => `By day a driver sees the whole dip. At night the road is lit only where the beam falls. The lamps are 0.6 m above the road, and the upper edge of the beam rises 1° above the direction of the road under the car. In a dip the road bends up into the beam, and they meet after ${n3(r.S)} m.${r.S > 150 ? ' Real lamps are often too weak to show an object beyond about 150 m, so the lamps set the limit here.' : ''} A longer curve bends more gently and lets the light reach farther. At ${v.V} km/h a car needs ${n3(r.D)} m to stop: 2.5 s to react, then braking at 3.4 m/s² on a level road. Downhill it needs more. ${r.S < v.L ? 'The beam ends inside the curve.' : 'The beam ends beyond the curve, on the straight grade.'} The car is drawn at the start of the curve. The heights are drawn larger than the lengths. Street lights remove this limit, and then comfort or the clearance under a bridge sets the length.`,
};

export const risk = {
  id: 'risk', name: 'Risk of a budget', subject: 'MSTE', topic: 'mste.construction-management-principles-and-methods',
  hint: 'Drag the budget, the most likely cost or the highest cost.',
  vars: { x: range('Budget', 10, 40, 0.5, 'million'), a: range('Lowest cost', 8, 14, 0.5, 'million'), c: range('Most likely cost', 15, 20, 0.5, 'million'), b: range('Highest cost', 21, 40, 0.5, 'million') },
  start: { x: 20, a: 12, c: 16, b: 28 },
  solve: costRisk, figure: figLiveRisk,
  drag: { budget: (x) => ({ x: riskCost(x) }), likely: (x) => ({ c: riskCost(x) }), high: (x) => ({ b: riskCost(x) }) },
  stats: (v, r) => [['Chance of going over the budget', r.p === 0 ? 'none' : `${n3(r.p)}%`, 'moment'], ['Mean cost', `₱${n3(r.m)} million`], ['Enough in 8 of 10 cases', `₱${n3(r.x80)} million`, 'shear'], ['Budget above the most likely cost', v.x > v.c ? `₱${n3(v.x - v.c)} million` : `short by ₱${n3(v.c - v.x)} million`]],
  look: (v, r) => `Three guesses describe the cost: the lowest, the most likely and the highest. The triangle over them has an area of 1, and the part to the right of the budget is the chance that the money runs out. ${r.m > v.c ? `The mean cost, ₱${n3(r.m)} million, is above the most likely one. Many things can make a job more expensive, but few can make it cheaper, so the right side is longer.` : `Here the left side is the longer one, so the mean cost, ₱${n3(r.m)} million, is not above the most likely one. In building work this is rare.`} A budget equal to the most likely cost would be too small in ${n3((100 * (v.b - v.c)) / (v.b - v.a))}% of the cases. Owners often set the budget so that it is enough in 8 of 10 cases. The dot marks the mean.`,
};
