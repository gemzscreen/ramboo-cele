// PSAD-TOS-HINGED-001 — three-hinged frame with a beam load and a side force: reactions and knee moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { hingedFrame } from '../../../js/models/hingedFrame.js';
import { figHingedFrame } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-HINGED-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Three-hinged frame with a beam load and a side force: reactions and knee moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 8, max: 18, step: 1, unit: 'm' },
    h: { min: 3, max: 6, step: 0.5, unit: 'm' },
    w: { min: 6, max: 24, step: 1, unit: 'kN/m' },
    P: { min: 10, max: 50, step: 2, unit: 'kN' },
  },
  constraints: [
    { rule: 'the side force matters, but both knees bend the same way', test: (v) => { let r; try { r = hingedFrame(v); } catch { return false; } return r.Ha >= 0.15 * r.Hb && v.P >= 0.15 * r.Hb && r.Va >= 0.5 * r.Vb; } },
  ],

  stem: 'A rectangular steel frame has a hinge at the foot of each column, A and B, and a third hinge C in the middle of the beam. The feet are {L} m apart, and the beam is {h} m above them. The beam carries {w} kN/m over its whole length. A horizontal force of {P} kN pushes at the top of the left column, toward the right. A is the left foot. Leave out the weight of the frame.',

  figure: figHingedFrame,
  model: hingedFrame,
  live: null,

  items: [
    {
      ask: 'Determine the vertical reaction at B.',
      pick: 'Vb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSideForce', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'gaveOtherFoot', value: (v, r) => r.Va },
        { name: 'usedHalfOfSpan', value: (v, r) => (v.w * v.L) / 2 + (2 * v.P * v.h) / v.L },
        { name: 'usedWholeLoad', value: (v, r) => v.w * v.L },
        { name: 'addedSideForce', value: (v, r) => (v.w * v.L) / 2 + v.P },
        { name: 'sharedMoment', value: (v, r) => (v.w * v.L) / 2 + (v.P * v.h) / (2 * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vb) >= 0.05 * r.Vb,
    },
    {
      ask: 'Determine the horizontal reaction at B.',
      pick: 'Hb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSideForce', value: (v, r) => (v.w * v.L * v.L) / (8 * v.h) },
        { name: 'gaveOtherFoot', value: (v, r) => r.Ha },
        { name: 'sharedSideForce', value: (v, r) => v.P / 2 },
        { name: 'leftOutBeamLoad', value: (v, r) => (r.Vb * v.L) / 2 / v.h },
        { name: 'addedWholeSideForce', value: (v, r) => (v.w * v.L * v.L) / (8 * v.h) + v.P },
        { name: 'tookMomentAboutWholeSpan', value: (v, r) => (v.w * v.L * v.L) / (12 * v.h) + v.P / 2 },
      ],
      valid: (x) => x > 1,
    },
    {
      ask: 'Determine the bending moment at the right knee, where the beam meets the column.',
      pick: 'Mb', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveLeftKnee', value: (v, r) => r.Ma },
        { name: 'gaveSimpleBeamMoment', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'gaveFixedEndMoment', value: (v, r) => (v.w * v.L * v.L) / 12 },
        { name: 'tookHalfOfHeight', value: (v, r) => r.Mb / 2 },
        { name: 'usedSideForceOnly', value: (v, r) => (v.P * v.h) / 2 },
        { name: 'addedBothKnees', value: (v, r) => r.Ma + r.Mb },
        { name: 'addedWholeSideForce', value: (v, r) => (v.w * v.L * v.L) / 8 + v.P * v.h },
      ],
    },
  ],

  solution: (v, r) => [
    `Moments about A: V<sub>B</sub>(${v.L}) = ${v.w}(${v.L})²/2 + ${v.P}(${v.h}), so V<sub>B</sub> = ${say(r.Vb)} kN.`,
    `Take the part from C to B. The moment at the hinge C is zero: H<sub>B</sub>(${v.h}) = ${g(r.Vb)}(${v.L / 2}) − ${v.w}(${v.L / 2})²/2 = ${g(r.Mb)} kN·m, so H<sub>B</sub> = ${say(r.Hb)} kN, toward the left.`,
    `Right knee: M = H<sub>B</sub>h = ${g(r.Hb)}(${v.h}) = ${say(r.Mb)} kN·m, with tension on the outside.`,
    `At A the horizontal reaction is only ${g(r.Hb)} − ${v.P} = ${g(r.Ha)} kN, toward the right, and the left knee has ${g(r.Ma)} kN·m, with tension on the outside.`,
  ],

  refs: ['Theory of structures: three-hinged frames'],

  // Hand-solved: 60 + 10 = 70; (420 − 180)/5 = 48; 48(5) = 240.
  reference_instance: { vars: { L: 12, h: 5, w: 10, P: 24 }, answers: ['70.0', '48.0', '240'] },

  status: 'verified',
  bank_version: null,
};
