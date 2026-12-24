// MSTE-PHYS-CABLEFAULT-001 — damaged cable: distance to the fault by a bridge with equal cores.
// Single item. Original scenario and wording (ROADMAP §3).
import { cableFault } from '../../../js/models/cableFault.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-CABLEFAULT-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Damaged cable: distance to the fault by a bridge with equal cores',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 400, max: 1500, step: 50, unit: 'm' },
    P: { min: 300, max: 900, step: 10, unit: 'Ω' },
    Q: { min: 60, max: 290, step: 10, unit: 'Ω' },
  },
  constraints: [
    { rule: 'the fault is not close to an end', test: (v) => { const x = (2 * v.Q) / (v.P + v.Q); return x >= 0.2 && x <= 0.85 && Math.abs(x - 0.5) >= 0.03; } },
  ],

  stem: 'A buried cable {L} m long has two equal copper cores. One core touches the earth at an unknown place. At the far end the two cores are joined. At the near end, a bridge is connected: a resistor of {P} Ω leads to the sound core and a resistor of {Q} Ω to the damaged core. With these values the bridge is in balance, with the battery between the earth and the point where the two resistors meet.',

  figure: null,
  model: cableFault,
  live: null,

  items: [
    {
      ask: 'How far from the near end is the fault?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneLength', value: (v, r) => (v.L * v.Q) / (v.P + v.Q) },
        { name: 'plainRatio', value: (v, r) => (v.L * v.Q) / v.P },
        { name: 'fromFarEnd', value: (v, r) => v.L - r.x },
        { name: 'mixedLengths', value: (v, r) => (v.L * v.P) / (v.P + v.Q) },
        { name: 'loopRatio', value: (v, r) => (2 * v.L * v.Q) / v.P },
        { name: 'halfCable', value: (v, r) => v.L / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The joined cores make one wire of 2(${v.L}) = ${2 * v.L} m, and the fault divides it into x and ${2 * v.L} − x. The resistance of a core grows evenly with its length.`,
    `In balance, ${v.P}/${v.Q} = (${2 * v.L} − x)/x.`,
    `x = ${2 * v.L}(${v.Q})/(${v.P} + ${v.Q}) = ${say(r.x)} m. One small pit is enough to repair the cable.`,
  ],

  refs: ['Physics: Wheatstone bridge'],

  // Hand-solved: 1200(200)/600.
  reference_instance: { vars: { L: 600, P: 400, Q: 200 }, answers: ['400'] },

  status: 'verified',
  bank_version: null,
};
