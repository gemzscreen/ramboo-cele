// MSTE-PHYS-POLE-001 — pole that falls over about its foot: speed of the top.
// Single item. Original scenario and wording (ROADMAP §3).
import { fallingPole } from '../../../js/models/fallingPole.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-POLE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Pole that falls over about its foot: speed of the top',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 14, step: 0.5, unit: 'm' },
    q: { min: 40, max: 85, step: 5, unit: '°' },
  },
  constraints: [
  ],

  stem: 'A uniform timber pole {L} m long stands upright on the ground without a brace. It starts to fall from rest, and its foot does not slide, so it turns about the foot. Use g = 9.81 m/s².',

  figure: null,
  model: fallingPole,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the top of the pole when it has turned {q}° from the vertical.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedFreeFall', value: (v, r) => Math.sqrt(4 * 9.81 * r.drop) },
        { name: 'gaveCenter', value: (v, r) => r.v / 2 },
        { name: 'usedCentralInertia', value: (v, r) => 2 * r.v },
        { name: 'usedFreeFallOfCenter', value: (v, r) => Math.sqrt(2 * 9.81 * r.drop) },
        { name: 'usedSine', value: (v, r) => Math.sqrt(3 * 9.81 * v.L * Math.sin((v.q * Math.PI) / 180)) },
        { name: 'usedCosine', value: (v, r) => Math.sqrt(3 * 9.81 * v.L * Math.cos((v.q * Math.PI) / 180)) },
        { name: 'fellWholeLength', value: (v, r) => Math.sqrt(3 * 9.81 * v.L) },
        { name: 'usedFullLength', value: (v, r) => r.v * Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0.5 && Math.abs(x - r.v) >= 0.05 * r.v,
    },
  ],

  solution: (v, r) => [
    `The center of the pole goes down by (${v.L}/2)(1 − cos ${v.q}°) = ${g(r.drop)} m.`,
    `The energy lost becomes energy of rotation about the foot: mg(${g(r.drop)}) = ½(mL²/3)ω².`,
    `ω = √[6(9.81)(${g(r.drop)})]/${v.L} = ${g(r.w)} rad/s, and the top moves at v = ωL = ${g(r.w)}(${v.L}) = ${say(r.v)} m/s.`,
  ],

  refs: ['Dynamics: rotation about a fixed axis, energy'],

  // Hand-solved: sqrt(132.435) = 11.5.
  reference_instance: { vars: { L: 9, q: 60 }, answers: ['11.5'] },

  status: 'verified',
  bank_version: null,
};
