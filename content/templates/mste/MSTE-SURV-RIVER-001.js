// MSTE-SURV-RIVER-001 — width of a river from a base line and two angles.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { riverWidth } from '../../../js/models/riverWidth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-RIVER-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Width of a river from a base line and two angles',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b: { min: 60, max: 250, step: 5, unit: 'm' },
    A: { min: 45, max: 80, step: 1, unit: '°' },
    B: { min: 45, max: 80, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the angles differ and meet at 35° or more', test: (v) => Math.abs(v.A - v.B) >= 4 && v.A + v.B <= 145 },
  ],

  stem: 'To find the width of a river, a surveyor lays out a base line AB {b} m long on one bank, parallel to the river. A tree C stands at the edge of the water on the other bank. The angle at A between AB and AC is {A}°, and the angle at B between BA and BC is {B}°.',

  figure: null,
  model: riverWidth,
  live: null,

  items: [
    {
      ask: 'How far is the tree from the base line?',
      pick: 'w', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveSideAC', value: (v, r) => r.AC },
        { name: 'gaveSideBC', value: (v, r) => r.BC },
        { name: 'usedWholeBaseWithAngleA', value: (v, r) => v.b * Math.tan((v.A * Math.PI) / 180) },
        { name: 'tookHalfOfBase', value: (v, r) => (v.b / 2) * Math.tan((v.A * Math.PI) / 180) },
        { name: 'usedCosine', value: (v, r) => r.AC * Math.cos((v.A * Math.PI) / 180) },
        { name: 'multipliedByTwoSines', value: (v, r) => v.b * Math.sin((v.A * Math.PI) / 180) * Math.sin((v.B * Math.PI) / 180) },
        { name: 'usedAngleC', value: (v, r) => r.AC * Math.sin((r.C * Math.PI) / 180) },
      ],
    },
  ],

  solution: (v, r) => [
    `Angle at C: 180° − ${v.A}° − ${v.B}° = ${r.C}°.`,
    `Law of sines: AC = ${v.b} sin ${v.B}°/sin ${r.C}° = ${g(r.AC)} m.`,
    `Distance at right angles to AB: ${g(r.AC)} sin ${v.A}° = ${say(r.w)} m.`,
  ],

  refs: ['Surveying: triangulation, distance to a point that cannot be reached'],

  // Hand-solved: 100 sin 50°/sin 60° = 88.455; × sin 70° = 83.1.
  reference_instance: { vars: { b: 100, A: 70, B: 50 }, answers: ['83.1'] },

  status: 'verified',
  bank_version: null,
};
