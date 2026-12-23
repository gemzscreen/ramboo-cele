// Live Figures added in v1.67.0: strain gauge that turns, three-hinged frame, block and spring, sinking box, rain tank through the year and stress bulb.
// The format of a definition is in figures.js.
import { rosette45 } from '../models/rosette45.js';
import { hingedFrame } from '../models/hingedFrame.js';
import { springStop } from '../models/springStop.js';
import { boxCaisson } from '../models/boxCaisson.js';
import { rainYear } from '../models/rainYear.js';
import { stripPoint } from '../models/stripPoint.js';
import { figLiveGauge, gaugeTurn, figLiveHinge, frameCorner, figLiveSlide, slidePlace, figLiveCaisson, ballastLevel, figLiveRain, roofSize, tankSize, figLiveBulb, bulbPoint } from '../figures/liveGaugesAndRain.js';
import { n3, range } from './parts.js';

const minus = (s) => String(s).replace('-', '−');

export const gauge = {
  id: 'gauge', name: 'Strain gauge that turns', subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the gauge around. The point on the circle turns twice as far.',
  vars: { q: range('Direction of the gauge', 0, 180, 1, '°'), a: range('Strain along x', 0, 600, 10, '× 10⁻⁶'), c: range('Strain along y', -400, 200, 10, '× 10⁻⁶'), g: range('Shear strain', -600, 600, 20, '× 10⁻⁶') },
  start: { q: 20, a: 400, c: -200, g: 400 },
  solve: (v) => { const r = rosette45({ a: v.a, b: (v.a + v.c + v.g) / 2, c: v.c, E: 200000, n: 0.3 }); const t = (v.q * Math.PI) / 90; const D = (v.a - v.c) / 2; return { ...r, read: r.m + D * Math.cos(t) + (v.g / 2) * Math.sin(t), half: D * Math.sin(t) - (v.g / 2) * Math.cos(t), best: r.R < 1e-9 ? 0 : (((Math.atan2(v.g / 2, D) * 90) / Math.PI) + 180) % 180 }; }, figure: figLiveGauge,
  drag: { turn: (x, y) => ({ q: gaugeTurn(x, y) }) },
  stats: (v, r) => [['The gauge reads', `${minus(n3(r.read))} × 10⁻⁶`, 'shear'], ['Largest strain', `${minus(n3(r.e1))} × 10⁻⁶`, 'moment'], ['It points at', `${n3(r.best)}°`], ['Largest stress in steel', `${minus(n3(r.s1))} MPa`]],
  look: (v, r) => `A gauge only feels the strain along its own direction. Turn it, and its reading follows Mohr’s circle: 90° on the steel is 180° on the circle. ${r.e1 - r.read < 0.01 * Math.max(1, r.R) ? 'The gauge now points along the principal direction, so it reads the largest strain.' : 'Turn it until the point reaches the right end of the circle, and it reads the largest strain.'} In practice nobody knows that direction, so three gauges are glued on together and the circle is drawn from their readings. The two principal directions are always at right angles.`,
};

export const hinge = {
  id: 'hinge', name: 'Three-hinged frame', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the right corner to change the span and the height. Then add a side force.',
  vars: { L: range('Span', 8, 18, 0.5, 'm'), h: range('Height', 3, 7, 0.5, 'm'), w: range('Load on the beam', 5, 25, 1, 'kN/m'), P: range('Side force', 0, 100, 5, 'kN') },
  start: { L: 12, h: 5, w: 10, P: 20 },
  solve: hingedFrame, figure: figLiveHinge,
  drag: { corner: (x, y) => frameCorner(x, y) },
  stats: (v, r) => [['Moment at the left knee', `${minus(n3(r.Ma))} kN·m`], ['Moment at the right knee', `${n3(r.Mb)} kN·m`, 'moment'], ['Push of the right foot', `${n3(r.Hb)} kN`, 'shear'], ['Vertical at the right foot', `${n3(r.Vb)} kN`]],
  look: (v, r) => `The moment is zero at each hinge, so the hinge in the middle gives the extra equation that finds the side reactions. ${r.Ma < 0 ? 'The side force is now so large that the left knee bends the other way.' : v.P === 0 ? 'Without a side force the frame is symmetric, and the feet push against each other.' : 'The side force relieves the left knee and loads the right one by the same amount.'} A taller frame needs less side push for the same beam load. The curve is drawn on the side that is in tension.`,
};

export const slide = {
  id: 'slide', name: 'Block onto a spring', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the block down the incline and watch where its energy goes.',
  vars: { s: range('Distance it has moved', 0, 4.1, 0.05, 'm'), a: range('Incline', 20, 45, 1, '°'), u: range('Friction coefficient', 0, 0.35, 0.05, ''), k: range('Spring', 5, 40, 1, 'kN/m') },
  start: { s: 1.5, a: 30, u: 0.2, k: 10 },
  tidy: (v) => { const { x } = springStop({ m: 100, a: v.a, u: v.u, d: 3, k: v.k }); return { ...v, s: Math.min(v.s, Number((Math.ceil((3 + x) * 20) / 20).toFixed(2))) }; }, // the block cannot pass the place where it stops
  solve: (v) => {
    const r = springStop({ m: 100, a: v.a, u: v.u, d: 3, k: v.k }); const s = Math.min(v.s, 3 + r.x); const x = Math.max(0, s - 3); const q = (v.a * Math.PI) / 180;
    const fall = 0.981 * s * Math.sin(q); const heat = 0.981 * v.u * s * Math.cos(q); const spring = (v.k * x * x) / 2; const move = Math.max(0, fall - heat - spring);
    return { ...r, s, x, most: r.x, fall, heat, spring, move, now: Math.sqrt(20 * move), push: v.k * x };
  },
  figure: figLiveSlide,
  drag: { block: (x, y, v) => ({ s: slidePlace(x, v) }) },
  stats: (v, r) => [['Speed now', `${n3(r.now)} m/s`, 'moment'], ['Spring pushes with', `${n3(r.push)} kN`, 'shear'], ['Speed when it touches', `${n3(r.v)} m/s`], ['Spring gets shorter by up to', `${n3(1000 * r.most)} mm`]],
  look: (v, r) => `${v.s >= 3 + r.most - 0.001 ? 'The block has stopped for a moment. All the energy is now in the spring or lost as heat, and the spring is about to throw it back up.' : r.x > 0 ? 1000 * r.push < r.F ? 'The spring is touched, but it still pushes less than the weight pulls, so the block gains speed a little longer.' : 'The spring now pushes harder than the weight pulls, so the block slows down.' : 'The block gains speed because gravity gives more energy than friction takes.'} The parts of the bar always add up to the energy that the weight has given. A stiffer spring stops the block sooner, but with a larger force. The block has a mass of 100 kg and starts 3 m from the spring.`,
};

export const caisson = {
  id: 'caisson', name: 'Sinking a concrete box', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the round handle to let sea water into the box.',
  vars: { y: range('Water inside', 0, 4.4, 0.05, 'm'), D: range('Depth of the sea', 3.5, 4.8, 0.1, 'm'), B: range('Width of the box', 5, 9, 0.5, 'm'), t: range('Walls', 0.25, 0.45, 0.05, 'm') },
  start: { y: 0.3, D: 4.5, B: 6, t: 0.3 },
  solve: (v) => {
    const H = 5; const L = 10; const s = 0.5; const w = 10.05; const { W, inside } = boxCaisson({ L, H, s, g: w, D: 1, B: v.B, t: v.t }); const ballast = w * inside * v.y; const full = (W + ballast) / (w * L * v.B); const d = Math.min(v.D, full);
    const cg = (24 * ((L * v.B * H * H) / 2 - (inside * (H - s) * (H + s)) / 2) + ballast * (s + v.y / 2)) / (W + ballast); const I = (L * v.B ** 3 - (v.y > 0 ? (L - 2 * v.t) * (v.B - 2 * v.t) ** 3 : 0)) / 12;
    return { W, ballast, d, empty: W / (w * L * v.B), gap: v.D - d, press: Math.max(0, W + ballast - w * L * v.B * v.D), GM: d / 2 + I / (L * v.B * d) - cg };
  },
  figure: figLiveCaisson,
  drag: { fill: (x, y) => ({ y: ballastLevel(y) }) },
  stats: (v, r) => [['Depth in the water', `${n3(r.d)} m`, 'shear'], ['Space under the box', `${n3(r.gap)} m`], ['It presses on the bed with', `${n3(r.press)} kN`, 'moment'], ['Metacentric height', `${minus(n3(r.GM))} m`]],
  look: (v, r) => `${r.press > 0 ? 'The box stands on the sea bed. More water inside now makes it heavier and keeps waves from moving it.' : 'The box floats. The sea water that it pushes aside weighs as much as the box and the water inside together.'} ${r.press > 0 ? '' : r.GM < 0 ? 'The metacenter is below the center of gravity, so the floating box would tip over. ' : r.GM < 0.2 ? 'It floats upright, but only just. ' : 'The metacenter is above the center of gravity, so the box floats upright. '}Loose water runs to the low side when a box leans, which takes away stability at once. Builders divide the inside into rooms for this reason. The box is 10 m long and 5 m high, with a bottom of 0.5 m.`,
};

const RAIN = [15, 10, 15, 30, 180, 300, 420, 480, 350, 220, 110, 40];
export const rain = {
  id: 'rain', name: 'Rain tank through the year', subject: 'HGE', topic: 'hge.water-supply',
  hint: 'Drag the edge of the roof or the top of the tank.',
  vars: { A: range('Roof', 50, 800, 10, 'm²'), V: range('Tank', 10, 400, 5, 'm³'), n: range('People', 20, 200, 5, ''), q: range('Use for each person in a day', 3, 20, 1, 'L') },
  start: { A: 300, V: 120, n: 100, q: 10 },
  solve: (v) => rainYear({ A: v.A, C: 0.8, V: v.V, use: (v.n * v.q) / 1000, rain: RAIN }), figure: (v, r) => figLiveRain(v, r, RAIN),
  drag: { roof: (x) => ({ A: roofSize(x) }), top: (x, y) => ({ V: tankSize(y) }) },
  stats: (v, r) => [['Days without enough water', String(r.dry), 'moment'], ['Lowest level', `${n3(r.low)} m³`, 'shear'], ['Water caught in a year', `${n3(r.caught)} m³`], ['Water that runs over', `${n3(r.spilled)} m³`]],
  look: (v, r) => `${r.dry === 0 ? 'The tank gets through the dry months.' : r.caught < (0.36 * v.n * v.q) ? 'The roof catches less in a year than the people use, so a larger tank alone cannot help.' : 'The roof catches enough in a year, but too much of it runs over in the wet months. A larger tank saves it for the dry months.'} The roof decides how much water there is, and the tank decides how much of it lasts until summer. The bars show an example of a place with rain from May to November, 2,170 mm in all, and 80% of it reaches the tank.`,
};

export const bulb = {
  id: 'bulb', name: 'Stress below a strip', subject: 'HGE', topic: 'hge.stresses-in-soil-mass',
  hint: 'Drag the point through the soil. The curves join points with equal stress.',
  vars: { x: range('Away from the center line', -10, 10, 0.25, 'm'), z: range('Depth', 0.5, 12, 0.25, 'm'), B: range('Width of the strip', 1, 4, 0.25, 'm'), q: range('Pressure', 50, 300, 10, 'kPa') },
  start: { x: 1, z: 3, B: 3, q: 150 },
  solve: (v) => { const r = stripPoint(v); return { ...r, share: (100 * r.s) / v.q, mid: stripPoint({ ...v, x: 0 }).s, spread: (v.q * v.B) / (v.B + v.z) }; }, figure: figLiveBulb,
  drag: { point: (x, y) => bulbPoint(x, y) },
  stats: (v, r) => [['Added stress at the point', `${n3(r.s)} kPa`, 'moment'], ['Share of the pressure', `${n3(r.share)}%`, 'shear'], ['Below the center line', `${n3(r.mid)} kPa`], ['2:1 method at this depth', `${n3(r.spread)} kPa`]],
  look: (v, r) => `${r.share < 10 ? 'Less than a tenth of the pressure reaches this point.' : r.share < 40 ? 'The load has already spread out at this point.' : 'This point still feels a large part of the pressure.'} A wide strip sends its stress deeper: below the center line a tenth of the pressure is still there at about six times the width. That is why a wide embankment can squeeze a deep layer of clay that a narrow footing never reaches. The curves are for 80, 60, 40 and 20% of the pressure.`,
};
