// MSTE-SAFE-AIR-001 — fan for a manhole: time until the gas is thin enough to enter.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { clearTheAir } from '../../../js/models/clearTheAir.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-AIR-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Fan for a manhole: time until the gas is thin enough to enter',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 15, max: 90, step: 1, unit: 'm³' },
    Q: { min: 6, max: 25, step: 1, unit: 'm³/min' },
    C0: { min: 60, max: 300, step: 10, unit: 'ppm' },
    C: { min: 5, max: 25, step: 5, unit: 'ppm' },
    K: { min: 2, max: 4, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the wait is 8 to 90 minutes', test: (v) => { let r; try { r = clearTheAir(v); } catch { return false; } return r.t >= 8 && r.t <= 90; } },
    { rule: 'the gas is at least 5 times too strong', test: (v) => v.C0 >= 5 * v.C },
  ],

  stem: 'A closed sewer chamber of {V} m³ has {C0} ppm of carbon monoxide in its air. Nobody may enter until the level is down to {C} ppm. A fan blows in {Q} m³ of clean air each minute, and as much air leaves. No more gas comes in. With perfect mixing the level would fall as C = C₀e<sup>−Qt/V</sup>. Because the air in corners mixes badly, the time from this formula is multiplied by {K}.',

  figure: null,
  model: clearTheAir,
  live: null,

  items: [
    {
      ask: 'How long must the fan run before the chamber may be tested for entry?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'leftOutMixingFactor', value: (v, r) => r.t / v.K },
        { name: 'usedPlainRatio', value: (v, r) => (v.K * v.V * v.C0) / (v.C * v.Q) },
        { name: 'usedCommonLogarithm', value: (v, r) => r.t / Math.LN10 },
        { name: 'changedAirOnce', value: (v, r) => (v.K * v.V) / v.Q },
        { name: 'usedShareRemoved', value: (v, r) => (v.K * v.V * (1 - v.C / v.C0)) / v.Q },
        { name: 'dividedByMixingFactor', value: (v, r) => r.t / (v.K * v.K) },
        { name: 'usedLogarithmOfDifference', value: (v, r) => (v.K * v.V * Math.log(v.C0 - v.C)) / v.Q },
      ],
      valid: (x) => x < 2000,
    },
  ],

  solution: (v, r) => [
    `Perfect mixing: ${v.C} = ${v.C0}e<sup>−Qt/V</sup>, so t = (V/Q) ln(C₀/C) = (${v.V}/${v.Q}) ln(${v.C0}/${v.C}) = ${g(r.t / v.K)} min.`,
    `With the mixing factor: ${v.K}(${g(r.t / v.K)}) = ${say(r.t)} min.`,
    `The air must still be tested for oxygen, flammable gas and poisonous gas before anyone enters, and the fan keeps running during the work.`,
  ],

  refs: ['Construction safety: ventilation of confined spaces'],

  // Hand-solved: 2(60/10) ln(200/25) = 12(2.0794) = 25.0.
  reference_instance: { vars: { V: 60, Q: 10, C0: 200, C: 25, K: 2 }, answers: ['25.0'] },

  status: 'verified',
  bank_version: null,
};
