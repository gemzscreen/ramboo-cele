// MSTE-PHYS-SWING-001 — load that swings on a crane cable: largest pull.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { swingingLoad } from '../../../js/models/swingingLoad.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-SWING-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Load that swings on a crane cable: largest pull',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 400, max: 4000, step: 100, unit: 'kg' },
    L: { min: 5, max: 20, step: 1, unit: 'm' },
    q: { min: 20, max: 45, step: 5, unit: '°' },
  },
  constraints: [
  ],

  stem: 'A {m:comma} kg load hangs from a crane on a cable {L} m long. A tag line holds the load to one side, with the cable {q}° from the vertical. The tag line breaks and the load swings from rest. Neglect the weight of the cable and the resistance of the air.',

  figure: null,
  model: swingingLoad,
  live: null,

  items: [
    {
      ask: 'Determine the largest pull in the cable during the swing.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'usedCosineAtStart', value: (v, r) => r.W * Math.cos((v.q * Math.PI) / 180) },
        { name: 'leftOutTwoOfEnergy', value: (v, r) => r.W * (2 - Math.cos((v.q * Math.PI) / 180)) },
        { name: 'dividedByCosine', value: (v, r) => r.W / Math.cos((v.q * Math.PI) / 180) },
        { name: 'usedSine', value: (v, r) => r.W * (1 + 2 * Math.sin((v.q * Math.PI) / 180)) },
        { name: 'doubledWeight', value: (v, r) => 2 * r.W },
      ],
    },
  ],

  solution: (v, r) => [
    `The pull is largest at the lowest point, where the load is fastest.`,
    `Energy: v² = 2(9.81)(${v.L})(1 − cos ${v.q}°) = ${g(r.v * r.v)}, so v = ${g(r.v)} m/s.`,
    `The cable carries the weight and turns the load: T = ${v.m}(9.81 + ${g(r.v * r.v)}/${v.L})/1000 = ${say(r.T)} kN.`,
    `In short, T = W(3 − 2 cos θ). The length of the cable drops out.`,
  ],

  refs: ['Physics: conservation of energy and circular motion'],

  // Hand-solved: 9.81(3 − 2 cos 40°) = 9.81(1.46791) = 14.4.
  reference_instance: { vars: { m: 1000, L: 10, q: 40 }, answers: ['14.4'] },

  status: 'verified',
  bank_version: null,
};
