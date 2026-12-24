// HGE-SEEP-LANE-001 — creep of water below a dam: weighted creep length, safe water level, sheet pile needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { laneCreep } from '../../../js/models/laneCreep.js';
import { figCreepPath } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SEEP-LANE-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.seepage-stress',
  archetype: 'Creep of water below a dam: weighted creep length, safe water level, sheet pile needed',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 9, max: 30, step: 1, unit: 'm' },
    d: { min: 2, max: 6, step: 0.5, unit: 'm' },
    h: { min: 2, max: 6, step: 0.2, unit: 'm' },
    C: { min: 5, max: 8.5, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the pile is too short for this water, but not by much', test: (v) => { let r; try { r = laneCreep(v); } catch { return false; } return r.R <= 0.92 * v.C && r.R >= 0.5 * v.C && r.dn <= 12; } },
  ],

  stem: 'A low dam has a flat base {b} m wide that lies on sand. A sheet pile {d} m deep stands below its upstream end. The water behind the dam is {h} m deep, and there is none downstream. In the method of Lane, the water creeps down one side of the sheet pile, up the other and along the base. The upright parts count in full and the level part counts one third. For this sand the weighted creep length must be at least {C} times the difference of the water levels.',

  figure: figCreepPath,
  model: laneCreep,
  live: null,

  items: [
    {
      ask: 'Determine the weighted creep length.',
      pick: 'W', unit: 'm', sig: 3,
      distractors: [
        { name: 'wholeLength', value: (v, r) => 2 * v.d + v.b },
        { name: 'oneSideOfPile', value: (v, r) => v.d + v.b / 3 },
        { name: 'thirdOfPile', value: (v, r) => (2 * v.d) / 3 + v.b },
        { name: 'thirdOfAll', value: (v, r) => (2 * v.d + v.b) / 3 },
        { name: 'baseOnly', value: (v, r) => v.b / 3 },
        { name: 'oneSideWhole', value: (v, r) => v.d + v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'How deep may the water behind this dam safely be?',
      pick: 'hm', unit: 'm', sig: 3,
      distractors: [
        { name: 'wholeLength', value: (v, r) => (2 * v.d + v.b) / v.C },
        { name: 'oneSideOfPile', value: (v, r) => (v.d + v.b / 3) / v.C },
        { name: 'presentDepth', value: (v, r) => v.h },
        { name: 'baseOnly', value: (v, r) => v.b / v.C },
        { name: 'presentRatio', value: (v, r) => r.R },
        { name: 'pileOnly', value: (v, r) => (2 * v.d) / v.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.hm) >= 0.03 * r.hm,
    },
    {
      ask: 'How deep must the sheet pile be for the present water depth of {h} m?',
      pick: 'dn', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneSideOfPile', value: (v, r) => 2 * r.dn },
        { name: 'wholeBase', value: (v, r) => Math.abs(v.C * v.h - v.b) / 2 },
        { name: 'leftOutBase', value: (v, r) => (v.C * v.h) / 2 },
        { name: 'addedDepth', value: (v, r) => r.dn - v.d },
        { name: 'byProportion', value: (v, r) => (v.d * v.C) / r.R },
        { name: 'thirdOfAll', value: (v, r) => Math.abs(3 * v.C * v.h - v.b) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dn) >= 0.03 * r.dn,
    },
  ],

  solution: (v, r) => [
    `W = 2(${v.d}) + ${v.b}/3 = ${say(r.W)} m. The level way counts less, because the soil can sink away from the flat base and leave an open path.`,
    `h = ${g(r.W)}/${v.C} = ${say(r.hm)} m. The present ${v.h} m gives a ratio of only ${g(r.R)}, so grains may be washed out below the dam.`,
    `2d + ${v.b}/3 = ${v.C}(${v.h}) = ${g(v.C * v.h)}, so d = ${say(r.dn)} m.`,
  ],

  refs: ['Seepage: weighted creep (Lane)'],

  // Hand-solved: 6 + 6; 12/5; 4.5.
  reference_instance: { vars: { b: 18, d: 3, h: 3, C: 5 }, answers: ['12.0', '2.40', '4.50'] },

  status: 'verified',
  bank_version: null,
};
