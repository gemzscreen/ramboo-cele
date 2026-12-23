// Live Figures added in v1.25.0: slip surface under a footing, V-notch weir, pump and pipe system, loan
// balance, tangent and secant, and seepage under sheet piles. The format of a definition is in figures.js.
import { stripBearing } from '../models/stripBearing.js';
import { vNotchWeir } from '../models/vNotchWeir.js';
import { pumpSystem } from '../models/pumpSystem.js';
import { loanBalance } from '../models/loanBalance.js';
import { cubicTangent } from '../models/cubicTangent.js';
import { sheetPileSeepage } from '../models/sheetPileSeepage.js';
import { figLiveBearing, footingFrom, figLiveNotch, headFrom, figLivePump, liftFrom, figLiveLoan, yearFrom, figLiveTangent, abscissa, figLiveSeepage, tipFrom, placeFrom } from '../figures/liveWaterAndMoney.js';
import { n3, range } from './parts.js';

const pesos = (thousands) => `₱${Math.round(thousands * 1000).toLocaleString('en-US')}`;

export const bearing = {
  id: 'bearing', name: 'Bearing capacity', subject: 'HGE', topic: 'hge.bearing-capacity',
  hint: 'Drag the edge of the footing.',
  vars: { phi: range('Friction angle', 1, 36, 1, '°'), c: range('Cohesion c', 0, 50, 1, 'kPa'), B: range('Width B', 1, 3, 0.1, 'm'), D: range('Depth of the base', 0.5, 2.5, 0.1, 'm') },
  start: { phi: 25, c: 10, B: 2, D: 1 },
  solve: (v) => stripBearing({ ...v, g: 18 }), figure: figLiveBearing,
  drag: { corner: (x, y) => footingFrom(x, y) },
  stats: (v, r) => [['Ultimate capacity', `${n3(r.qu)} kPa`, 'moment'], ['From cohesion', `${n3(r.cohesion)} kPa`], ['From the soil above', `${n3(r.cover)} kPa`, 'shear'], ['From the width', `${n3(r.weight)} kPa`]],
  look: (v, r) => `${v.phi <= 5 ? 'With almost no friction, a wider footing gains almost nothing in kPa: cohesion does the work.' : r.cover > Math.max(r.cohesion, r.weight) ? 'Here the soil above the base helps most, so a deeper footing gains more than a wider one.' : 'More friction makes the moving mass much longer, and the capacity climbs steeply.'} Strip footing, 18 kN/m³, no water, Vesic’s factor for the width. Terzaghi’s factors are a little different.`,
};

export const notch = {
  id: 'notch', name: 'V-notch weir', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the water surface.',
  vars: { H: range('Head H', 0.05, 0.6, 0.01, 'm'), th: range('Angle of the notch', 30, 120, 5, '°') },
  start: { H: 0.3, th: 90 },
  solve: (v) => vNotchWeir({ ...v, Cd: 0.6 }), figure: figLiveNotch,
  drag: { water: (x, y, v) => ({ H: headFrom(y, v) }) },
  stats: (v, r) => [['Flow Q', `${n3(r.Q)} L/s`, 'shear'], ['Width of the water', `${n3(r.top)} m`], ['Area in the notch', `${n3(r.A * 1e4)} cm²`], ['Flow at twice the head', `${n3(r.flow(2 * v.H))} L/s`, 'moment']],
  look: () => 'The flow grows with the 2.5 power of the head: twice the head gives 5.66 times the flow. That is why a V-notch measures small flows well. A discharge coefficient of 0.60 is assumed.',
};

export const pump = {
  id: 'pump', name: 'Pump and pipe system', subject: 'HGE', topic: 'hge.hydrodynamics',
  hint: 'Drag the static lift on the axis.',
  vars: { z: range('Static lift', 0, 35, 0.5, 'm'), K: range('Pipe resistance', 0.5, 20, 0.5, '×10⁻³'), s: range('Pump speed', 70, 110, 1, '%') },
  start: { z: 15, K: 6, s: 100 },
  solve: (v) => pumpSystem({ ...v, K: v.K / 1000 }), figure: figLivePump,
  drag: { lift: (x, y) => ({ z: liftFrom(y) }) },
  stats: (v, r) => [['Flow', `${n3(r.Q)} L/s`, 'shear'], ['Head of the pump', `${n3(r.H)} m`], ['Lost in the pipes', `${n3(r.friction)} m`, 'moment'], ['Power to the water', `${n3(r.power)} kW`]],
  look: (v, r) => (r.Q === 0 ? 'The lift is as high as the pump can reach at this speed, or higher. No water flows.' : 'The pump works where the two curves cross. Closing a valve raises the resistance and moves that point to the left. Slowing the pump lowers its curve with the square of the speed. This is a typical pump, and resistance is head loss in m divided by the square of the flow in L/s.'),
};

export const loan = {
  id: 'loan', name: 'Loan over the years', subject: 'MSTE', topic: 'mste.economics',
  hint: 'Drag the point along the line of payments.',
  vars: { t: range('Years paid', 0, 25, 0.5, 'years'), r: range('Yearly rate', 3, 24, 0.5, '%'), n: range('Term', 2, 25, 1, 'years'), P: range('Amount borrowed', 100, 5000, 100, 'thousand pesos') },
  start: { t: 5, r: 12, n: 15, P: 1000 },
  tidy: (v) => ({ ...v, t: Math.min(v.t, v.n) }),
  solve: loanBalance, figure: figLiveLoan,
  drag: { time: (x, y, v) => ({ t: yearFrom(x, v) }) },
  stats: (v, r) => [['Monthly payment', pesos(r.A)], ['Still owed', pesos(r.left)], ['Interest paid so far', pesos(r.interest), 'moment'], ['Interest in all', pesos(r.total)]],
  look: (v, r) => `${v.t > 0 && r.interest > r.principal ? 'So far, more has gone to interest (red) than to the loan itself (blue).' : 'Blue is what has come off the loan, red is interest.'} The interest of each month is on the balance still owed, so the first payments are mostly interest. Payments at the end of each month, rate compounded monthly.`,
};

export const tangent = {
  id: 'tangent', name: 'Tangent and derivative', subject: 'MSTE', topic: 'mste.calculus',
  hint: 'Drag either point along the curve.',
  vars: { a: range('Point x', -3.9, 3.9, 0.1, ''), h: range('Step h', 0.1, 4, 0.1, '') },
  start: { a: 1, h: 2 },
  tidy: (v) => ({ ...v, h: Math.max(0.1, Math.min(v.h, Math.round((4 - v.a) * 10) / 10)) }),
  solve: cubicTangent, figure: figLiveTangent,
  drag: { point: (x) => ({ a: abscissa(x) }), second: (x, y, v) => ({ h: abscissa(x) - v.a }) },
  stats: (v, r) => [['y at the point', n3(r.y)], ['Slope of the tangent', n3(r.slope), 'shear'], ['Slope of the secant', n3(r.secant), 'moment'], ['Secant less tangent', n3(r.gap)]],
  look: (v, r) => (Math.abs(r.slope) < 0.08 ? 'The tangent is nearly level here: this is a maximum or a minimum, where the derivative x²/2 − 3/2 is zero, at x = ±√3.' : 'The curve is y = x³/6 − 3x/2. Make the step h smaller: the secant turns toward the tangent, and its slope goes to the derivative x²/2 − 3/2.'),
};

export const seepage = {
  id: 'seepage', name: 'Flow net under sheet piles', subject: 'HGE', topic: 'hge.fluid-flow-through-soil-mass',
  hint: 'Drag the tip of the piles or the point.',
  vars: { H: range('Water above the ground', 0.5, 6, 0.1, 'm'), s: range('Depth of the piles', 2, 7, 0.1, 'm'), x: range('Point, from the wall', -9, 9, 0.2, 'm'), d: range('Point, depth', 0.2, 9, 0.2, 'm') },
  start: { H: 3, s: 4, x: 3, d: 3 },
  solve: sheetPileSeepage, figure: figLiveSeepage,
  drag: { tip: (x, y) => ({ s: tipFrom(y) }), place: (x, y) => placeFrom(x, y) },
  stats: (v, r) => [['Head left at the point', `${n3(r.head)} m`], ['Pore pressure there', `${n3(r.u)} kPa`, 'shear'], ['Exit gradient', n3(r.exit), 'moment'], ['Safety against piping', n3(r.FS)]],
  look: (v, r) => `${r.FS < 1 ? 'The exit gradient beside the wall is above the critical one: the soil boils there. Drive the piles deeper.' : r.FS < 3 ? 'Designers usually want a factor of 3 or more against piping. Deeper piles lower the exit gradient.' : 'Half of the head is lost by the time the water reaches the tip of the piles.'} Blue lines are paths of the water, dotted lines join points of equal head, one-tenth of the head apart. Deep uniform soil of 20 kN/m³.`,
};
