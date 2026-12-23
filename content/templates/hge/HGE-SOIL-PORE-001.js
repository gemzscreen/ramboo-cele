// HGE-SOIL-PORE-001 — clay sheared with the drain closed: deviator stress, pore pressure, friction angle in total stresses.
// Situation. Original scenario and wording (ROADMAP §3).
import { poreAtFailure } from '../../../js/models/poreAtFailure.js';
import { figPoreAtFailure } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-PORE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Clay sheared with the drain closed: deviator stress, pore pressure, friction angle in total stresses',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s3: { min: 80, max: 400, step: 10, unit: 'kPa' },
    q: { min: 20, max: 34, step: 1, unit: '°' },
    A: { min: 0.6, max: 1.1, step: 0.05, unit: '' },
  },
  constraints: [
  ],

  stem: 'A normally consolidated clay has no cohesion, and drained tests give it a friction angle of {q}°. A saturated specimen of this clay is consolidated under a cell pressure of {s3} kPa, with no pore pressure left. The drain is then closed, and the vertical stress is raised until the specimen fails, with the cell pressure unchanged. For this clay the pore pressure at failure is {A} times the deviator stress at failure.',

  figure: figPoreAtFailure,
  model: poreAtFailure,
  live: null,

  items: [
    {
      ask: 'Determine the deviator stress at failure.',
      pick: 'dev', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutPorePressure', value: (v, r) => v.s3 * (r.Kp - 1) },
        { name: 'gaveMajorStress', value: (v, r) => v.s3 + r.dev },
        { name: 'usedKpInDenominator', value: (v, r) => (v.s3 * (r.Kp - 1)) / (1 + v.A * r.Kp) },
        { name: 'usedParameterOnly', value: (v, r) => (v.s3 * (r.Kp - 1)) / (1 + v.A) },
        { name: 'gavePorePressure', value: (v, r) => r.u },
        { name: 'gaveRadius', value: (v, r) => r.dev / 2 },
      ],
    },
    {
      ask: 'Determine the pore pressure at failure.',
      pick: 'u', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedCellPressure', value: (v, r) => v.A * v.s3 },
        { name: 'gaveEffectiveCell', value: (v, r) => r.e3 },
        { name: 'usedMajorStress', value: (v, r) => v.A * (v.s3 + r.dev) },
        { name: 'gaveDeviator', value: (v, r) => r.dev },
        { name: 'usedDrainedDeviator', value: (v, r) => v.A * v.s3 * (r.Kp - 1) },
        { name: 'usedOneThird', value: (v, r) => r.dev / 3 },
        { name: 'subtractedDeviator', value: (v, r) => v.s3 - r.dev },
        { name: 'usedHalf', value: (v, r) => r.u / 2 },
      ],
      valid: (x, v) => x > 5 && x < v.s3,
    },
    {
      ask: 'What friction angle would this test give if it were worked out in total stresses, with no cohesion?',
      pick: 'qt', unit: '°', sig: 3,
      distractors: [
        { name: 'gaveEffective', value: (v, r) => v.q },
        { name: 'usedTangent', value: (v, r) => (Math.atan(r.dev / (r.dev + 2 * v.s3)) * 180) / Math.PI },
        { name: 'leftOutTwo', value: (v, r) => (Math.asin(r.dev / (r.dev + v.s3)) * 180) / Math.PI },
        { name: 'tookHalf', value: (v, r) => v.q / 2 },
        { name: 'usedDoubleDeviator', value: (v, r) => (Math.asin(r.dev / (2 * r.dev + 2 * v.s3)) * 180) / Math.PI },
        { name: 'usedCellPressureOnly', value: (v, r) => (Math.asin(r.dev / (2 * v.s3)) * 180) / Math.PI },
        { name: 'subtractedParameterPart', value: (v, r) => v.q * (1 - v.A / 2) },
        { name: 'usedDrainedOverTotal', value: (v, r) => (Math.asin(r.dev / (r.dev + 2 * v.s3 + r.u)) * 180) / Math.PI },
      ],
      valid: (x, v) => x > 3 && x <= v.q,
    },
  ],

  solution: (v, r) => [
    `At failure σ<sub>1</sub>′ = K<sub>p</sub>σ<sub>3</sub>′, with K<sub>p</sub> = tan²(45° + ${v.q}°/2) = ${g(r.Kp)}.`,
    `With deviator stress Δ and pore pressure ${v.A}Δ: σ<sub>3</sub>′ = ${v.s3} − ${v.A}Δ and σ<sub>1</sub>′ = σ<sub>3</sub>′ + Δ.`,
    `So Δ = (K<sub>p</sub> − 1)(${v.s3} − ${v.A}Δ), and Δ = ${v.s3}(${g(r.Kp - 1)})/[1 + ${v.A}(${g(r.Kp - 1)})] = ${say(r.dev)} kPa.`,
    `u = ${v.A}(${g(r.dev)}) = ${say(r.u)} kPa.`,
    `Total stresses: σ<sub>3</sub> = ${v.s3}, σ<sub>1</sub> = ${g(v.s3 + r.dev)} kPa.`,
    `sin φ = (σ<sub>1</sub> − σ<sub>3</sub>)/(σ<sub>1</sub> + σ<sub>3</sub>) = ${g(r.dev)}/${g(r.dev + 2 * v.s3)}, so φ = ${say(r.qt)}°.`,
  ],

  refs: ['Soil mechanics: consolidated-undrained triaxial test, pore pressure parameter A'],

  // Hand-solved: 200(2)/(1 + 0.8(2)) = 154; 0.8(153.85) = 123; arcsin(153.85/553.85) = 16.1°.
  reference_instance: { vars: { s3: 200, q: 30, A: 0.8 }, answers: ['154', '123', '16.1'] },

  status: 'verified',
  bank_version: null,
};
