// MSTE-PHYS-ECHO-001 — echo in a concrete pile: depth of a flaw.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pileEcho } from '../../../js/models/pileEcho.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-ECHO-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Echo in a concrete pile: depth of a flaw',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 26, max: 40, step: 1, unit: 'GPa' },
    p: { min: 2300, max: 2450, step: 50, unit: 'kg/m³' },
    t: { min: 3, max: 12, step: 0.2, unit: 'ms' },
  },
  constraints: [
  ],

  stem: 'The top of a cast concrete pile is tapped with a small hammer. The blow runs down the pile as a wave along its length, with a speed of √(E/ρ), and a crack sends part of it back. The concrete has a modulus of elasticity of {E} GPa and a density of {p:comma} kg/m³.',

  figure: null,
  model: pileEcho,
  live: null,

  items: [
    {
      ask: 'The echo from the crack reaches the top {t} ms after the blow. How deep is the crack?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutReturn', value: (v, r) => 2 * r.z },
        { name: 'tookHalfAgain', value: (v, r) => r.z / 2 },
        { name: 'usedSoundInAir', value: (v, r) => (343 * v.t) / 2000 },
        { name: 'usedSoundInWater', value: (v, r) => (1480 * v.t) / 2000 },
        { name: 'usedUnitWeight', value: (v, r) => (Math.sqrt((1e9 * v.E) / (9.81 * v.p)) * v.t) / 2000 },
        { name: 'usedUnitWeightOneWay', value: (v, r) => (Math.sqrt((1e9 * v.E) / (9.81 * v.p)) * v.t) / 1000 },
      ],
      valid: (x) => x > 0.3,
    },
  ],

  solution: (v, r) => [
    `Speed of the wave: √(${v.E} × 10⁹/${v.p}) = ${g(r.c)} m/s.`,
    `In ${v.t} ms it travels ${g(r.c)}(${g(v.t / 1000)}) = ${g(2 * r.z)} m, down to the crack and back.`,
    `Depth: ${g(2 * r.z)}/2 = ${say(r.z)} m.`,
  ],

  refs: ['Physics: speed of a longitudinal wave in a rod, echo'],

  // Hand-solved: √(32 × 10⁹/2400) = 3651.5 m/s; 3651.5(0.008)/2 = 14.6.
  reference_instance: { vars: { E: 32, p: 2400, t: 8 }, answers: ['14.6'] },

  status: 'verified',
  bank_version: null,
};
