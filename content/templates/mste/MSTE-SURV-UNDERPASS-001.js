// MSTE-SURV-UNDERPASS-001 — sag curve under a bridge: longest curve that keeps the clearance.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sagUnderBridge } from '../../../js/models/sagUnderBridge.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-UNDERPASS-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.vertical-curves',
  archetype: 'Sag curve under a bridge: longest curve that keeps the clearance',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g1: { min: 2, max: 5, step: 0.5, unit: '%' },
    g2: { min: 1.5, max: 4.5, step: 0.5, unit: '%' },
    zi: { min: 20, max: 30, step: 0.1, unit: 'm' },
    zb: { min: 26, max: 38, step: 0.1, unit: 'm' },
    c: { min: 4.8, max: 5.2, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the curve is 80 to 300 m long', test: (v) => { let r; try { r = sagUnderBridge(v); } catch { return false; } return r.L >= 80 && r.L <= 300; } },
    { rule: 'the grades differ', test: (v) => v.g1 !== v.g2 },
  ],

  stem: 'A road goes down at {g1}% and then up at {g2}%. The two grades meet at an elevation of {zi} m, right under a narrow bridge whose underside is at an elevation of {zb} m. An equal-tangent parabolic sag curve will join the grades. The road must stay at least {c} m below the bridge.',

  figure: null,
  model: sagUnderBridge,
  live: null,

  items: [
    {
      ask: 'Determine the greatest length that the curve may have.',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedDifferenceOfGrades', value: (v, r) => (800 * r.e) / Math.abs(v.g1 - v.g2) },
        { name: 'gaveHalfOfCurve', value: (v, r) => r.L / 2 },
        { name: 'leftOutHalf', value: (v, r) => (400 * r.e) / r.A },
        { name: 'usedOneGrade', value: (v, r) => (800 * r.e) / v.g1 },
        { name: 'usedTwoHundred', value: (v, r) => (200 * r.e) / r.A },
        { name: 'leftOutClearance', value: (v, r) => (800 * (v.zb - v.zi)) / r.A },
        { name: 'usedOtherGrade', value: (v, r) => (800 * r.e) / v.g2 },
      ],
      valid: (x) => x < 600,
    },
  ],

  solution: (v, r) => [
    `The curve may rise to ${v.zb} − ${v.c} = ${g(v.zb - v.c)} m under the bridge. That is ${g(r.e)} m above the point of intersection.`,
    `The curve passes above that point by e = AL/800, where A = ${v.g1} + ${v.g2} = ${g(r.A)} is the change of grade in percent.`,
    `L = 800(${g(r.e)})/${g(r.A)} = ${say(r.L)} m. A longer curve would lie higher and take away clearance.`,
  ],

  refs: ['Route surveying: parabolic vertical curves'],

  // Hand-solved: e = 26 − 4.8 − 20 = 1.2; 800(1.2)/5 = 192.
  reference_instance: { vars: { g1: 3, g2: 2, zi: 20, zb: 26, c: 4.8 }, answers: ['192'] },

  status: 'verified',
  bank_version: null,
};
