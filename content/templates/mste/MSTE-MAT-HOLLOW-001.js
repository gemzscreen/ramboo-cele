// MSTE-MAT-HOLLOW-001 — strength of a hollow block on its net area.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { blockNetStrength } from '../../../js/models/blockNetStrength.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-HOLLOW-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.masonry-timber',
  archetype: 'Strength of a hollow block on its net area',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P: { min: 80, max: 700, step: 10, unit: 'kN' },
    L: { min: 390, max: 400, step: 10, unit: 'mm' },
    t: { min: 100, max: 200, step: 50, unit: 'mm' },
    s: { min: 45, max: 70, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the net strength is 4 to 16 MPa', test: (v) => { let r; try { r = blockNetStrength(v); } catch { return false; } return r.fn >= 4 && r.fn <= 16; } },
  ],

  stem: 'A concrete hollow block {L} mm long and {t} mm thick is crushed in a testing machine with its cells upright. Its solid part takes up {s}% of the gross area. The block fails at {P} kN.',

  figure: null,
  model: blockNetStrength,
  live: null,

  items: [
    {
      ask: 'Determine its compressive strength on the net area.',
      pick: 'fn', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedGrossArea', value: (v, r) => r.fg },
        { name: 'usedHollowPart', value: (v, r) => (1000 * v.P) / ((r.gross * (100 - v.s)) / 100) },
        { name: 'multipliedByPart', value: (v, r) => (r.fg * v.s) / 100 },
        { name: 'addedHollowPart', value: (v, r) => r.fg * (2 - v.s / 100) },
        { name: 'tookHalfOfArea', value: (v, r) => 2 * r.fg },
      ],
    },
  ],

  solution: (v, r) => [
    `Gross area: ${v.L}(${v.t}) = ${r.gross} mm².`,
    `Net area: ${v.s / 100}(${r.gross}) = ${g(r.net)} mm².`,
    `Strength: ${1000 * v.P}/${g(r.net)} = ${say(r.fn)} MPa. On the gross area it is only ${g(r.fg)} MPa, so a test report must say which area it uses.`,
  ],

  refs: ['Construction materials: compression test of concrete masonry units'],

  // Hand-solved: 0.55(400)(150) = 33,000 mm²; 240,000/33,000 = 7.27.
  reference_instance: { vars: { P: 240, L: 400, t: 150, s: 55 }, answers: ['7.27'] },

  status: 'verified',
  bank_version: null,
};
