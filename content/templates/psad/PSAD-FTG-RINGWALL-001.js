// PSAD-FTG-RINGWALL-001 — concrete ring under a steel tank: soil pressure, ring tension, steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { ringWall } from '../../../js/models/ringWall.js';
import { figRingWall } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-RINGWALL-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.wall-footings',
  archetype: 'Concrete ring under a steel tank: soil pressure, ring tension, steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 10, max: 30, step: 1, unit: 'm' },
    H: { min: 6, max: 14, step: 0.5, unit: 'm' },
    gl: { min: 7.5, max: 9.81, step: 0.77, unit: 'kN/m³' },
    gs: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    K: { min: 0.35, max: 0.5, step: 0.05, unit: '' },
    b: { min: 0.3, max: 0.5, step: 0.05, unit: 'm' },
    h: { min: 0.9, max: 1.5, step: 0.1, unit: 'm' },
    w: { min: 15, max: 50, step: 1, unit: 'kN/m' },
    fy: { min: 275, max: 415, step: 140, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a tank of common shape', test: (v) => v.H >= 0.3 * v.D && v.H <= 0.8 * v.D },
  ],

  stem: 'A steel tank stands on compacted fill inside a ring of reinforced concrete. The ring has an inside diameter of {D} m, a width of {b} m and a height of {h} m, and its top is level with the bottom of the tank. The shell and the roof of the tank bring {w} kN/m to the middle of the ring. The liquid is {H} m deep and weighs {gl} kN/m³. It rests on the fill only. The fill weighs {gs} kN/m³, and its side pressure is {K} times the vertical pressure. Concrete weighs 24 kN/m³.',

  figure: figRingWall,
  model: ringWall,
  live: null,

  items: [
    {
      ask: 'What pressure does the ring put on the soil below it?',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'ownWeightLeftOut', value: (v, r) => v.w / v.b },
        { name: 'perMeter', value: (v, r) => v.w + 24 * v.h * v.b },
        { name: 'noWidth', value: (v, r) => v.w + 24 * v.h },
        { name: 'liquidAdded', value: (v, r) => r.q + v.gl * v.H },
        { name: 'fillWeight', value: (v, r) => v.w / v.b + v.gs * v.h },
        { name: 'widthTwice', value: (v, r) => v.w / (2 * v.b) + 24 * v.h },
        { name: 'halfRing', value: (v, r) => v.w / v.b + 12 * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the largest tension in the ring. Use the mean side pressure of the fill over the height of the ring, and neglect the soil outside the ring and the friction under it.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholeDiameter', value: (v, r) => 2 * r.T },
        { name: 'fillLeftOut', value: (v, r) => (v.K * v.gl * v.H * v.h * v.D) / 2 },
        { name: 'noCoefficient', value: (v, r) => r.T / v.K },
        { name: 'perMeterOfHeight', value: (v, r) => (r.p * v.D) / 2 },
        { name: 'halfRadius', value: (v, r) => r.T / 2 },
        { name: 'bottomPressure', value: (v, r) => (v.K * (v.gl * v.H + v.gs * v.h) * v.h * v.D) / 2 },
        { name: 'oneMinusK', value: (v, r) => (r.T * (1 - v.K)) / v.K },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the area of the ring bars for this tension, with a load factor of 1.6, φ = 0.90 and f<sub>y</sub> = {fy} MPa.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'noLoadFactor', value: (v, r) => r.As / 1.6 },
        { name: 'noPhi', value: (v, r) => r.As * 0.9 },
        { name: 'neither', value: (v, r) => (r.As * 0.9) / 1.6 },
        { name: 'deadFactor', value: (v, r) => (r.As * 1.4) / 1.6 },
        { name: 'phiMultiplied', value: (v, r) => r.As * 0.81 },
        { name: 'twoRings', value: (v, r) => r.As / 2 },
        { name: 'shearPhi', value: (v, r) => (r.As * 0.9) / 0.75 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
  ],

  solution: (v, r) => [
    `q = w/b + 24h = ${v.w}/${v.b} + 24(${v.h}) = ${g(v.w / v.b)} + ${g(24 * v.h)} = ${say(r.q)} kPa.`,
    `The mean side pressure is p = K(γ<sub>L</sub>H + γ<sub>s</sub>h/2) = ${v.K}[${v.gl}(${v.H}) + ${v.gs}(${v.h})/2] = ${g(r.p)} kPa. Cut the ring through its diameter: 2T = p h D, so T = ${g(r.p)}(${v.h})(${v.D})/2 = ${say(r.T)} kN.`,
    `A<sub>s</sub> = 1.6T/(φf<sub>y</sub>) = 1.6(${g(1000 * r.T)})/[0.9(${v.fy})] = ${say(r.As)} mm². Concrete is not counted in tension, so the bars carry all of it. The tension is the same all around the ring, so the bars are continuous, and their lap splices are staggered.`,
  ],

  refs: ['Foundation design: ring wall of a tank', 'NSCP 2015 Chapter 4: strength of a tension member'],

  // Hand-solved: 18 m, 9 m of 9.81, K 0.4, 0.4 by 1.2 m, 26 kN/m: 65 + 28.8; 0.4(88.29 + 10.8) = 39.636; x 10.8 = 428.0688; 1.6/373.5.
  reference_instance: { vars: { D: 18, H: 9, gl: 9.81, gs: 18, K: 0.4, b: 0.4, h: 1.2, w: 26, fy: 415 }, answers: ['93.8', '428', '1830'] },

  status: 'verified',
  bank_version: null,
};
