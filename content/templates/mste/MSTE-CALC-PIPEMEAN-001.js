// MSTE-CALC-PIPEMEAN-001 — round pipe with a given speed profile: flow by integration.
// Single item. Original scenario and wording (ROADMAP §3).
import { powerProfile } from '../../../js/models/powerProfile.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-PIPEMEAN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Round pipe with a given speed profile: flow by integration',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    um: { min: 1.5, max: 5, step: 0.5, unit: 'm/s' },
    n: { min: 5, max: 9, step: 1, unit: '' },
    D: { min: 150, max: 500, step: 50, unit: 'mm' },
  },
  constraints: [
  ],

  stem: 'Water fills a round pipe with an inside diameter of {D} mm. In the middle the speed is {um} m/s. At a distance y from the wall it is u = {um}(y/R)<sup>1/{n}</sup> m/s, where R is the radius of the pipe.',

  figure: null,
  model: powerProfile,
  live: null,

  items: [
    {
      ask: 'How much water flows through the pipe?',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'middleSpeed', value: (v, r) => (v.um * Math.PI * v.D * v.D) / 4000 },
        { name: 'flatStrip', value: (v, r) => ((v.n * v.um) / (v.n + 1)) * Math.PI * v.D * v.D / 4000 },
        { name: 'laminar', value: (v, r) => (v.um * Math.PI * v.D * v.D) / 8000 },
        { name: 'fromCenter', value: (v, r) => (v.n * v.um * 2 * Math.PI * v.D * v.D) / (2 * v.n + 1) / 4000 },
        { name: 'halfOnly', value: (v, r) => r.Q / 2 },
        { name: 'twoThirds', value: (v, r) => (v.um * Math.PI * v.D * v.D) / 6000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.02 * r.Q,
    },
  ],

  solution: (v, r) => [
    `Take thin rings with the radius R − y and the area 2π(R − y) dy.`,
    `With u = u<sub>m</sub>(y/R)<sup>1/n</sup> and n = ${v.n}, Q = ∫₀ᴿ u 2π(R − y) dy = 2πu<sub>m</sub>R²[n/(n + 1) − n/(2n + 1)], so the mean speed is 2n²/[(n + 1)(2n + 1)] = ${g(r.V / v.um)} of the speed in the middle.`,
    `V = ${g(r.V / v.um)}(${v.um}) = ${g(r.V)} m/s. Q = ${g(r.V)}(π/4)(${v.D / 1000})²(1000) = ${say(r.Q)} L/s. The slow water lies near the wall, where the rings are largest.`,
  ],

  refs: ['Calculus: integration over thin rings'],

  // Hand-solved: 5(98/120)(pi/4)(0.2^2) = 0.12828 m3/s.
  reference_instance: { vars: { um: 5, n: 7, D: 200 }, answers: ['128'] },

  status: 'verified',
  bank_version: null,
};
