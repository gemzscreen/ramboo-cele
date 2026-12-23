// MSTE-CM-LAYERS-001 — mat poured in layers: longest time between concrete trucks.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { layerPour } from '../../../js/models/layerPour.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LAYERS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Mat poured in layers: longest time between concrete trucks',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 12, max: 36, step: 2, unit: 'm' },
    B: { min: 8, max: 20, step: 1, unit: 'm' },
    t: { min: 300, max: 450, step: 50, unit: 'mm' },
    ts: { min: 1.5, max: 2.5, step: 0.5, unit: 'h' },
    V: { min: 5, max: 8, step: 1, unit: 'm³' },
  },
  constraints: [
    { rule: 'the mat is longer than wide', test: (v) => v.L >= v.B + 2 },
    { rule: 'the trucks come every 3 to 15 minutes', test: (v) => { let r; try { r = layerPour(v); } catch { return false; } return r.gap >= 3 && r.gap <= 15; } },
  ],

  stem: 'A thick concrete mat {L} m long and {B} m wide is poured in level layers {t} mm thick, over its full area. To avoid a cold joint, every spot must be covered by the next layer within {ts} hours. Each truck brings {V} m³ of concrete. The work never stops, and nothing is wasted.',

  figure: null,
  model: layerPour,
  live: null,

  items: [
    {
      ask: 'What is the longest time that may pass between one truck and the next?',
      pick: 'gap', unit: 'minutes', sig: 3,
      distractors: [
        { name: 'usedOneMinuteRate', value: (v, r) => r.Q / 60 },
        { name: 'usedHalfTheTime', value: (v, r) => r.gap / 2 },
        { name: 'usedOneHour', value: (v, r) => r.gap / v.ts },
        { name: 'usedTwoLayers', value: (v, r) => 2 * r.gap },
        { name: 'gaveTrucksForLayer', value: (v, r) => (v.L * v.B * v.t) / 1000 / v.V },
        { name: 'invertedTime', value: (v, r) => r.gap / v.ts ** 2 },
        { name: 'multipliedByTime', value: (v, r) => r.gap * v.ts },
      ],
    },
  ],

  solution: (v, r) => [
    `One layer holds ${v.L}(${v.B})(${v.t / 1000}) = ${g((v.L * v.B * v.t) / 1000)} m³.`,
    `It must be placed within ${v.ts} h, so the rate is at least ${g(r.Q)} m³/h.`,
    `A truck of ${v.V} m³ is then used up in 60(${v.V})/${g(r.Q)} = ${say(r.gap)} minutes. The next one must come by then.`,
  ],

  refs: ['Construction methods: placing mass concrete in layers, cold joints'],

  // Hand-solved: 96 m³ in 2 h = 48 m³/h; 360/48 = 7.5.
  reference_instance: { vars: { L: 20, B: 12, t: 400, ts: 2, V: 6 }, answers: ['7.50'] },

  status: 'verified',
  bank_version: null,
};
