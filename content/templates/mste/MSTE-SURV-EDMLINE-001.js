// MSTE-SURV-EDMLINE-001 — total station: corrections of a long distance for the prism and the air.
// Single item. Original scenario and wording (ROADMAP §3).
import { edmLine } from '../../../js/models/edmLine.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-EDMLINE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Total station: corrections of a long distance for the prism and the air',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    S: { min: 400, max: 1800, step: 0.1, unit: 'm' },
    k: { min: 10, max: 40, step: 5, unit: 'mm' },
    p: { min: 10, max: 45, step: 1, unit: 'mm/km' },
  },
  constraints: [
  ],

  stem: 'A total station shows a slope distance of {S:cm} m to a prism, without any corrections. The prism used needs a constant of +{k} mm. The air is hot and thin, so the correction for the air is +{p} mm for each kilometer.',

  figure: null,
  model: edmLine,
  live: null,

  items: [
    {
      ask: 'By how much must the slope distance be increased in all?',
      pick: 'c', unit: 'mm', sig: 3,
      distractors: [
        { name: 'prismOnly', value: (v, r) => v.k },
        { name: 'airOnly', value: (v, r) => r.air },
        { name: 'airNotScaled', value: (v, r) => v.k + v.p },
        { name: 'subtractedPrism', value: (v, r) => Math.abs(r.air - v.k) },
        { name: 'bothPerKilometer', value: (v, r) => ((v.k + v.p) * v.S) / 1000 },
        { name: 'dividedByKilometers', value: (v, r) => v.k + (1000 * v.p) / v.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
  ],

  solution: (v, r) => [
    `The air adds ${v.p}(${v.S.toFixed(2)}/1000) = ${g(r.air)} mm.`,
    `The prism adds ${v.k} mm, whatever the distance is.`,
    `In all: ${v.k} + ${g(r.air)} = ${say(r.c)} mm. The corrected slope distance is ${r.Sc.toFixed(3)} m.`,
  ],

  refs: ['Surveying: electronic distance measurement'],

  // Hand-solved: 30 + 20(1.25) = 55.
  reference_instance: { vars: { S: 1250, k: 30, p: 20 }, answers: ['55.0'] },

  status: 'verified',
  bank_version: null,
};
