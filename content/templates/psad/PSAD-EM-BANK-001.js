// PSAD-EM-BANK-001 — vehicle on a banked curve: bank angle, speed at which it skids, friction needed at a given speed.
// Situation. Original scenario and wording (ROADMAP §3).
import { bankedCurve } from '../../../js/models/bankedCurve.js';
import { figBankedCurve } from '../../../js/figures/mechanics.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-EM-BANK-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Vehicle on a banked curve: bank angle, speed at which it skids, friction needed at a given speed',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 100, max: 300, step: 10, unit: 'm' },
    v0: { min: 40, max: 70, step: 5, unit: 'km/h' },
    mu: { min: 0.2, max: 0.5, step: 0.05, unit: '' },
    v: { min: 60, max: 100, step: 5, unit: 'km/h' },
  },
  constraints: [
    { rule: 'superelevation between 0.06 and 0.12, as on public roads', test: (v) => { const { tan } = bankedCurve(v); return tan >= 0.06 && tan <= 0.12; } },
    { rule: 'the van needs 15% to 85% of the friction', test: (v) => { const k = bankedCurve(v).need / v.mu; return k >= 0.15 && k <= 0.85; } },
  ],

  stem: 'A curve of a mountain road has a radius of {R} m. It is banked so that a vehicle at {v0} km/h needs no side friction. The coefficient of side friction between the tires and the wet road is {mu}. A van rounds the curve at {v} km/h. Treat vehicles as particles and use g = 9.81 m/s².',

  figure: figBankedCurve,
  model: bankedCurve,
  live: null,

  items: [
    {
      ask: 'Determine the bank angle of the road.',
      pick: 'bank', unit: '°', sig: 3,
      distractors: [
        { name: 'usedSpeedOfTheVan', value: (v, r) => (Math.atan(r.ratio) * 180) / Math.PI },
        { name: 'leftSpeedInKilometersPerHour', value: (v, r) => (Math.atan((v.v0 * v.v0) / (9.81 * v.R)) * 180) / Math.PI },
        { name: 'usedDiameter', value: (v, r) => (Math.atan(r.tan / 2) * 180) / Math.PI },
        { name: 'usedHalfTheRadius', value: (v, r) => (Math.atan(2 * r.tan) * 180) / Math.PI },
        { name: 'addedTheFriction', value: (v, r) => (Math.atan(r.tan + v.mu) * 180) / Math.PI },
      ],
    },
    {
      ask: 'At what speed is a vehicle about to skid outward?',
      pick: 'vmax', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'leftOutTheBank', value: (v, r) => 3.6 * Math.sqrt(9.81 * v.R * v.mu) },
        { name: 'gaveMetersPerSecond', value: (v, r) => r.vmax / 3.6 },
        { name: 'addedTheSpeeds', value: (v, r) => v.v0 + 3.6 * Math.sqrt(9.81 * v.R * v.mu) },
        { name: 'subtractedTheBank', value: (v, r) => 3.6 * Math.sqrt(9.81 * v.R * Math.abs(v.mu - r.tan)) },
      ],
    },
    {
      ask: 'What is the least coefficient of side friction that keeps the van from skidding?',
      pick: 'need', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutTheBank', value: (v, r) => r.ratio },
        { name: 'gaveTheTangentOfTheBank', value: (v, r) => r.tan },
        { name: 'addedTheBank', value: (v, r) => r.ratio + r.tan },
        { name: 'usedDifferenceOfSpeeds', value: (v, r) => ((v.v - v.v0) / 3.6) ** 2 / (9.81 * v.R) },
        { name: 'gaveWhatIsLeft', value: (v, r) => v.mu - r.need },
      ],
    },
  ],

  solution: (v, r) => [
    `With no side friction, tan θ = v²/(gR) = (${v.v0}/3.6)²/[9.81(${v.R})] = ${g(r.tan)}, so θ = ${f(r.bank)}°.`,
    `About to skid outward, friction acts down the slope: v²/(gR) = (tan θ + μ)/(1 − μ tan θ) = (${g(r.tan)} + ${v.mu})/(1 − ${v.mu}×${g(r.tan)}) = ${g((r.tan + v.mu) / (1 - v.mu * r.tan))}. Then v = ${g(r.vmax / 3.6)} m/s = ${f(r.vmax)} km/h.`,
    `For the van, v²/(gR) = (${v.v}/3.6)²/[9.81(${v.R})] = ${g(r.ratio)}. Solving the same relation for the friction: μ = (${g(r.ratio)} − ${g(r.tan)})/(1 + ${g(r.ratio)}×${g(r.tan)}) = ${f(r.need)}. This is less than ${v.mu}, so the van holds the road.`,
  ],

  refs: ['Dynamics of circular motion on a banked road: v²/(gR) = (tan θ + μ)/(1 − μ tan θ)'],

  // Hand-solved: tan θ = 277.78/2452.5 = 0.11326, 6.46°; v = √(2452.5 × 0.42780) = 32.39 m/s = 116.6 km/h; μ = (0.20136 - 0.11326)/1.02281 = 0.0861.
  reference_instance: { vars: { R: 250, v0: 60, mu: 0.3, v: 80 }, answers: ['6.46', '117', '0.0861'] },

  status: 'verified',
  bank_version: null,
};
