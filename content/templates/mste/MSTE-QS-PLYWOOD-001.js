// MSTE-QS-PLYWOOD-001 — sheets of plywood for column forms used more than once.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { plywoodSheets } from '../../../js/models/plywoodSheets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PLYWOOD-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Sheets of plywood for column forms used more than once',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 12, max: 60, step: 2, unit: '' },
    b: { min: 300, max: 700, step: 50, unit: 'mm' },
    H: { min: 2.6, max: 4.2, step: 0.2, unit: 'm' },
    k: { min: 2, max: 4, step: 1, unit: '' },
    w: { min: 5, max: 15, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'whole sets of forms', test: (v) => v.n % v.k === 0 },
    { rule: '12 to 120 sheets, not near a whole number', test: (v) => { let r; try { r = plywoodSheets(v); } catch { return false; } return r.N >= 12 && r.N <= 120 && Math.abs(r.x - Math.round(r.x)) >= 0.04; } },
  ],

  stem: 'A building has {n} square columns, {b} mm on a side, to be cast to a height of {H} m. All four faces are formed with plywood sheets of 1.2 m by 2.4 m, and the forms are as wide as the faces. The same forms are used {k} times. Add {w}% to the area for cutting and waste.',

  figure: null,
  model: plywoodSheets,
  live: null,

  items: [
    {
      ask: 'How many sheets must be bought?',
      pick: 'N', unit: 'sheets', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutReuse', value: (v, r) => Math.ceil(r.x * v.k) },
        { name: 'leftOutWaste', value: (v, r) => Math.ceil((100 * r.x) / (100 + v.w)) },
        { name: 'usedTwoFaces', value: (v, r) => Math.ceil(r.x / 2) },
        { name: 'usedThreeFaces', value: (v, r) => Math.ceil(0.75 * r.x) },
        { name: 'subtractedWaste', value: (v, r) => Math.ceil((r.x * (100 - v.w)) / (100 + v.w)) },
        { name: 'usedOneFewerUse', value: (v, r) => Math.ceil((r.x * v.k) / (v.k - 1)) },
        { name: 'countedFirstUseApart', value: (v, r) => Math.ceil((r.x * v.k) / (v.k + 1)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Contact area: ${v.n}(4)(${v.b / 1000})(${v.H}) = ${g(r.A)} m².`,
    `Forms to build for ${v.k} uses: ${g(r.A)}/${v.k} = ${g(r.A / v.k)} m². With waste: ${g((r.A / v.k) * (1 + v.w / 100))} m².`,
    `One sheet covers 2.88 m²: ${g((r.A / v.k) * (1 + v.w / 100))}/2.88 = ${g(r.x)}, so buy ${r.N} sheets.`,
  ],

  refs: ['Quantity surveying: formwork area and plywood'],

  // Hand-solved: 20(4)(0.4)(3) = 96 m²; 48(1.1) = 52.8; 52.8/2.88 = 18.33: 19 sheets.
  reference_instance: { vars: { n: 20, b: 400, H: 3, k: 2, w: 10 }, answers: ['19'] },

  status: 'verified',
  bank_version: null,
};
