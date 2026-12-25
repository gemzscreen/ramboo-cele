// MSTE-SURV-TOWERTOP-001 — tower whose foot cannot be reached: height from two angles.
// Single item. Original scenario and wording (ROADMAP §3).
import { towerTop } from '../../../js/models/towerTop.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-TOWERTOP-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Tower whose foot cannot be reached: height from two angles',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 15, max: 60, step: 1, unit: 'm' },
    a: { min: 15, max: 35, step: 1, unit: '°' },
    b: { min: 25, max: 60, step: 1, unit: '°' },
    c: { min: 1.3, max: 1.7, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'two different views', test: (v) => v.b >= v.a + 8 },
    { rule: 'a common tower', test: (v) => { let r; try { r = towerTop(v); } catch { return false; } return r.h >= 12 && r.h <= 90; } },
  ],

  stem: 'The foot of a radio tower stands behind a fence on level ground. From a first point, the angle up to the top is {a}°. The instrument is then moved {d} m straight toward the tower, and the angle is {b}°. The instrument is {c} m above the ground both times.',

  figure: null,
  model: towerTop,
  live: null,

  items: [
    {
      ask: 'How high is the tower above the ground?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'firstAngleOnly', value: (v, r) => v.d * Math.tan((v.a * Math.PI) / 180) + v.c },
        { name: 'secondAngleOnly', value: (v, r) => v.d * Math.tan((v.b * Math.PI) / 180) + v.c },
        { name: 'instrumentLeftOut', value: (v, r) => r.h - v.c },
        { name: 'slopeDistance', value: (v, r) => (v.d * Math.sin((v.a * Math.PI) / 180)) / Math.sin(((v.b - v.a) * Math.PI) / 180) + v.c },
        { name: 'tangentsSubtracted', value: (v, r) => v.d / (Math.tan((v.b * Math.PI) / 180) - Math.tan((v.a * Math.PI) / 180)) + v.c },
        { name: 'differenceOfAngles', value: (v, r) => v.d / Math.tan(((v.b - v.a) * Math.PI) / 180) + v.c },
        { name: 'half', value: (v, r) => r.h / 2 },
        { name: 'double', value: (v, r) => 2 * r.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `Let H be the height of the top above the instrument. The two horizontal distances are H cot ${v.a}° and H cot ${v.b}°, and their difference is ${v.d} m.`,
    `H = ${v.d}/(cot ${v.a}° − cot ${v.b}°) = ${v.d}/(${g(1 / Math.tan((v.a * Math.PI) / 180))} − ${g(1 / Math.tan((v.b * Math.PI) / 180))}) = ${g(r.h - v.c)} m.`,
    `Add the height of the instrument: ${g(r.h - v.c)} + ${v.c} = ${say(r.h)} m.`,
  ],

  refs: ['Surveying: height of an object with an inaccessible base'],

  // Hand-solved: 40/(2.144507 - 1.191754) + 1.5 = 43.4836.
  reference_instance: { vars: { d: 40, a: 25, b: 40, c: 1.5 }, answers: ['43.5'] },

  status: 'verified',
  bank_version: null,
};
