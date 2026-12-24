// MSTE-QS-ROOF-001 — gable roof: total length of long roofing sheets.
// Single item. Original scenario and wording (ROADMAP §3).
import { gableSheets } from '../../../js/models/gableSheets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-ROOF-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.masonry-finishes',
  archetype: 'Gable roof: total length of long roofing sheets',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 12, max: 36, step: 1, unit: 'm' },
    B: { min: 6, max: 14, step: 0.5, unit: 'm' },
    e: { min: 0.4, max: 1, step: 0.1, unit: 'm' },
    c: { min: 0.6, max: 0.95, step: 0.05, unit: 'm' },
    a: { min: 12, max: 30, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the last sheet is only partly needed', test: (v) => { const x = v.L / v.c; const f = x - Math.floor(x); return f >= 0.1 && f <= 0.95; } },
  ],

  stem: 'A gable roof covers a building that is {B} m wide, with the ridge along the middle. The roof is {L} m long, measured along the ridge. At each eave it reaches {e} m beyond the wall, measured level. Both sides slope at {a}°. Each roofing sheet runs in one piece from the ridge to the eave and covers {c} m along the ridge. Only whole sheets are bought. Neglect the thickness of the walls and the lap at the ridge.',

  figure: null,
  model: gableSheets,
  live: null,

  items: [
    {
      ask: 'Determine the total length of the sheets for the two sides.',
      pick: 'T', unit: 'm', sig: 3,
      distractors: [
        { name: 'levelLength', value: (v, r) => r.T * Math.cos((v.a * Math.PI) / 180) },
        { name: 'leftOutOverhang', value: (v, r) => (r.N * v.B) / Math.cos((v.a * Math.PI) / 180) },
        { name: 'oneSide', value: (v, r) => r.T / 2 },
        { name: 'notRounded', value: (v, r) => 2 * r.x * r.s },
        { name: 'overhangOnce', value: (v, r) => 2 * r.N * (r.s - v.e / 2 / Math.cos((v.a * Math.PI) / 180)) },
        { name: 'usedArea', value: (v, r) => 2 * v.L * r.s },
        { name: 'wholeWidthEachSide', value: (v, r) => (2 * r.N * (v.B + v.e)) / Math.cos((v.a * Math.PI) / 180) },
        { name: 'cosineTwice', value: (v, r) => r.T / Math.cos((v.a * Math.PI) / 180) },
        { name: 'addedRise', value: (v, r) => 2 * r.N * (v.B / 2 + v.e) * (1 + Math.tan((v.a * Math.PI) / 180)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `Level length of a sheet: ${v.B}/2 + ${v.e} = ${g(v.B / 2 + v.e)} m. On the slope: ${g(v.B / 2 + v.e)}/cos ${v.a}° = ${g(r.s)} m.`,
    `Sheets on a side: ${v.L}/${v.c} = ${g(r.x)}, so ${r.N}.`,
    `Both sides: 2(${r.N})(${g(r.s)}) = ${say(r.T)} m.`,
  ],

  refs: ['Quantity surveying: roofing'],

  // Hand-solved: 2(23)(9) = 414.
  reference_instance: { vars: { L: 18, B: 8, e: 0.5, c: 0.8, a: 60 }, answers: ['414'] },

  status: 'verified',
  bank_version: null,
};
