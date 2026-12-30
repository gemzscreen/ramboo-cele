// PSAD-SOM-TIRE-001 — steel tire shrunk on a wheel: warming to slip it on, stress after cooling, pressure on the wheel.
// Situation. Original scenario and wording (ROADMAP §3).
import { shrunkTire } from '../../../js/models/shrunkTire.js';
import { figShrunkTire } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-TIRE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.pressure-vessels',
  archetype: 'Steel tire shrunk on a wheel: warming to slip it on, stress after cooling, pressure on the wheel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 600, max: 1500, step: 50, unit: 'mm' },
    d: { min: 0.3, max: 1.2, step: 0.1, unit: 'mm' },
    t: { min: 8, max: 20, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the stress is 70 to 180 MPa', test: (v) => { let r; try { r = shrunkTire(v); } catch { return false; } return r.s >= 70 && r.s <= 180 && v.t <= 0.02 * v.D; } },
  ],

  stem: 'A thin steel tire {t} mm thick is shrunk on a wheel with a diameter of {D} mm. At the same temperature the inner diameter of the tire is {d} mm smaller than the wheel. The tire is warmed until it just slips on, and then it cools down to the first temperature. The wheel is so stiff that it does not change. Use E = 200 GPa and α = 11.7 × 10⁻⁶ per °C.',

  figure: figShrunkTire,
  model: shrunkTire,
  live: null,

  items: [
    {
      ask: 'By how many °C must the tire be warmed?',
      pick: 'dT', unit: '°C', sig: 3,
      distractors: [
        { name: 'usedRadius', value: (v, r) => 2 * r.dT },
        { name: 'usedHalfDifference', value: (v, r) => r.dT / 2 },
        { name: 'usedCircumference', value: (v, r) => r.dT * Math.PI },
        { name: 'dividedByPi', value: (v, r) => r.dT / Math.PI },
        { name: 'usedRadiusAndHalf', value: (v, r) => r.dT / 4 },
        { name: 'usedVolumeCoefficient', value: (v, r) => r.dT / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dT) >= 0.05 * Math.abs(r.dT),
    },
    {
      ask: 'Determine the tensile stress in the tire after it has cooled.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedRadius', value: (v, r) => 2 * r.s },
        { name: 'usedHalfDifference', value: (v, r) => r.s / 2 },
        { name: 'dividedByPi', value: (v, r) => r.s / Math.PI },
        { name: 'usedCircumference', value: (v, r) => Math.PI * r.s },
        { name: 'usedRadiusAndHalf', value: (v, r) => r.s / 4 },
        { name: 'leftOutRing', value: (v, r) => (3 * r.s) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
    {
      ask: 'Determine the pressure between the tire and the wheel.',
      pick: 'p', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedRadiusForDiameter', value: (v, r) => 2 * r.p },
        { name: 'leftOutTwo', value: (v, r) => r.p / 2 },
        { name: 'usedSphereRadius', value: (v, r) => (8 * r.s * v.t) / v.D },
        { name: 'usedQuarter', value: (v, r) => (r.s * v.t) / v.D / 2 },
        { name: 'usedPi', value: (v, r) => (r.p * Math.PI) / 2 },
        { name: 'usedThreeQuarters', value: (v, r) => 0.75 * r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.05 * Math.abs(r.p),
    },
  ],

  solution: (v, r) => [
    `The tire must grow by ${v.d} mm on ${g(r.Di)} mm: strain ${v.d}/${g(r.Di)} = ${g(1000 * r.s / 200000)} × 10⁻³. Warming: ${g(1000 * r.s / 200000)} × 10⁻³/(11.7 × 10⁻⁶) = ${say(r.dT)} °C.`,
    `After cooling the wheel holds the tire at the same strain: σ = 200 000(${g(1000 * r.s / 200000)} × 10⁻³) = ${say(r.s)} MPa.`,
    `Half of the tire is held by two walls: pD = 2σt, so p = 2(${g(r.s)})(${v.t})/${v.D} = ${say(r.p)} MPa.`,
  ],

  refs: ['Strength of materials: thin rings, thermal strain'],

  // Hand-solved: 51.3; 120; 2.88.
  reference_instance: { vars: { D: 1000, d: 0.6, t: 12 }, answers: ['51.3', '120', '2.88'] },

  status: 'verified',
  bank_version: null,
};
