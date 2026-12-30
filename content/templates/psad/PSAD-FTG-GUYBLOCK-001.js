// PSAD-FTG-GUYBLOCK-001 — concrete block that holds a guy wire: safety against lifting, safety against sliding, side for a wanted safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { guyBlock } from '../../../js/models/guyBlock.js';
import { figGuyBlock } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-GUYBLOCK-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Concrete block that holds a guy wire: safety against lifting, safety against sliding, side for a wanted safety',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    T: { min: 10, max: 60, step: 1, unit: 'kN' },
    o: { min: 30, max: 60, step: 5, unit: '°' },
    a: { min: 1.2, max: 2.6, step: 0.1, unit: 'm' },
    h: { min: 0.6, max: 1.4, step: 0.1, unit: 'm' },
    u: { min: 0.4, max: 0.6, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a block that holds', test: (v) => { let r; try { r = guyBlock(v); } catch { return false; } return r.S >= 1.1 && r.S <= 3.2; } },
    { rule: 'a safety that is not the wanted one already', test: (v) => { let r; try { r = guyBlock(v); } catch { return false; } return Math.abs(r.S - 1.5) >= 0.1; } },
    { rule: 'a block that is wider than high', test: (v) => v.a >= 1.4 * v.h },
  ],

  stem: 'A guy wire of a mast is tied to the middle of the top of a concrete block that stands on the ground. The block is square, {a} m by {a} m, and {h} m thick. The wire pulls with {T} kN at {o}° from the horizontal. Concrete weighs 24 kN/m³, and the friction factor under the block is {u}. Neglect the soil at the sides.',

  figure: figGuyBlock,
  model: guyBlock,
  live: null,

  items: [
    {
      ask: 'What is the factor of safety against lifting?',
      pick: 'U', unit: '', sig: 3,
      distractors: [
        { name: 'wholePull', value: (v, r) => r.W / v.T },
        { name: 'levelPart', value: (v, r) => r.W / (v.T * Math.cos((v.o * Math.PI) / 180)) },
        { name: 'pullTakenOff', value: (v, r) => r.U - 1 },
        { name: 'half', value: (v, r) => r.U / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.U },
        { name: 'inverted', value: (v, r) => 1 / r.U },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'What is the factor of safety against sliding?',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'upwardPartLeftOut', value: (v, r) => (v.u * r.W) / (v.T * Math.cos((v.o * Math.PI) / 180)) },
        { name: 'upwardPartAdded', value: (v, r) => (v.u * (r.W + v.T * Math.sin((v.o * Math.PI) / 180))) / (v.T * Math.cos((v.o * Math.PI) / 180)) },
        { name: 'wholePull', value: (v, r) => (v.u * (r.W - v.T * Math.sin((v.o * Math.PI) / 180))) / v.T },
        { name: 'partsExchanged', value: (v, r) => (v.u * (r.W - v.T * Math.cos((v.o * Math.PI) / 180))) / (v.T * Math.sin((v.o * Math.PI) / 180)) },
        { name: 'noFriction', value: (v, r) => r.S / v.u },
        { name: 'half', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'What side would a block with the same thickness need for a factor of safety of 1.5 against sliding?',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'safetyOne', value: (v, r) => Math.sqrt((v.T * (Math.cos((v.o * Math.PI) / 180) / v.u + Math.sin((v.o * Math.PI) / 180))) / (24 * v.h)) },
        { name: 'upwardPartLeftOut', value: (v, r) => Math.sqrt((1.5 * v.T * Math.cos((v.o * Math.PI) / 180)) / (24 * v.u * v.h)) },
        { name: 'inProportion', value: (v, r) => (1.5 * v.a) / r.S },
        { name: 'areaForSide', value: (v, r) => r.b * r.b },
        { name: 'half', value: (v, r) => r.b / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.b },
        { name: 'frictionLeftOut', value: (v, r) => Math.sqrt((v.T * (1.5 * Math.cos((v.o * Math.PI) / 180) + Math.sin((v.o * Math.PI) / 180))) / (24 * v.h)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
  ],

  solution: (v, r) => [
    `The wire pulls up with ${v.T} sin ${v.o}° = ${g(v.T * Math.sin((v.o * Math.PI) / 180))} kN and sideways with ${v.T} cos ${v.o}° = ${g(v.T * Math.cos((v.o * Math.PI) / 180))} kN. The block weighs 24(${v.a})²(${v.h}) = ${g(r.W)} kN. Lifting: ${g(r.W)}/${g(v.T * Math.sin((v.o * Math.PI) / 180))} = ${say(r.U)}.`,
    `The upward pull takes weight off the ground. Friction: ${v.u}(${g(r.W)} − ${g(v.T * Math.sin((v.o * Math.PI) / 180))}) = ${g(v.u * (r.W - v.T * Math.sin((v.o * Math.PI) / 180)))} kN. Sliding: ${g(v.u * (r.W - v.T * Math.sin((v.o * Math.PI) / 180)))}/${g(v.T * Math.cos((v.o * Math.PI) / 180))} = ${say(r.S)}.`,
    `For 1.5: ${v.u}(W − ${g(v.T * Math.sin((v.o * Math.PI) / 180))}) = 1.5(${g(v.T * Math.cos((v.o * Math.PI) / 180))}), so W = ${g(24 * v.h * r.b * r.b)} kN. The side is √[${g(24 * v.h * r.b * r.b)}/(24 × ${v.h})] = ${say(r.b)} m. A block that is buried also gets help from the soil in front of it, and it can then be smaller. Tipping must be checked too.`,
  ],

  refs: ['Foundations: anchor blocks'],

  // Hand-solved: 77.76/16.0697 = 4.83892; 0.5(61.6903)/19.1511 = 1.61062; root of 73.5230/24 = 1.75027.
  reference_instance: { vars: { T: 25, o: 40, a: 1.8, h: 1, u: 0.5 }, answers: ['4.84', '1.61', '1.75'] },

  status: 'verified',
  bank_version: null,
};
