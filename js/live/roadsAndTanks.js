// Live Figures added in v1.37.0: car on a banked curve, retaining wall check, two cost lines, trapezoidal channel,
// swaying building and spinning tank. The format of a definition is in figures.js.
import { carOnCurve } from '../models/carOnCurve.js';
import { wallStability } from '../models/wallStability.js';
import { twoCostLines } from '../models/twoCostLines.js';
import { trapezoidFlow } from '../models/trapezoidFlow.js';
import { groundSway } from '../models/groundSway.js';
import { spinningTank } from '../models/spinningTank.js';
import { figLiveBank, speedAt, bankAt, gripAt, figLiveStability, wallHeightAt, wallWidthAt, figLiveCosts, unitsAt, costAt, figLiveChannel, channelDepth, channelBottom, channelSide, figLiveSway, groundPeriodAt, figLiveSpin, stillAt, spinAt } from '../figures/liveRoadsAndTanks.js';
import { n3, range } from './parts.js';

export const bank = {
  id: 'bank', name: 'Car on a banked curve', subject: 'MSTE', topic: 'mste.highway-engineering',
  hint: 'Drag the speed on the upper bar, the outer edge of the road, or the grip on the lower bar.',
  vars: { V: range('Speed', 10, 150, 1, 'km/h'), e: range('Superelevation', 0, 12, 0.5, '%'), f: range('Side friction available', 0.05, 0.5, 0.01, ''), R: range('Radius', 50, 600, 10, 'm') },
  start: { V: 70, e: 8, f: 0.14, R: 200 },
  solve: carOnCurve, figure: figLiveBank,
  drag: { speed: (x) => ({ V: speedAt(x) }), edge: (x, y) => ({ e: bankAt(y) }), grip: (x) => ({ f: gripAt(x) }) },
  stats: (v, r) => [['Side friction needed', n3(r.need), Math.abs(r.need) > v.f ? 'moment' : 'shear'], ['Highest speed', `${n3(r.top)} km/h`], ['Speed that needs no friction', `${n3(r.free)} km/h`], ['Lowest speed', `${n3(r.low)} km/h`]],
  look: (v, r) => `${r.need > v.f ? 'The tires cannot give this much friction, so the car slides to the outside.' : r.need < -v.f ? 'The road is too steep for this speed and grip, so the car slides to the inside.' : r.need < 0 ? 'The car is slower than the slope was made for, so friction holds it from sliding to the inside.' : v.e === 0 ? 'The road is level across, so friction alone turns the car.' : 'Friction pushes the car toward the inside of the curve and helps the slope to turn it.'} Design counts on a low side friction, about 0.10 to 0.17, for comfort and safety. Tires on a wet road usually have more, but oil or standing water can take it to 0.2 or less. The formula is e + f = V²/(127R), and the slope is drawn twice as steep as it is.`,
};

export const stability = {
  id: 'stability', name: 'Retaining wall check', subject: 'HGE', topic: 'hge.lateral-earth-pressures',
  hint: 'Drag the top of the wall, the heel or the front of the stem.',
  vars: { H: range('Height with the base', 3, 7, 0.1, 'm'), B: range('Width of the base', 1.2, 5.5, 0.1, 'm'), T: range('Toe', 0.2, 1.5, 0.1, 'm'), phi: range('Friction angle of the fill', 25, 40, 1, '°'), mu: range('Friction under the base', 0.3, 0.7, 0.01, '') },
  start: { H: 5, B: 3, T: 0.8, phi: 30, mu: 0.5 },
  tidy: (v) => ({ ...v, B: Math.max(v.B, Math.round((v.T + 0.7) * 10) / 10) }),
  solve: wallStability, figure: figLiveStability,
  drag: { top: (x, y) => ({ H: wallHeightAt(y) }), heel: (x) => ({ B: wallWidthAt(x) }), toe: (x) => ({ T: wallWidthAt(x) }) },
  stats: (v, r) => [['Safety against overturning', n3(r.FSO), r.FSO < 2 ? 'moment' : 'shear'], ['Safety against sliding', n3(r.FSS), r.FSS < 1.5 ? 'moment' : 'shear'], ['Largest soil pressure', r.qt === null ? 'none, it falls' : `${n3(Math.max(r.qt, r.qh))} kPa`], ['Resultant from the toe', r.qt === null ? 'outside the base' : `${n3(r.x)} m`]],
  look: (v, r) => `${r.qt === null ? (r.FSS < 1 ? 'The wall can resist neither sliding nor overturning.' : 'The push of the soil turns the wall over its toe.') : r.FSS < 1 ? 'The wall slides forward.' : r.FSS < 1.5 && r.FSO < 2 ? 'The wall is below both factors, 2 for overturning and 1.5 for sliding. A wider heel helps both.' : r.FSS < 1.5 ? 'Sliding governs: the factor is below 1.5. A wider heel puts more soil on the base and helps.' : r.FSO < 2 ? 'The factor against overturning is below 2.' : r.e > v.B / 6 ? 'Both factors pass, but the resultant is outside the middle third, so the heel lifts.' : 'Both factors pass, and the whole base presses on the soil. Compare the largest pressure with what the soil can carry.'} Textbooks usually ask for 2 against overturning and 1.5 against sliding, and some codes accept 1.5 for both. The push grows with the square of the height. Dry fill of 18 kN/m³, one meter of wall, soil in front left out.`,
};

export const costs = {
  id: 'costs', name: 'Break-even of two methods', subject: 'MSTE', topic: 'mste.economics',
  hint: 'Drag either end of a line, or the number of units.',
  vars: { n: range('Units a month', 0, 2000, 10, ''), F1: range('Fixed cost of A', 20, 150, 5, 'thousand pesos'), c1: range('Cost of a unit with A', 50, 300, 5, 'pesos'), F2: range('Fixed cost of B', 50, 400, 5, 'thousand pesos'), c2: range('Cost of a unit with B', 20, 200, 5, 'pesos') },
  start: { n: 1200, F1: 40, c1: 250, F2: 160, c2: 100 },
  solve: twoCostLines, figure: figLiveCosts,
  drag: { units: (x) => ({ n: unitsAt(x) }), slopeA: (x, y, v) => ({ c1: (costAt(y) - v.F1) / 2 }), slopeB: (x, y, v) => ({ c2: (costAt(y) - v.F2) / 2 }), fixA: (x, y) => ({ F1: costAt(y) }), fixB: (x, y) => ({ F2: costAt(y) }) },
  stats: (v, r) => [['Cost with A', `₱${n3(r.A)} thousand`], ['Cost with B', `₱${n3(r.B)} thousand`, 'shear'], ['Break-even', r.even === null ? 'none' : `${n3(r.even)} units`], ['Difference', `₱${n3(Math.abs(r.A - r.B))} thousand`, 'moment']],
  look: (v, r) => `${Math.abs(r.A - r.B) < 0.5 ? 'Both methods cost about the same here.' : r.A < r.B ? 'Method A is cheaper for this much work.' : 'Method B is cheaper for this much work.'} ${v.c1 === v.c2 && v.F1 === v.F2 ? 'They cost the same at every quantity.' : v.F1 === v.F2 ? 'The fixed costs are equal, so the method with the lower cost of a unit is always cheaper.' : r.even === null ? 'It is cheaper at every quantity, because the lines do not cross.' : `On one side of the crossing the low fixed cost wins, and on the other side the low cost of a unit wins. ${r.even < 2000 ? 'The height of the colored area is the extra cost of the wrong choice.' : `The lines cross beyond the chart, at ${n3(r.even)} units.`}`}`,
};

export const channel = {
  id: 'channel', name: 'Flow in a canal', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Drag the water surface, a bottom corner or the top of the bank.',
  vars: { y: range('Depth', 0.3, 2.5, 0.05, 'm'), b: range('Bottom width', 1, 5, 0.1, 'm'), z: range('Side slope, level to 1 up', 0, 1.8, 0.05, ''), S: range('Bed slope', 0.2, 10, 0.1, 'm/km') },
  start: { y: 1.2, b: 3, z: 1, S: 1 },
  solve: trapezoidFlow, figure: figLiveChannel,
  drag: { surface: (x, y) => ({ y: channelDepth(y) }), corner: (x) => ({ b: channelBottom(x) }), side: (x, y, v) => ({ z: channelSide(x, v) }) },
  stats: (v, r) => [['Discharge', `${n3(r.Q)} m³/s`], ['Speed', `${n3(r.V)} m/s`, 'shear'], ['Froude number', n3(r.Fr), r.Fr > 1 ? 'moment' : 'shear'], ['Wetted perimeter, over the least', `${n3(100 * (r.P / r.least - 1))}%`]],
  look: (v, r) => `${r.Fr > 1.1 ? 'The flow is supercritical: fast and shallow.' : r.Fr > 0.9 ? 'The flow is close to critical, and its surface would be unsteady.' : 'The flow is subcritical: slow and deep.'} The dotted outline is the best shape for the same area and side slope. It wets the least wall and bottom for this area, so on the same bed slope it carries the most water. Its hydraulic radius is half of its depth. Concrete lining, Manning n = 0.015.`,
};

export const sway = {
  id: 'sway', name: 'Building in an earthquake', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Play the time, then drag the point on the red curve toward the period of the building.',
  vars: { t: range('Time', 0, 10, 0.05, 's'), Tg: range('Period of the ground', 0.6, 2.5, 0.05, 's'), T: range('Period of the building', 0.4, 2, 0.05, 's'), z: range('Damping', 3, 30, 1, '%') },
  start: { t: 0.6, Tg: 1.1, T: 0.8, z: 5 },
  solve: groundSway, figure: (v, r) => figLiveSway(v, r, groundSway),
  drag: { ground: (x) => ({ Tg: groundPeriodAt(x) }) },
  stats: (v, r) => [['Largest sway', `${n3(r.most)} mm`, 'moment'], ['Building over ground period', n3(r.rho)], ['Dynamic factor', n3(r.D), 'shear'], ['Force if nothing yields', `${n3(r.force)}% of the weight`]],
  look: (v, r) => `${r.rho <= 0.5 ? 'The building is stiff for this slow shaking, so it mostly moves with the ground.' : r.rho < 0.88 ? 'The period of the building is shorter than that of the ground, but close enough for the shaking to be magnified.' : r.rho <= 1.12 ? 'This is near resonance: the sway builds up with each shake, and damping keeps it down.' : r.rho < 2 ? 'The building is slower than the ground, but it still sways more than the ground moves.' : 'The ground moves faster than the building can follow. The top moves less than half as much as the ground.'} The same 20 mm in a shorter period is a much more violent shaking. Steady shaking of 20 mm to each side, the building as one elastic mass, movements not to scale. A real building yields and a real earthquake is short.`,
};

export const spin = {
  id: 'spin', name: 'Spinning tank', subject: 'HGE', topic: 'hge.relative-equilibrium-of-liquids',
  hint: 'Drag the speed, or the level at rest.',
  vars: { N: range('Speed', 0, 200, 1, 'rpm'), h: range('Depth at rest', 0.1, 0.9, 0.01, 'm') },
  start: { N: 90, h: 0.5 },
  solve: spinningTank, figure: figLiveSpin,
  drag: { spin: (x) => ({ N: spinAt(x) }), still: (x, y) => ({ h: stillAt(y) }) },
  stats: (v, r) => [['Depth at the wall', `${n3(r.edge)} m`, 'shear'], ['Depth at the center', `${n3(r.mid)} m`], ['Water spilled', `${n3(r.spilled)} L`, 'moment'], ['Pressure at the bottom edge', `${n3(r.press)} kPa`]],
  look: (v, r) => `${r.dry > 0 && r.spilled > 0.05 ? 'The water reached the rim and spilled, and the center of the bottom is bare.' : r.spilled > 0.05 ? 'The water reached the rim, and part of it spilled.' : r.dry > 0 ? 'The center of the bottom is bare, although nothing spilled.' : 'Until water spills or the bottom shows, the wall rises exactly as much as the center falls.'} The surface is a paraboloid, and its height ω²R²/2g grows with the square of the speed. It is measured from its lowest point, which can lie below the bottom. The tank is 0.60 m in diameter and 0.90 m high.`,
};
