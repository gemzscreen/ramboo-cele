// PSAD-SOM-SPRINGPOST-001 — stiff post held at its top by a spring: load that topples it, further lean, spring force.
// Situation. Original scenario and wording (ROADMAP §3).
import { springPost } from '../../../js/models/springPost.js';
import { figSpringPost } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-SPRINGPOST-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.column-buckling',
  archetype: 'Stiff post held at its top by a spring: load that topples it, further lean, spring force',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 3, max: 6, step: 0.5, unit: 'm' },
    k: { min: 50, max: 200, step: 10, unit: 'kN/m' },
    P: { min: 50, max: 500, step: 10, unit: 'kN' },
    d0: { min: 10, max: 40, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the load is a quarter to seven tenths of the limit', test: (v) => v.P >= 0.25 * v.k * v.h && v.P <= 0.7 * v.k * v.h },
  ],

  stem: 'A stiff post {h} m high stands on a hinge. A level spring with a stiffness of {k} kN/m holds its top. The post itself does not bend, and its weight is left out. A load of {P} kN stands on top and stays vertical.',

  figure: figSpringPost,
  model: springPost,
  live: null,

  items: [
    {
      ask: 'If the post is perfectly upright, what load on top would make it topple?',
      pick: 'Pc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'halfHeight', value: (v, r) => r.Pc / 2 },
        { name: 'stiffnessOnly', value: (v, r) => v.k },
        { name: 'perHeight', value: (v, r) => v.k / v.h },
        { name: 'doubled', value: (v, r) => 2 * r.Pc },
        { name: 'heightSquared', value: (v, r) => v.k * v.h * v.h },
        { name: 'added', value: (v, r) => r.Pc + v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pc) >= 0.03 * r.Pc,
    },
    {
      ask: 'In fact the top was {d0} mm out of line before the load came, with the spring free of force. How much farther does the top move under the {P} kN?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'wholeLean', value: (v, r) => v.d0 + r.d },
        { name: 'noFeedback', value: (v, r) => (v.P * v.d0) / r.Pc },
        { name: 'gaveStart', value: (v, r) => v.d0 },
        { name: 'signTurned', value: (v, r) => (v.P * v.d0) / (r.Pc + v.P) },
        { name: 'restOverLoad', value: (v, r) => ((r.Pc - v.P) * v.d0) / v.P },
        { name: 'halfOnly', value: (v, r) => r.d / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'Determine the force in the spring then.',
      pick: 'Fs', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholeLean', value: (v, r) => (v.k * (v.d0 + r.d)) / 1000 },
        { name: 'startLean', value: (v, r) => (v.k * v.d0) / 1000 },
        { name: 'noFeedback', value: (v, r) => (v.k * v.P * v.d0) / r.Pc / 1000 },
        { name: 'atMidheight', value: (v, r) => 2 * r.Fs },
        { name: 'twoPercent', value: (v, r) => 0.02 * v.P },
        { name: 'halfOnly', value: (v, r) => r.Fs / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fs) >= 0.03 * r.Fs,
    },
  ],

  solution: (v, r) => [
    `Move the top by a small δ. The load turns the post with Pδ and the spring turns it back with (kδ)h. The post topples when P = kh = ${v.k}(${v.h}) = ${say(r.Pc)} kN.`,
    `Moments about the hinge: ${v.P}(${v.d0} + δ) = ${v.k}(${v.h})δ. So δ = ${v.P}(${v.d0})/(${g(r.Pc)} − ${v.P}) = ${say(r.d)} mm.`,
    `${v.k}(${g(r.d)}/1000) = ${say(r.Fs)} kN, which is ${((100 * r.Fs) / v.P).toPrecision(2)}% of the load. Even a light brace can hold a heavy column, but it must be stiff enough.`,
  ],

  refs: ['Strength of materials: stability of columns, bracing'],

  // Hand-solved: 400; 20; 2.
  reference_instance: { vars: { h: 4, k: 100, P: 160, d0: 30 }, answers: ['400', '20.0', '2.00'] },

  status: 'verified',
  bank_version: null,
};
