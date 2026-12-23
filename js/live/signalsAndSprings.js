// Live Figures added in v1.45.0: machine on springs, Newton's method, horn of a moving vehicle, two signals,
// mobile crane and the tank of a town. The format of a definition is in figures.js.
import { shakenMachine } from '../models/shakenMachine.js';
import { newtonWalk } from '../models/newtonWalk.js';
import { movingHorn } from '../models/movingHorn.js';
import { greenWave } from '../models/greenWave.js';
import { craneBalance } from '../models/craneBalance.js';
import { townTank } from '../models/townTank.js';
import { figLiveShake, shakeFrequency, figLiveNewton, newtonGuess, figLiveHorn, listenerPlace, figLiveWave, waveOffset, waveSpeed, figLiveCrane, craneRadius, figLiveTown, tankHour } from '../figures/liveSignalsAndSprings.js';
import { n3, range } from './parts.js';

const minus = (s) => String(s).replace('-', '−');

export const shake = {
  id: 'shake', name: 'Machine on springs', subject: 'MSTE', topic: 'mste.differential-equations',
  hint: 'Play the time. Then drag the frequency toward the peak.',
  vars: { t: range('Time', 0, 3, 0.01, 's'), f: range('Frequency of the push', 0.5, 10, 0.1, 'Hz'), m: range('Mass', 100, 400, 10, 'kg'), k: range('Stiffness of the springs', 40, 300, 10, 'kN/m'), z: range('Damping', 3, 40, 1, '%'), F: range('Push', 50, 500, 10, 'N') },
  start: { t: 0.06, f: 3, m: 200, k: 150, z: 8, F: 300 },
  solve: shakenMachine, figure: figLiveShake,
  drag: { frequency: (x) => ({ f: shakeFrequency(x) }) },
  stats: (v, r) => [['Natural frequency', `${n3(r.fn)} Hz`], ['Movement to each side', `${n3(r.X)} mm`, 'shear'], ['Times the slow push', n3(r.D), 'moment'], ['Largest force on the ground', `${n3(r.G)} N`]],
  look: (v, r) => `${Math.abs(r.r - 1) < 0.12 ? 'This is resonance: the push comes in step with the natural swing, and only the damper holds the machine back.' : r.r < 1 ? 'The push is slower than the natural swing, so the machine follows it.' : r.r > 1.415 ? 'The push is much faster than the natural swing. The machine hardly has time to move, and less than the full push reaches the ground.' : 'The push is faster than the natural swing, and the machine moves against it.'} A heavier mass or softer springs lower the natural frequency. ${r.X > 12.4 ? 'The machine moves farther than the drawing can show. ' : ''}The movement is drawn enlarged. Only the steady movement is shown, after the start has died out.`,
};

export const newton = {
  id: 'newton', name: 'Newton’s method', subject: 'MSTE', topic: 'mste.numerical-methods',
  hint: 'Drag the guess along the axis and watch the tangent.',
  vars: { x0: range('First guess', -3, 4, 0.05, ''), a: range('a', -2, 5, 0.5, ''), b: range('b', -4, 8, 0.5, '') },
  start: { x0: 3, a: 2, b: 5 },
  solve: newtonWalk, figure: figLiveNewton,
  drag: { guess: (x) => ({ x0: newtonGuess(x) }) },
  stats: (v, r) => [['Curve at the guess', minus(n3(r.f0))], ['Slope at the guess', minus(n3(r.d0)), 'moment'], ['Next guess', r.x1 === null ? 'none' : minus(n3(r.x1)), 'shear'], ['Steps to three decimals', r.n === null ? 'more than 8' : `${r.n}`]],
  look: (v, r) => `The curve is y = x³ − ax − b. The tangent at the guess is followed down to the axis, and that point is the next guess: x − f(x)/f′(x). ${Math.abs(r.d0) < 0.6 ? 'Here the curve is almost level, so the tangent throws the next guess far away.' : r.n === null ? 'From here the guesses jump around and do not settle within eight steps. A better first guess helps.' : r.n <= 4 ? 'From here it settles very fast: near the root the number of right decimals about doubles in each step.' : 'From here it takes a detour before it settles.'} Three steps are drawn. The root marked is the largest real one.`,
};

export const horn = {
  id: 'horn', name: 'Horn of a passing truck', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Play the time, and drag the listener.',
  vars: { t: range('Time', 0, 1.6, 0.01, 's'), v: range('Speed of the vehicle', 0, 360, 5, 'km/h'), f: range('Horn', 200, 800, 10, 'Hz'), x: range('Listener', 10, 290, 5, 'm') },
  start: { t: 0.3, v: 180, f: 400, x: 180 },
  solve: movingHorn, figure: figLiveHorn,
  drag: { listener: (x) => ({ x: listenerPlace(x) }) },
  stats: (v, r) => [['Heard ahead', `${n3(r.fa)} Hz`, 'moment'], ['Heard behind', `${n3(r.fb)} Hz`, 'shear'], ['Wave length ahead', `${n3(r.la)} m`], ['Wave length behind', `${n3(r.lb)} m`]],
  look: (v, r) => `${v.v === 0 ? 'The truck stands still, so everyone hears the same tone.' : `The circles are sound that left the horn earlier. Each one is centered where the truck was at that moment. So they crowd together ahead of the truck and spread out behind it. When the truck passes, the tone falls by ${n3(r.drop)}%.`} The pitch depends on the speed and not on the distance. The listener stands close to the road. Only a few circles are drawn: the real waves are about a meter apart. Sound travels at 343 m/s.`,
};

export const wave = {
  id: 'wave', name: 'Green wave', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the start of the second green until all lines pass.',
  vars: { o: range('Second green starts after', 0, 119, 1, 's'), V: range('Speed of the cars', 30, 70, 1, 'km/h'), D: range('Between the signals', 200, 800, 10, 'm'), C: range('Cycle', 60, 120, 5, 's'), g: range('Green', 20, 50, 1, 's') },
  start: { o: 15, V: 45, D: 500, C: 90, g: 35 },
  tidy: (v) => (v.o < v.C ? v : { ...v, o: v.C - 1 }),
  solve: greenWave, figure: figLiveWave,
  drag: { offset: (x, y, v) => ({ o: waveOffset(x, v) }), speed: (x, y, v) => ({ V: waveSpeed(60 + (x - 60) * 2, v) }) },
  stats: (v, r) => [['Travel time', `${n3(r.T)} s`], ['Pass without a stop', `${n3(r.share)}%`, 'shear'], ['Useful green', `${n3(r.band)} s`], ['Best start of the second green', `${n3(r.best)} s`]],
  look: (v, r) => `Time runs to the right and distance upward, so each line is a car and a steeper line is a faster one. On the bars, blue is the green light and red the red light. Red lines are cars that must stop. ${r.share > 98 ? 'The second signal turns green just when the first cars arrive, and nobody stops.' : r.share < 2 ? 'Every car meets a red light. Offsets like this one make a road feel slow.' : r.late > v.C / 2 ? 'The first cars come too early and stop at the red light. The later ones pass.' : 'The first cars pass, and the last ones meet the red light.'} The best offset is the travel time, less whole cycles. In the other direction the same offset may be a bad one. Cars start at once and keep one speed here.`,
};

export const crane = {
  id: 'crane', name: 'Will the crane tip?', subject: 'MSTE', topic: 'mste.construction-management-principles-and-methods',
  hint: 'Drag the load outward.',
  vars: { R: range('Reach', 5, 22, 0.5, 'm'), P: range('Load', 10, 150, 5, 'kN'), W: range('Crane without the boom', 250, 600, 10, 'kN'), a: range('Its weight behind the edge', 2, 4, 0.1, 'm'), B: range('Boom', 10, 60, 5, 'kN') },
  start: { R: 10, P: 60, W: 360, a: 3, B: 30 },
  solve: craneBalance, figure: figLiveCrane,
  drag: { load: (x) => ({ R: craneRadius(x) }) },
  stats: (v, r) => [['Moment that holds', `${n3(r.Mr)} kN·m`, 'shear'], ['Moment that tips', `${n3(r.Mp + r.Mb)} kN·m`, 'moment'], ['Safe load at this reach', `${n3(r.Pa)} kN`], ['Share of the tipping load', Number.isFinite(r.use) ? `${n3(r.use)}%` : 'over 100%']],
  look: (v, r) => `${r.use > 100 ? 'The load and the boom turn the crane over its outriggers.' : r.use > 75 ? 'The crane still stands, but the load is more than 75% of the tipping load. A gust of wind or soft ground could turn it over.' : 'The load is within 75% of the tipping load, a usual limit for a crane on outriggers.'} All moments are taken about the edge of support, the small triangle 2.5 m from the center. The same load is safe near the crane and dangerous far out. The boom is 24 m long, and it helps to tip the crane when its middle is past the edge. The strength of the boom is another limit, and a real job uses the load chart of the maker.`,
};

export const town = {
  id: 'town', name: 'Tank of a town', subject: 'HGE', topic: 'hge.water-supply',
  hint: 'Play the hour. Then drag the end of the pumping on the axis.',
  vars: { h: range('Hour', 0, 24, 0.1, 'h'), tp: range('Hours of pumping', 6, 24, 0.5, 'h'), Q1: range('Use by day', 40, 120, 5, 'L/s'), Q2: range('Use at night', 5, 40, 5, 'L/s'), t: range('Hours of the day use', 10, 18, 0.5, 'h') },
  start: { h: 8, tp: 24, Q1: 60, Q2: 20, t: 14 },
  solve: townTank, figure: figLiveTown,
  drag: { hour: (x) => ({ h: tankHour(x) }), pump: (x) => ({ tp: tankHour(x) }) },
  stats: (v, r) => [['Rate of the pump', `${n3(r.Qp)} L/s`, 'shear'], ['Storage needed', `${n3(r.S)} m³`, 'moment'], ['In the tank now', `${n3(r.now)} m³`], ['Use in 24 hours', `${n3(r.total)} m³`]],
  look: (v, r) => `${r.S < 0.02 * r.total ? 'The pump follows the use of the town almost exactly, so hardly any storage is needed.' : v.tp > v.t ? 'By day the town uses more than the pump gives, and the tank empties. At night it fills again.' : 'The pump works only by day. Then the tank must hold at least the water of the whole night.'} Pumping always gives the water of the whole day, so fewer hours need a larger pump. The curve is the running sum of what comes in less what goes out, and the storage is the distance between its highest and lowest points. The hours count from the start of the day use. A real tank also keeps a reserve for fires and repairs.`,
};
