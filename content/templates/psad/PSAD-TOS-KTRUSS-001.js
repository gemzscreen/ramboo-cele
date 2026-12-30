// PSAD-TOS-KTRUSS-001 — k-truss with six panels: shear in a panel, force in its diagonals, force in its lower chord.
// Situation. Original scenario and wording (ROADMAP §3).
import { kTruss } from '../../../js/models/kTruss.js';
import { figKTruss } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-KTRUSS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'K-truss with six panels: shear in a panel, force in its diagonals, force in its lower chord',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 4, max: 8, step: 0.5, unit: 'm' },
    H: { min: 6, max: 12, step: 0.5, unit: 'm' },
    P: { min: 60, max: 250, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'usual proportions', test: (v) => v.H >= 1.1 * v.p && v.H <= 1.9 * v.p },
  ],

  stem: 'A bridge truss has six equal panels of {p} m and a height of {H} m. In the left half of the truss, two diagonals run in each inner panel from the middle of its left post to the top and to the bottom of its right post, as in a letter K. A load of {P} kN acts at each of the five inner lower joints. Panel 2 is the second panel from the left support. Neglect the weight of the truss.',

  figure: figKTruss,
  model: kTruss,
  live: null,

  items: [
    {
      ask: 'Determine the shear in panel 2.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'reaction', value: (v, r) => r.R },
        { name: 'nextPanel', value: (v, r) => 0.5 * v.P },
        { name: 'oneLoadMore', value: (v, r) => v.P },
        { name: 'allLoads', value: (v, r) => 5 * v.P },
        { name: 'halfOfAll', value: (v, r) => 3 * v.P },
        { name: 'twoLoads', value: (v, r) => 2 * v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the force in each of the two diagonals of panel 2.',
      pick: 'D', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneDiagonal', value: (v, r) => 2 * r.D },
        { name: 'uprightPart', value: (v, r) => r.V / 2 },
        { name: 'byHorizontal', value: (v, r) => (r.V * r.l) / (2 * v.p) },
        { name: 'fullHeight', value: (v, r) => (r.V * Math.hypot(v.p, v.H)) / (2 * v.H) },
        { name: 'reaction', value: (v, r) => (r.R * r.l) / v.H },
        { name: 'horizontalPart', value: (v, r) => (r.V * v.p) / v.H },
        { name: 'shear', value: (v, r) => r.V },
        { name: 'halfAgain', value: (v, r) => r.D / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
    {
      ask: 'Determine the force in the lower chord of panel 2.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'nextJoint', value: (v, r) => (4 * v.P * v.p) / v.H },
        { name: 'shear', value: (v, r) => (r.V * v.p) / v.H },
        { name: 'halfHeight', value: (v, r) => (2 * r.R * v.p) / v.H },
        { name: 'turned', value: (v, r) => (r.R * v.H) / v.p },
        { name: 'meanOfJoints', value: (v, r) => (3.25 * v.P * v.p) / v.H },
        { name: 'allLoads', value: (v, r) => (3 * v.P * v.p) / v.H },
        { name: 'halfReaction', value: (v, r) => (1.25 * v.P * v.p) / v.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
  ],

  solution: (v, r) => [
    `Each support carries 5(${v.P})/2 = ${g(r.R)} kN. Shear in panel 2: ${g(r.R)} − ${v.P} = ${say(r.V)} kN.`,
    `At the middle of the left post the two diagonals meet, and nothing else there can take a horizontal force. So their horizontal parts are equal and opposite, one is pushed and one is pulled, and each takes half of the shear. Length ${'√'}(${v.p}² + ${v.H / 2}²) = ${g(r.l)} m. D = (${g(r.V)}/2)(${g(r.l)})/(${v.H / 2}) = ${say(r.D)} kN, compression in the upper one and tension in the lower one.`,
    `Cut panel 2 and take moments about the top of its left post. Both diagonals start at the middle of this post. Their horizontal parts cancel and their upright parts act along the post, so they give no moment. Chord force: ${g(r.R)}(${v.p})/${v.H} = ${say(r.B)} kN, tension.`,
  ],

  refs: ['Theory of structures: K-truss by sections and joints'],

  // Hand-solved: 6 m, 9 m, 100 kN: 150; 125; 166.67.
  reference_instance: { vars: { p: 6, H: 9, P: 100 }, answers: ['150', '125', '167'] },

  status: 'verified',
  bank_version: null,
};
