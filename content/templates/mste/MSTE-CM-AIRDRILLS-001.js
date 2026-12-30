// MSTE-CM-AIRDRILLS-001 — compressor for several rock drills with leaks in the hoses: output needed.
// Single item. Original scenario and wording (ROADMAP §3).
import { airDrills } from '../../../js/models/airDrills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-AIRDRILLS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Compressor for several rock drills with leaks in the hoses: output needed',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    n: { min: 4, max: 16, step: 1, unit: '' },
    q: { min: 2, max: 5, step: 0.2, unit: 'm³/min' },
    s: { min: 60, max: 90, step: 5, unit: '%' },
    l: { min: 8, max: 20, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'In a rock cut {n} drills hang on one compressor. Each needs {q} m³ of free air a minute while it drills. On the average {s}% of the drills work at the same time. Leaks in the pipes and hoses lose {l}% of the air that the compressor delivers.',

  figure: null,
  model: airDrills,
  live: null,

  items: [
    {
      ask: 'What output must the compressor have?',
      pick: 'C', unit: 'm³/min', sig: 3,
      distractors: [
        { name: 'noLeaks', value: (v, r) => r.A },
        { name: 'leaksAdded', value: (v, r) => r.A * (1 + v.l / 100) },
        { name: 'allDrills', value: (v, r) => (100 * v.n * v.q) / (100 - v.l) },
        { name: 'allNoLeaks', value: (v, r) => v.n * v.q },
        { name: 'leaksTaken', value: (v, r) => r.A * (1 - v.l / 100) },
        { name: 'restOfDrills', value: (v, r) => (v.n * v.q * (100 - v.s)) / (100 - v.l) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.012 * r.C,
    },
  ],

  solution: (v, r) => [
    `Air at the drills: ${v.n}(${v.q})(${v.s / 100}) = ${g(r.A)} m³/min.`,
    `Only ${100 - v.l}% of the output arrives: C = ${g(r.A)}/${(100 - v.l) / 100} = ${say(r.C)} m³/min.`,
    `Adding ${v.l}% to the air for the drills gives slightly too little, because the leaks are a share of the output and not of the need.`,
  ],

  refs: ['Construction methods: compressed air'],

  // Hand-solved: 8 drills, 3 m3/min, 75%, 10%: 20.
  reference_instance: { vars: { n: 8, q: 3, s: 75, l: 10 }, answers: ['20.0'] },

  status: 'verified',
  bank_version: null,
};
