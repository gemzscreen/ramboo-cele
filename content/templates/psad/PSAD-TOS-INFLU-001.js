// PSAD-TOS-INFLU-001 — influence lines at a section: ordinate, largest shear and moment from movable loads.
// Situation. Original scenario and wording (ROADMAP §3).
import { influenceAtSection } from '../../../js/models/influenceAtSection.js';
import { figInfluenceBeam } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-INFLU-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Influence lines at a section: ordinate, largest shear and moment from movable loads',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 9, max: 18, step: 1, unit: 'm' },
    a: { min: 2, max: 7, step: 0.5, unit: 'm' },
    w: { min: 6, max: 16, step: 1, unit: 'kN/m' },
    P: { min: 40, max: 110, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'C is between a quarter and 0.45 of the span from A', test: (v) => v.a >= 0.25 * v.L && v.a <= 0.45 * v.L },
  ],

  stem: 'A simply supported beam AB has a span of {L} m. Section C is {a} m from A. The live load has two parts: a uniform load of {w} kN/m that can cover any length of the beam, in one piece or in several, and one concentrated load of {P} kN that can stand at any point. Both parts act at the same time. Neglect the weight of the beam. Shear is positive when the part to the left of the section tends to move up.',

  figure: figInfluenceBeam,
  model: influenceAtSection,
  live: null,

  items: [
    {
      ask: 'Determine the largest ordinate of the influence line for the moment at C.',
      pick: 'peak', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedMidspan', value: (v, r) => v.L / 4 },
        { name: 'gaveDistance', value: (v, r) => v.a },
        { name: 'gaveHalf', value: (v, r) => r.peak / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.peak },
      ],
    },
    {
      ask: 'Determine the largest positive shear at C.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'loadedWholeSpan', value: (v, r) => v.w * (v.L / 2 - v.a) + v.P * r.right },
        { name: 'leftOutPointLoad', value: (v, r) => v.w * r.areaV },
        { name: 'leftOutUniformLoad', value: (v, r) => v.P * r.right },
        { name: 'usedShearAtSupport', value: (v, r) => (v.w * v.L) / 2 + v.P },
        { name: 'usedLeftPart', value: (v, r) => (v.w * v.a ** 2) / (2 * v.L) + (v.P * v.a) / v.L },
      ],
    },
    {
      ask: 'Determine the largest moment at C.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutPointLoad', value: (v, r) => v.w * r.areaM },
        { name: 'usedMidspan', value: (v, r) => (v.w * v.L ** 2) / 8 + (v.P * v.L) / 4 },
        { name: 'loadedRightPartOnly', value: (v, r) => (v.w * r.peak * (v.L - v.a)) / 2 + v.P * r.peak },
        { name: 'forgotTriangleHalf', value: (v, r) => v.w * r.peak * v.L + v.P * r.peak },
        { name: 'leftOutUniformLoad', value: (v, r) => v.P * r.peak },
      ],
    },
  ],

  solution: (v, r) => [
    `The influence line for the moment at C is a triangle with its top at C: ab/L = ${v.a}(${g(v.L - v.a)})/${v.L} = ${say(r.peak)} m.`,
    `The influence line for the shear at C jumps from −${g(v.a / v.L)} to +${g(r.right)} at C. The positive part is the triangle to the right of C, with an area of ${g(r.right)}(${g(v.L - v.a)})/2 = ${g(r.areaV)} m.`,
    `Put the uniform load only on that part and the concentrated load just to the right of C: V = ${v.w}(${g(r.areaV)}) + ${v.P}(${g(r.right)}) = ${say(r.V)} kN.`,
    `For the moment every ordinate is positive, so the whole span is loaded and the concentrated load stands at C. The area is ${g(r.peak)}(${v.L})/2 = ${g(r.areaM)} m².`,
    `M = ${v.w}(${g(r.areaM)}) + ${v.P}(${g(r.peak)}) = ${say(r.M)} kN·m.`,
  ],

  refs: ['Influence lines of a simple beam: load the parts of one sign, and put the concentrated load at the largest ordinate'],

  // Hand-solved: 4(8)/12 = 2.667; 10(2.6667) + 60(0.66667) = 66.67; 10(16) + 60(2.6667) = 320.
  reference_instance: { vars: { L: 12, a: 4, w: 10, P: 60 }, answers: ['2.67', '66.7', '320'] },

  status: 'verified',
  bank_version: null,
};
