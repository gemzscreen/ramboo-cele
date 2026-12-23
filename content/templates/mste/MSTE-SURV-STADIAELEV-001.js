// MSTE-SURV-STADIAELEV-001 — stadia: difference in elevation of two points with an upward sight.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { stadiaHeight } from '../../../js/models/stadiaHeight.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-STADIAELEV-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.stadia',
  archetype: 'Stadia: difference in elevation of two points with an upward sight',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    i: { min: 1.3, max: 1.7, step: 0.05, unit: 'm' },
    s: { min: 0.6, max: 1.8, step: 0.05, unit: 'm' },
    a: { min: 4, max: 14, step: 0.5, unit: '°' },
    R: { min: 1.2, max: 3, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the middle hair is at least 0.4 m from the height of the instrument', test: (v) => Math.abs(v.R - v.i) >= 0.4 },
    { rule: 'the rod is long enough and the lower hair is on it', test: (v) => v.R + v.s / 2 <= 4 && v.R - v.s / 2 >= 0.2 },
    { rule: 'the difference in elevation is 4 to 30 m', test: (v) => { let r; try { r = stadiaHeight(v); } catch { return false; } return r.d >= 4 && r.d <= 30; } },
  ],

  stem: 'A transit is set over station P with its telescope axis {i} m above the station. A rod held plumb on point Q is sighted upward at a vertical angle of {a}°. The middle hair reads {R} m and the rod intercept between the stadia hairs is {s} m. The stadia constants are K = 100 and C = 0.',

  figure: null,
  model: stadiaHeight,
  live: null,

  items: [
    {
      ask: 'How much higher is Q than P?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveVerticalLeg', value: (v, r) => r.V },
        { name: 'leftOutInstrument', value: (v, r) => r.V - v.R },
        { name: 'swappedCorrections', value: (v, r) => r.V - v.i + v.R },
        { name: 'addedReading', value: (v, r) => r.V + v.i + v.R },
        { name: 'usedSlopeDistance', value: (v, r) => 100 * v.s * Math.sin((v.a * Math.PI) / 180) + v.i - v.R },
        { name: 'doubledLeg', value: (v, r) => 2 * r.V + v.i - v.R },
      ],
    },
  ],

  solution: (v, r) => [
    `Vertical leg from the instrument to the middle hair: V = ½Ks sin 2a = 50(${v.s}) sin ${2 * v.a}° = ${g(r.V)} m.`,
    `Go up from P by the height of the instrument and by V, then down the rod to Q: ${v.i} + ${g(r.V)} − ${v.R} = ${say(r.d)} m.`,
  ],

  refs: ['Surveying: stadia with an inclined sight'],

  // Hand-solved: 60 sin 16° = 16.538; + 1.5 − 2.1 = 15.94.
  reference_instance: { vars: { i: 1.5, s: 1.2, a: 8, R: 2.1 }, answers: ['15.9'] },

  status: 'verified',
  bank_version: null,
};
