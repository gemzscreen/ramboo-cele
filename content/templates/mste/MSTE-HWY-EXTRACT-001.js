// MSTE-HWY-EXTRACT-001 — asphalt content of a paving mix by extraction.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { asphaltExtraction } from '../../../js/models/asphaltExtraction.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-EXTRACT-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-materials',
  archetype: 'Asphalt content of a paving mix by extraction',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 1000, max: 1500, step: 10, unit: 'g' },
    A: { min: 920, max: 1440, step: 2, unit: 'g' },
    c: { min: 4, max: 24, step: 1, unit: 'g' },
  },
  constraints: [
    { rule: 'the asphalt is 4 to 7.5% of the mix', test: (v) => { let r; try { r = asphaltExtraction(v); } catch { return false; } return r.P >= 4 && r.P <= 7.5; } },
  ],

  stem: 'A sample of {W:comma} g of dry asphalt mix is washed with solvent until the aggregate is clean. The dried aggregate weighs {A:comma} g. Another {c} g of fine dust from the aggregate is caught from the used solvent.',

  figure: null,
  model: asphaltExtraction,
  live: null,

  items: [
    {
      ask: 'Determine the asphalt content as a percent of the mass of the mix.',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutDust', value: (v, r) => (100 * (v.W - v.A)) / v.W },
        { name: 'usedMassOfAggregate', value: (v, r) => r.onAgg },
        { name: 'addedDust', value: (v, r) => (100 * (v.W - v.A + v.c)) / v.W },
        { name: 'leftOutDustOverAggregate', value: (v, r) => (100 * (v.W - v.A)) / v.A },
        { name: 'addedDustOverAggregate', value: (v, r) => (100 * (v.W - v.A + v.c)) / v.A },
        { name: 'gaveDust', value: (v, r) => (100 * v.c) / v.W },
        { name: 'subtractedDustTwice', value: (v, r) => (100 * (r.asphalt - v.c)) / v.W },
      ],
      valid: (x) => x > 0.5,
    },
  ],

  solution: (v, r) => [
    `Aggregate in the sample: ${v.A} + ${v.c} = ${v.A + v.c} g. The dust belongs to the aggregate.`,
    `Asphalt: ${v.W} − ${v.A + v.c} = ${r.asphalt} g.`,
    `Asphalt content: 100(${r.asphalt})/${v.W} = ${say(r.P)}%.`,
  ],

  refs: ['Highway materials: extraction test of asphalt mixtures'],

  // Hand-solved: 1200 − 1122 − 12 = 66 g; 66/1200 = 5.50%.
  reference_instance: { vars: { W: 1200, A: 1122, c: 12 }, answers: ['5.50'] },

  status: 'verified',
  bank_version: null,
};
