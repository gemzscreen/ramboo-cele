// MSTE-PHYS-ICE-001 — ice in the mixing water of concrete.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { iceInMix } from '../../../js/models/iceInMix.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-ICE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Ice in the mixing water of concrete',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 140, max: 200, step: 5, unit: 'kg' },
    T1: { min: 24, max: 34, step: 1, unit: '°C' },
    T2: { min: 4, max: 14, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'the ice is at least 15 kg', test: (v) => { let r; try { r = iceInMix(v); } catch { return false; } return r.x >= 15; } },
  ],

  stem: 'On a hot day the mixing water of concrete is cooled with ice. The mix needs {W} kg of water in all, with the melted ice counted. The tap water is at {T1}°C and the ice is at 0°C. When all the ice has melted, the water must be at {T2}°C. Water has a specific heat of 4.19 kJ/(kg·K), and it takes 334 kJ to melt 1 kg of ice. Neglect the heat from the surroundings.',

  figure: null,
  model: iceInMix,
  live: null,

  items: [
    {
      ask: 'How much ice is needed?',
      pick: 'x', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutMelting', value: (v, r) => (v.W * (v.T1 - v.T2)) / v.T1 },
        { name: 'leftOutWarmingOfMelt', value: (v, r) => (v.W * 4.19 * (v.T1 - v.T2)) / (334 + 4.19 * (v.T1 - v.T2)) },
        { name: 'addedIceToAllWater', value: (v, r) => (v.W * 4.19 * (v.T1 - v.T2)) / (334 + 4.19 * v.T2) },
        { name: 'cooledToZero', value: (v, r) => (v.W * 4.19 * v.T1) / (334 + 4.19 * v.T1) },
        { name: 'usedFinalTemperature', value: (v, r) => (v.W * 4.19 * v.T2) / (334 + 4.19 * v.T2) },
        { name: 'usedMeltingOnly', value: (v, r) => (v.W * 4.19 * (v.T1 - v.T2)) / 334 },
      ],
    },
  ],

  solution: (v, r) => [
    `Let x be the mass of ice. The tap water, ${v.W} − x, cools from ${v.T1} to ${v.T2}°C and gives 4.19(${v.T1 - v.T2})(${v.W} − x) kJ.`,
    `The ice melts and its water warms to ${v.T2}°C: x[334 + 4.19(${v.T2})] = ${g(334 + 4.19 * v.T2)}x kJ.`,
    `Equal heat, with x collected: x[334 + 4.19(${v.T2}) + 4.19(${v.T1 - v.T2})] = 4.19(${v.T1 - v.T2})(${v.W}).`,
    `x = 4.19(${v.T1 - v.T2})(${v.W})/[334 + 4.19(${v.T1})] = ${say(r.x)} kg, or ${g(r.share)}% of the water.`,
  ],

  refs: ['Physics: heat of fusion and heat balance', 'Concrete practice: cooling of concrete with ice'],

  // Hand-solved: 180(83.8)/459.7 = 32.8.
  reference_instance: { vars: { W: 180, T1: 30, T2: 10 }, answers: ['32.8'] },

  status: 'verified',
  bank_version: null,
};
