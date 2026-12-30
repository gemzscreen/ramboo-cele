// PSAD-TOS-VIERENDEEL-001 — girder without diagonals, approximate analysis: moment in a chord, chord force, moment in a post.
// Situation. Original scenario and wording (ROADMAP §3).
import { vierendeel } from '../../../js/models/vierendeel.js';
import { figVierendeel } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-VIERENDEEL-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Girder without diagonals, approximate analysis: moment in a chord, chord force, moment in a post',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 20, max: 80, step: 5, unit: 'kN' },
    a: { min: 2, max: 3.5, step: 0.25, unit: 'm' },
    h: { min: 1.8, max: 3, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the panels are not far from square', test: (v) => v.a >= 0.8 * v.h && v.a <= 1.5 * v.h },
    { rule: 'height and panel differ', test: (v) => Math.abs(v.a - v.h) >= 0.12 * v.h },
  ],

  stem: 'A footbridge girder has stiff joints and no diagonals. It has four equal panels, each {a} m long, and its chords are {h} m apart. A load of {P} kN acts at each of the three inner joints of the lower chord, and the girder is simply supported at its ends. For an approximate analysis, take the moment as zero at the middle of every chord panel and of every post, and let both chords carry the same shear. Neglect the weight of the girder.',

  figure: figVierendeel,
  model: vierendeel,
  live: null,

  items: [
    {
      ask: 'Determine the moment at the end of a chord in the first panel.',
      pick: 'Mc', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'oneChord', value: (v, r) => 2 * r.Mc },
        { name: 'fullPanel', value: (v, r) => 4 * r.Mc },
        { name: 'usedLoad', value: (v, r) => (v.P * v.a) / 4 },
        { name: 'usedReaction', value: (v, r) => (2 * v.P * v.a) / 4 },
        { name: 'fixedBeam', value: (v, r) => (v.P * v.a) / 8 },
        { name: 'halfOnly', value: (v, r) => r.Mc / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mc) >= 0.03 * r.Mc,
    },
    {
      ask: 'Determine the axial force in the chords in the middle of the second panel.',
      pick: 'N2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutLoad', value: (v, r) => (2.25 * v.P * v.a) / v.h },
        { name: 'firstPanel', value: (v, r) => r.N1 },
        { name: 'midspan', value: (v, r) => (2 * v.P * v.a) / v.h },
        { name: 'firstJoint', value: (v, r) => (1.5 * v.P * v.a) / v.h },
        { name: 'halfEach', value: (v, r) => r.N2 / 2 },
        { name: 'inverted', value: (v, r) => (1.75 * v.P * v.h) / v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N2) >= 0.03 * r.N2,
    },
    {
      ask: 'Determine the moment at the ends of the first inner post.',
      pick: 'Mp', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'chordOnly', value: (v, r) => r.Mc },
        { name: 'secondChord', value: (v, r) => (v.P * v.a) / 8 },
        { name: 'difference', value: (v, r) => (v.P * v.a) / 4 },
        { name: 'fullHeight', value: (v, r) => 2 * r.Mp },
        { name: 'byHeight', value: (v, r) => (v.P * v.h) / 2 },
        { name: 'threeQuarters', value: (v, r) => 1.5 * r.Mp },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mp) >= 0.03 * r.Mp,
    },
  ],

  solution: (v, r) => [
    `Each support carries 3(${v.P})/2 = ${g(r.V)} kN, which is also the shear in the first panel. One chord takes half of it. Its moment is zero at the middle of the panel, so at its end M = ${g(r.V / 2)}(${g(v.a / 2)}) = ${say(r.Mc)} kN·m.`,
    `Cut the girder through the middle of the second panel, ${g(1.5 * v.a)} m from the support. Moments: ${g(r.V)}(${g(1.5 * v.a)}) − ${v.P}(${g(v.a / 2)}) = ${g(r.N2 * v.h)} kN·m. The two chords form a couple: N = ${g(r.N2 * v.h)}/${v.h} = ${say(r.N2)} kN, compression at the top and tension at the bottom.`,
    `In the same way the chord force in the first panel is ${g(r.N1)} kN. The post must pass on the difference: ${g(r.N2)} − ${g(r.N1)} = ${g(r.Q)} kN of shear. At its end M = ${g(r.Q)}(${g(v.h / 2)}) = ${say(r.Mp)} kN·m. Check at the joint: the chords on both sides bring ${g(r.Mc)} + ${g((v.P * v.a) / 8)}, the same value. Without diagonals the posts bend hard.`,
  ],

  refs: ['Theory of structures: approximate analysis of rigid frames'],

  // Hand-solved: 45; 105; 60.
  reference_instance: { vars: { P: 40, a: 3, h: 2 }, answers: ['45.0', '105', '60.0'] },

  status: 'verified',
  bank_version: null,
};
