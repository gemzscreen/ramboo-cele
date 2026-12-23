// MSTE-EDA-RATING-001 — power curve through two gaugings of a stream.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ratingCurve } from '../../../js/models/ratingCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-RATING-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.regression',
  archetype: 'Power curve through two gaugings of a stream',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h1: { min: 0.5, max: 1, step: 0.1, unit: 'm' },
    Q1: { min: 1.5, max: 6, step: 0.5, unit: 'm³/s' },
    h2: { min: 1.3, max: 2, step: 0.1, unit: 'm' },
    Q2: { min: 8, max: 30, step: 1, unit: 'm³/s' },
    h3: { min: 2.2, max: 3, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the exponent is 1.4 to 2.8', test: (v) => { let r; try { r = ratingCurve(v); } catch { return false; } return r.b >= 1.4 && r.b <= 2.8; } },
  ],

  stem: 'The flow in a stream was measured twice: {Q1} m³/s at a gauge depth of {h1} m, and {Q2} m³/s at {h2} m. On paper with logarithmic scales both ways, flow against depth is a straight line.',

  figure: null,
  model: ratingCurve,
  live: null,

  items: [
    {
      ask: 'What flow does this line give for a depth of {h3} m?',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => v.Q1 + ((v.Q2 - v.Q1) * (v.h3 - v.h1)) / (v.h2 - v.h1) },
        { name: 'usedProportion', value: (v, r) => (v.Q2 * v.h3) / v.h2 },
        { name: 'usedLogOfFlowOnly', value: (v, r) => v.Q1 * (v.Q2 / v.Q1) ** ((v.h3 - v.h1) / (v.h2 - v.h1)) },
        { name: 'usedSquare', value: (v, r) => (v.Q2 * v.h3 ** 2) / v.h2 ** 2 },
        { name: 'usedExponentUpsideDown', value: (v, r) => v.Q2 * (v.h3 / v.h2) ** (1 / r.b) },
        { name: 'usedWeirExponent', value: (v, r) => v.Q2 * (v.h3 / v.h2) ** 1.5 },
        { name: 'usedFirstFlowAsBase', value: (v, r) => v.Q1 * (v.h3 / v.h2) ** r.b },
      ],
      valid: (x, v) => x > v.Q2,
    },
  ],

  solution: (v, r) => [
    `A straight line on such paper means Q = ah<sup>b</sup>.`,
    `b = log(${v.Q2}/${v.Q1})/log(${v.h2}/${v.h1}) = ${g(r.b)}.`,
    `From the second reading: Q = ${v.Q2}(${v.h3}/${v.h2})<sup>${g(r.b)}</sup> = ${say(r.Q)} m³/s.`,
    `The depth is above both readings, so this is an estimate beyond the data.`,
  ],

  refs: ['Statistics and hydrology: power curve on logarithmic paper, rating curve'],

  // Hand-solved: b = ln 5/ln 2 = 2.3219; 15(2.4/1.6)^2.3219 = 15(2.5638) = 38.5.
  reference_instance: { vars: { h1: 0.8, Q1: 3, h2: 1.6, Q2: 15, h3: 2.4 }, answers: ['38.5'] },

  status: 'verified',
  bank_version: null,
};
