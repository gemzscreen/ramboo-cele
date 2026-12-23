// HGE-DYN-BUCKET-001 — impulse wheel: speed of the jet, force on the buckets, power.
// Situation. Original scenario and wording (ROADMAP §3).
import { bucketWheel } from '../../../js/models/bucketWheel.js';
import { figBucketWheel } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-BUCKET-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Impulse wheel: speed of the jet, force on the buckets, power',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 50, max: 180, step: 5, unit: 'm' },
    c: { min: 0.96, max: 0.99, step: 0.01, unit: '' },
    d: { min: 40, max: 100, step: 5, unit: 'mm' },
    u: { min: 12, max: 26, step: 0.5, unit: 'm/s' },
    a: { min: 150, max: 170, step: 5, unit: '°' },
  },
  constraints: [
    { rule: 'the buckets move at 42 to 49% of the speed of the jet', test: (v) => { let r; try { r = bucketWheel(v); } catch { return false; } return v.u >= 0.42 * r.V && v.u <= 0.49 * r.V; } },
  ],

  stem: 'The nozzle of an impulse wheel works under a head of {H} m and has a coefficient of velocity of {c}. Its jet of fresh water is {d} mm in diameter. The buckets move at {u} m/s in the direction of the jet and turn the water, as seen from the bucket, through {a}°. There are enough buckets for the wheel to take the whole jet. Neglect friction on the buckets. Take ρ = 1000 kg/m³ and g = 9.81 m/s².',

  figure: figBucketWheel,
  model: bucketWheel,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the jet.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutCoefficient', value: (v, r) => Math.sqrt(19.62 * v.H) },
        { name: 'leftOutTwo', value: (v, r) => v.c * Math.sqrt(9.81 * v.H) },
        { name: 'putCoefficientInRoot', value: (v, r) => Math.sqrt(19.62 * v.H * v.c) },
        { name: 'gaveRelativeSpeed', value: (v, r) => r.V - v.u },
        { name: 'dividedByCoefficient', value: (v, r) => Math.sqrt(19.62 * v.H) / v.c },
        { name: 'usedGravityTwice', value: (v, r) => v.c * Math.sqrt(39.24 * v.H) },
      ],
    },
    {
      ask: 'Determine the force of the water on the buckets.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'heldBucketsStill', value: (v, r) => (r.Q * r.V * r.F) / (r.Q * (r.V - v.u)) },
        { name: 'stoppedWater', value: (v, r) => r.Q * (r.V - v.u) },
        { name: 'usedCosineAlone', value: (v, r) => r.Q * (r.V - v.u) * Math.abs(Math.cos((v.a * Math.PI) / 180)) },
        { name: 'usedOneBucket', value: (v, r) => (r.F * (r.V - v.u)) / r.V },
        { name: 'turnedWholeWay', value: (v, r) => 2 * r.Q * (r.V - v.u) },
        { name: 'subtractedCosine', value: (v, r) => r.Q * (r.V - v.u) * (1 + Math.cos((v.a * Math.PI) / 180)) },
        { name: 'usedSpeedOfBuckets', value: (v, r) => (r.F * v.u) / (r.V - v.u) },
      ],
      valid: (x) => x > 0.02,
    },
    {
      ask: 'Determine the power that the water gives to the wheel.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'gavePowerOfJet', value: (v, r) => r.jet },
        { name: 'usedSpeedOfJet', value: (v, r) => r.F * r.V },
        { name: 'usedRelativeSpeed', value: (v, r) => r.F * (r.V - v.u) },
        { name: 'stoppedWater', value: (v, r) => r.Q * (r.V - v.u) * v.u },
        { name: 'usedOneBucket', value: (v, r) => (r.P * (r.V - v.u)) / r.V },
        { name: 'usedHead', value: (v, r) => 9.81 * r.Q * v.H },
      ],
    },
  ],

  solution: (v, r) => [
    `Jet: V = ${v.c}√[2(9.81)(${v.H})] = ${say(r.V)} m/s.`,
    `Discharge: (π/4)(${g(v.d / 1000)})²(${g(r.V)}) = ${g(r.Q)} m³/s.`,
    `The water reaches a bucket at ${g(r.V)} − ${v.u} = ${g(r.V - v.u)} m/s relative to it, and leaves at the same relative speed after a turn of ${v.a}°.`,
    `Force: ρQ(V − u)(1 − cos ${v.a}°) = 1000(${g(r.Q)})(${g(r.V - v.u)})(${g(1 - Math.cos((v.a * Math.PI) / 180))}) = ${g(1000 * r.F)} N. This is ${say(r.F)} kN.`,
    `Power: ${g(r.F)}(${v.u}) = ${say(r.P)} kW, which is ${g(r.eff)}% of the power of the jet.`,
  ],

  refs: ['Fluid mechanics: momentum of a jet on moving vanes, impulse turbine'],

  // Hand-solved: 0.98√1569.6 = 38.8; Q = 0.076234; 76.234(20.826)(1.96593) = 3.12 kN; × 18 = 56.2.
  reference_instance: { vars: { H: 80, c: 0.98, d: 50, u: 18, a: 165 }, answers: ['38.8', '3.12', '56.2'] },

  status: 'verified',
  bank_version: null,
};
