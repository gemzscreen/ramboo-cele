// HGE-FP-FILM-001 — plate sliding down an incline on an oil film.
// Situation. Original scenario and wording (ROADMAP §3).
import { plateOnFilm } from '../../../js/models/plateOnFilm.js';
import { figPlateOnFilm } from '../../../js/figures/fluids.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-FP-FILM-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.viscosity',
  archetype: 'Newton’s law of viscosity: plate sliding on an oil film, shear stress, terminal speed, power',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b: { min: 0.4, max: 1, step: 0.1, unit: 'm' },
    W: { min: 100, max: 400, step: 20, unit: 'N' },
    theta: { min: 15, max: 35, step: 5, unit: '°' },
    t: { min: 0.5, max: 2, step: 0.5, unit: 'mm' },
    mu: { min: 0.1, max: 0.5, step: 0.05, unit: 'Pa·s' },
  },
  constraints: [
    { rule: 'terminal speed between 0.2 and 2.5 m/s', test: (v) => { const V = plateOnFilm(v).V; return V >= 0.2 && V <= 2.5; } },
  ],

  stem: 'A square plate {b} m on a side and weighing {W} N slides down a plane inclined at {theta}° to the horizontal. A film of oil {t} mm thick and with a dynamic viscosity of '
    + '{mu} Pa·s fills the gap between the plate and the plane. The plate has reached a constant speed. Take the velocity to vary in a straight line across the film and neglect air resistance.',

  figure: figPlateOnFilm,
  model: plateOnFilm,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress in the oil.',
      pick: 'tau', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'usedCosineOfSlope', value: (v, r) => (v.W * r.cos) / r.area },
        { name: 'ignoredTheSlope', value: (v, r) => v.W / r.area },
        { name: 'dividedBySideNotArea', value: (v, r) => r.drive / v.b },
        { name: 'usedTangentOfSlope', value: (v, r) => r.tau / r.cos },
        { name: 'countedBothFaces', value: (v, r) => r.tau / 2 },
      ],
    },
    {
      ask: 'Determine the constant speed of the plate.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedCosineOfSlope', value: (v, r) => (r.V * r.cos) / r.sin },
        { name: 'ignoredTheSlope', value: (v, r) => r.V / r.sin },
        { name: 'usedMeanSpeedOfFilm', value: (v, r) => r.V / 2 },
        { name: 'countedBothFaces', value: (v, r) => 2 * r.V },
        { name: 'dividedBySideNotArea', value: (v, r) => r.V * v.b },
      ],
    },
    {
      ask: 'Determine the rate at which energy is lost in the oil.',
      pick: 'power', unit: 'W', sig: 3,
      distractors: [
        { name: 'usedFullWeight', value: (v, r) => v.W * r.V },
        { name: 'usedMeanSpeedOfFilm', value: (v, r) => r.power / 2 },
        { name: 'usedCosineOfSlope', value: (v, r) => v.W * r.cos * r.V },
        { name: 'multipliedStressBySpeed', value: (v, r) => r.tau * r.V },
        { name: 'countedBothFaces', value: (v, r) => 2 * r.power },
      ],
    },
  ],

  solution: (v, r) => [
    'At constant speed the plate has no acceleration, so the drag of the oil balances the part of the weight that acts down the slope.',
    `Driving force: W sin θ = ${v.W} sin ${v.theta}° = ${g(r.drive)} N. Contact area: ${v.b}² = ${g(r.area)} m².`,
    `Shear stress: τ = ${g(r.drive)}/${g(r.area)} = ${f(r.tau)} Pa.`,
    `Newton’s law of viscosity: τ = μV/t, so V = τt/μ = ${g(r.tau)}(${v.t / 1000})/${v.mu} = ${f(r.V)} m/s.`,
    `Energy lost per second: P = FV = ${g(r.drive)}(${g(r.V)}) = ${f(r.power)} W. This equals the potential energy the plate gives up each second, and it heats the oil.`,
  ],

  refs: ['Newton’s law of viscosity: τ = μ dV/dy', 'Power = force × speed'],

  // Hand-solved: 200 sin 20 = 68.404 N; /0.25 = 273.62 Pa; V = 273.62(0.001)/0.2 = 1.3681 m/s; P = 68.404(1.3681) = 93.58 W.
  reference_instance: { vars: { b: 0.5, W: 200, theta: 20, t: 1, mu: 0.2 }, answers: ['274', '1.37', '93.6'] },

  status: 'verified',
  bank_version: null,
};
