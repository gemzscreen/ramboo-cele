// MSTE-DE-SHM-001 — amplitude of a free vibration from its differential equation.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { freeVibration } from '../../../js/models/freeVibration.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-DE-SHM-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Second-order equation y″ + ω²y = 0: amplitude from the initial displacement and velocity',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    K: { min: 16, max: 144, step: 4, unit: '' },
    y0: { min: 5, max: 30, step: 1, unit: 'mm' },
    v0: { min: 40, max: 300, step: 10, unit: 'mm/s' },
  },
  constraints: [
    { rule: 'the two parts of the motion are of similar size', test: (v) => { const k = freeVibration(v).c2 / v.y0; return k >= 0.5 && k <= 2; } },
  ],

  stem: 'The sway y of a water tank on a tower, in millimetres, follows the differential equation y″ + {K}y = 0, with time in seconds. At t = 0 the tank is {y0} mm from its rest position and is moving away from it at {v0} mm/s.',

  figure: null,
  model: freeVibration,
  live: null,

  items: [
    {
      ask: 'Determine the amplitude of the motion.',
      pick: 'amp', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedInitialDisplacement', value: (v, r) => v.y0 },
        { name: 'dividedByKNotOmega', value: (v, r) => Math.hypot(v.y0, v.v0 / v.K) },
        { name: 'addedTheTwoParts', value: (v, r) => v.y0 + r.c2 },
        { name: 'usedVelocityPartOnly', value: (v, r) => r.c2 },
        { name: 'forgotToDivideByOmega', value: (v, r) => Math.hypot(v.y0, v.v0) },
      ],
    },
  ],

  solution: (v, r) => [
    `The auxiliary equation is m² + ${v.K} = 0, so m = ±${g(r.w)}i and y = C₁ cos ωt + C₂ sin ωt with ω = √${v.K} = ${g(r.w)} rad/s.`,
    `y(0) = ${v.y0} gives C₁ = ${v.y0} mm. y′(0) = ωC₂ = ${v.v0} gives C₂ = ${v.v0}/${g(r.w)} = ${g(r.c2)} mm.`,
    `Amplitude: √(C₁² + C₂²) = √(${v.y0}² + ${g(r.c2)}²) = ${f(r.amp)} mm.`,
  ],

  refs: ['Differential equations: y″ + ω²y = 0 has the solution C₁ cos ωt + C₂ sin ωt'],

  // Hand-solved: w = 6; C2 = 90/6 = 15; sqrt(400 + 225) = 25.0.
  reference_instance: { vars: { K: 36, y0: 20, v0: 90 }, answers: ['25.0'] },

  status: 'verified',
  bank_version: null,
};
