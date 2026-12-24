// MSTE-CALC-STORMVOLUME-001 — storm flow with a sharp peak: whole volume by an improper integral.
// Single item. Original scenario and wording (ROADMAP §3).
import { stormVolume } from '../../../js/models/stormVolume.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-STORMVOLUME-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration',
  archetype: 'Storm flow with a sharp peak: whole volume by an improper integral',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Qp: { min: 0.5, max: 6, step: 0.5, unit: 'm³/s' },
    tp: { min: 10, max: 45, step: 5, unit: 'min' },
  },
  constraints: [
  ],

  stem: 'After a short storm, the flow in a drain follows q = Q<sub>p</sub>(t/t<sub>p</sub>)e<sup>1 − t/t<sub>p</sub></sup>. It starts from zero at t = 0, reaches its peak Q<sub>p</sub> = {Qp} m³/s at t<sub>p</sub> = {tp} minutes, and then fades away slowly.',

  figure: null,
  model: stormVolume,
  live: null,

  items: [
    {
      ask: 'What volume of water passes in all?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'peakTimesTime', value: (v, r) => 60 * v.Qp * v.tp },
        { name: 'triangle', value: (v, r) => 30 * v.Qp * v.tp },
        { name: 'beforePeak', value: (v, r) => r.half },
        { name: 'afterPeak', value: (v, r) => r.V - r.half },
        { name: 'eSquared', value: (v, r) => 60 * v.Qp * v.tp * Math.E ** 2 },
        { name: 'doubled', value: (v, r) => 2 * r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Put x = t/t<sub>p</sub>. V = Q<sub>p</sub>t<sub>p</sub>e ∫₀^∞ xe^−x dx.`,
    `By parts, ∫₀^∞ xe^−x dx = [−(x + 1)e^−x]₀^∞ = 1, so V = eQ<sub>p</sub>t<sub>p</sub>.`,
    `V = 2.71828(${v.Qp})(${60 * v.tp}) = ${say(r.V)} m³. Only about 26% of it passes before the peak, so most of the water comes after it.`,
  ],

  refs: ['Calculus: improper integrals, integration by parts'],

  // Hand-solved: e(3)(20)(60) = 9785.8.
  reference_instance: { vars: { Qp: 3, tp: 20 }, answers: ['9790'] },

  status: 'verified',
  bank_version: null,
};
