// MSTE-PHYS-ROTOR-001 — time for a constant torque to bring a disk up to speed.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { flywheelSpinUp } from '../../../js/models/flywheelSpinUp.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-PHYS-ROTOR-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Rotation of a solid disk: time to reach a speed under constant torque',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 30, max: 120, step: 10, unit: 'kg' },
    R: { min: 0.2, max: 0.6, step: 0.05, unit: 'm' },
    Tq: { min: 10, max: 60, step: 5, unit: 'N·m' },
    N: { min: 200, max: 900, step: 50, unit: 'rev/min' },
  },
  constraints: [
    { rule: 'time between 1 and 60 s', test: (v) => { const t = flywheelSpinUp(v).t; return t >= 1 && t <= 60; } },
  ],

  stem: 'The flywheel of a bar-cutting machine is a solid steel disk with a mass of {m} kg and a radius of {R} m. The motor applies a constant net torque of {Tq} N·m to it, starting from rest.'
    + ' The machine is ready for use when the flywheel turns at {N} rev/min.',

  figure: null,
  model: flywheelSpinUp,
  live: null,

  items: [
    {
      ask: 'How long does it take for the flywheel to reach that speed?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'usedThinRingInertia', value: (v, r) => 2 * r.t },
        { name: 'usedRevPerMinuteDirectly', value: (v, r) => v.N / r.alpha },
        { name: 'usedRevPerSecond', value: (v, r) => v.N / 60 / r.alpha },
        { name: 'usedDiameterForRadius', value: (v, r) => 4 * r.t },
        { name: 'usedAverageSpeed', value: (v, r) => r.t / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Moment of inertia of a solid disk: I = mR²/2 = ${v.m}(${v.R})²/2 = ${g(r.I)} kg·m².`,
    `Angular acceleration: α = T/I = ${v.Tq}/${g(r.I)} = ${g(r.alpha)} rad/s².`,
    `Final speed: ω = 2π(${v.N})/60 = ${g(r.w)} rad/s.`,
    `Time: t = ω/α = ${g(r.w)}/${g(r.alpha)} = ${f(r.t)} s.`,
  ],

  refs: ['Dynamics of rotation: T = Iα, solid disk I = mR²/2'],

  // Hand-solved: I = 4; alpha = 5; w = 31.416; t = 6.283 s.
  reference_instance: { vars: { m: 50, R: 0.4, Tq: 20, N: 300 }, answers: ['6.28'] },

  status: 'verified',
  bank_version: null,
};
