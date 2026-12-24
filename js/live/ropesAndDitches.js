// Live Figures added in v1.111.0: pole with a guy, pipe that gets hot, load that swings, value of a machine, siphon over a hill, water between ditches.
// The format of a definition is in figures.js.
import { guyPole } from '../models/guyPole.js';
import { hotPipe } from '../models/hotPipe.js';
import { craneSwing } from '../models/craneSwing.js';
import { bookThree } from '../models/bookThree.js';
import { siphonHill } from '../models/siphonHill.js';
import { ditchMound } from '../models/ditchMound.js';
import { figLiveGuy, guyAnchor, guyTop, figLiveHeat, heatGap, heatRise, figLiveSwing, swingRope, swingAngle, figLiveBook, bookYear, bookResale, figLiveSiphon, siphonTop, siphonOut, figLiveDitch, ditchApart, ditchRain } from '../figures/liveRopesAndDitches.js';
import { n3, range } from './parts.js';

export const guy = {
  id: 'guy', name: 'Pole held by a guy', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the block away from the pole, or the top of the pole up.',
  vars: { a: range('Distance of the block', 1.5, 8, 0.1, 'm'), h: range('Height of the pole', 4, 9, 0.1, 'm'), H: range('Pull at the top', 2, 15, 0.5, 'kN') },
  start: { a: 4, h: 6, H: 8 },
  solve: (v) => guyPole({ ...v, W: 30 }), figure: figLiveGuy,
  drag: { block: (x) => ({ a: guyAnchor(x) }), top: (x, y) => ({ h: guyTop(y) }) },
  stats: (v, r) => [['Force in the guy', `${n3(r.T)} kN`, 'shear'], ['Compression in the pole', `${n3(r.N)} kN`, 'moment'], ['Upward pull on the block', `${n3(r.U)} kN`], ['Guy and ground', `${n3(r.q)}°`]],
  look: (v, r) => `The wires on the left pull the top of the pole with ${v.H} kN. The foot is a hinge, so the pole alone would fall over. Only the horizontal part of the guy force works against the pull, and it must also be ${v.H} kN. The guy makes ${n3(r.q)}° with the ground, so its whole force is ${n3(r.T)} kN. Its vertical part, ${n3(r.N)} kN, pulls up at the block and presses the pole down. Drag the block toward the pole: the guy gets steeper, and its force and its vertical part grow. The horizontal part stays the same. The block weighs 30 kN, and the soil in front of it takes the horizontal part. The weights of the pole and the guy are left out.`,
};

export const heat = {
  id: 'heat', name: 'Pipe that gets hot', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the wall on the right to change the gap, or the temperature below.',
  vars: { T: range('Rise of temperature', 0, 50, 1, '°C'), g: range('Gap at the wall', 0, 8, 0.5, 'mm'), L: range('Length of the pipe', 4, 12, 0.5, 'm') },
  start: { T: 30, g: 1, L: 7 },
  solve: (v) => hotPipe({ ...v, A: 1500, i: 40 }), figure: figLiveHeat,
  drag: { wall: (x, y, v) => ({ g: heatGap(x, v) }), heat: (x) => ({ T: heatRise(x) }) },
  stats: (v, r) => [['Free growth', `${n3(r.d)} mm`], ['Stress in the pipe', `${n3(r.s)} MPa`, 'moment'], ['Push on each wall', `${n3(r.P)} kN`, 'shear'], ['It bows sideways at', `${n3(r.sb)} MPa`]],
  look: (v, r) => `The steel pipe has an area of 1500 mm² and a radius of gyration of 40 mm. E is 200 GPa, and α is 11.7 × 10⁻⁶ per °C. Its ends can turn, and the walls do not give way. ${v.T === 0 ? 'Nothing has changed yet, so there is no stress.' : `With free ends it would grow by αLΔT = ${n3(r.d)} mm. `}${v.T === 0 ? '' : r.s0 === 0 ? `The gap of ${v.g} mm has room for that, so there is no stress.` : r.bows ? `The walls allow only ${v.g} mm. The pipe is slender, so at ${n3(r.sb)} MPa it bows to the side. After that the push hardly grows, and further growth goes into the bow. The bow also bends the pipe, and that adds stress which is not counted here.` : `The walls allow only ${v.g} mm, so the rest, ${r.d - v.g < 0.005 ? 'less than 0.01' : n3(r.d - v.g)} mm, is squeezed back. That takes a stress of E(rest)/L = ${n3(r.s)} MPa.`} With no gap the length cancels out: the stress of a straight pipe depends only on the temperature. The gap and the bow are drawn larger than they are.`,
};

export const swing = {
  id: 'swing', name: 'Load that swings on a crane', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the load to the side, up or down.',
  vars: { q: range('Largest angle', 2, 45, 1, '°'), l: range('Rope', 4, 20, 0.5, 'm'), m: range('Load', 0.5, 5, 0.1, 't') },
  start: { q: 15, l: 12, m: 3 },
  solve: craneSwing, figure: figLiveSwing,
  drag: { load: (x, y) => ({ l: swingRope(x, y), q: swingAngle(x, y) }) },
  stats: (v, r) => [['Largest force in the rope', `${n3(r.F)} kN`, 'moment'], ['Speed at the lowest point', `${n3(r.v)} m/s`, 'shear'], ['Time there and back', `${n3(r.P)} s`], ['Reach to each side', `${n3(r.x)} m`]],
  look: (v, r) => `The load hangs still for a moment at each end of the swing, ${n3(r.h)} m above the lowest point. On the way down this height turns into speed: v = √(2gh) = ${n3(r.v)} m/s. At the lowest point the rope must carry the weight of ${n3(r.W)} kN and also bend the path of the load upward, together ${n3(r.F)} kN. That is mg(3 − 2 cos θ), so at the same angle the length of the rope does not matter for the force. It does matter for the time: with a longer rope each swing takes longer. The time shown counts the full angle, so it is up to 4% longer than 2π√(L/g). The mass changes neither the speed nor the time. The drag of the air is left out, and the top of the rope stays in place.`,
};

export const book = {
  id: 'book', name: 'Value of a machine', subject: 'MSTE', topic: 'mste.economics',
  hint: 'Drag the year, or the resale value at the end of the life.',
  vars: { t: range('Age', 0, 12, 1, 'years'), n: range('Life in the books', 3, 12, 1, 'years'), S: range('Resale value at the end', 0.1, 1.5, 0.1, 'million'), C: range('First cost', 2, 5, 0.1, 'million') },
  start: { t: 3, n: 8, S: 0.6, C: 4 },
  solve: (v) => bookThree({ ...v, f: 20 }), figure: figLiveBook,
  drag: { year: (x) => ({ t: bookYear(x) }), resale: (x, y) => ({ S: bookResale(y) }) },
  stats: (v, r) => [['Straight line', `₱${n3(r.sl)} million`, 'shear'], ['Sum of the years’ digits', `₱${n3(r.sy)} million`], ['Double declining balance', `₱${n3(r.dd)} million`, 'moment'], ['Market price', `₱${n3(r.mk)} million`]],
  look: (v, r) => `The books bring the value down from ₱${v.C.toFixed(1)} million to ₱${v.S.toFixed(1)} million over ${v.n} years. The straight line takes the same amount every year, ₱${n3((v.C - v.S) / v.n)} million. The sum of the years’ digits takes ${v.n}/${(v.n * (v.n + 1)) / 2} of this drop in the first year and less each year after. The double declining balance takes ${n3(200 / v.n)}% of what is left each year and stops at the resale value. If it has not come down that far by the last year, the last year takes the rest. The market does not read the books: here the price of a used machine falls 20% a year.`,
};

export const siphon = {
  id: 'siphon', name: 'Siphon over a hill', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the summit up, or the outlet down.',
  vars: { z: range('Summit above the water', 0.5, 8, 0.1, 'm'), h: range('Outlet below the water', 0.5, 8, 0.1, 'm'), D: range('Bore', 50, 300, 10, 'mm') },
  start: { z: 3, h: 4, D: 150 },
  solve: siphonHill, figure: figLiveSiphon,
  drag: { summit: (x, y) => ({ z: siphonTop(y) }), outlet: (x, y) => ({ h: siphonOut(y) }) },
  stats: (v, r) => [['Flow', r.p > 8 ? 'none, it breaks' : `${n3(r.Q)} L/s`, 'shear'], ['Speed in the pipe', r.p > 8 ? 'none' : `${n3(r.V)} m/s`], ['Suction at the summit', `${n3(r.p)} m`, 'moment'], ['Highest summit that works', r.zm > 0 ? `${n3(r.zm)} m` : 'none']],
  look: (v, r) => `The pipe is 40 m long, with the summit halfway. Its friction factor is 0.02, and the entrance loses half a velocity head. Losses in the bends are left out, and the water leaves into the open air. The outlet is ${v.h.toFixed(1)} m below the water in the tank, and this drop drives the flow. The height of the summit does not change the flow, as long as the pipe stays full. But it changes the pressure there: ${v.z.toFixed(1)} m for the height, plus ${n3(r.p - v.z)} m for the speed and the losses on the way up, together ${n3(r.p)} m of water below the air pressure. The air can push water up only about 10 m, and long before that bubbles gather at the summit. Here 8 m is taken as the limit. A lower outlet gives more flow, but it also needs more suction.`,
};

export const ditch = {
  id: 'ditch', name: 'Water between ditches', subject: 'HGE', topic: 'hge.fluid-flow-through-soil-mass',
  hint: 'Drag a ditch outward, or the arrow of the rain down for more rain.',
  vars: { L: range('Distance between ditches', 10, 100, 1, 'm'), N: range('Rain that seeps in', 1, 20, 0.5, 'mm/day'), k: range('Permeability', 0.5, 10, 0.5, 'm/day') },
  start: { L: 50, N: 6, k: 3 },
  solve: (v) => ditchMound({ ...v, H: 1, G: 3 }), figure: figLiveDitch,
  drag: { ditch: (x) => ({ L: ditchApart(x) }), rain: (x, y) => ({ N: ditchRain(y) }) },
  stats: (v, r) => [['Depth from the ground to the highest water', r.h < 3 ? `${n3(3 - r.h)} m` : 'none, it floods', 'moment'], ['Flow from this strip into each ditch', r.h < 3 ? `${n3(r.q)} L/day per m` : 'the soil is full', 'shear'], ['Distance for 1 m of dry soil', `${n3(r.Lm)} m`], ['Water in the ditches', '1 m deep']],
  look: (v, r) => `The soil lies on tight, level clay, 3 m below the ground. The ditches reach down to the clay, and pumps keep the water in them 1 m deep. The rain that seeps in can only leave through the ditches. To flow there, the water needs a slope, so it stands highest halfway: h² = 1² + N(L/2)²/k. ${r.h < 3 ? `Here h = ${n3(r.h)} m above the clay.` : 'Here the formula gives a level at or above the ground, so the soil is full and the field is wet.'} Twice the distance needs four times the permeability for the same water level. The formula takes the flow as level, which holds well when the ditches are far apart compared with the depth of the water. The heights are drawn about ten times larger than the distances.`,
};
