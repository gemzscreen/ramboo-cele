// PSAD-CMT-OFFSET-001 — steel without a clear yield point: modulus, 0.2% offset strength, resilience.
// Situation. Original scenario and wording (ROADMAP §3).
import { offsetYield } from '../../../js/models/offsetYield.js';
import { figOffsetYield } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-OFFSET-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.steel-testing',
  archetype: 'Steel without a clear yield point: modulus, 0.2% offset strength, resilience',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    sp: { min: 380, max: 500, step: 10, unit: 'MPa' },
    ep: { min: 1.8, max: 2.6, step: 0.05, unit: '×10⁻³' },
    s2: { min: 540, max: 660, step: 10, unit: 'MPa' },
    e2: { min: 6, max: 10, step: 0.5, unit: '×10⁻³' },
  },
  constraints: [
    { rule: 'the modulus is 190 to 210 GPa', test: (v) => v.sp / v.ep >= 190 && v.sp / v.ep <= 210 },
    { rule: 'the curve is 60 to 180 MPa higher at the later reading', test: (v) => v.s2 - v.sp >= 60 && v.s2 - v.sp <= 180 },
    { rule: 'the offset line meets the curve between the readings', test: (v) => { let r; try { r = offsetYield(v); } catch { return false; } return r.ey > v.ep + 0.3 && r.ey < v.e2 - 0.5; } },
    { rule: 'the offset strength is at least 5% above the proportional limit', test: (v) => { let r; try { r = offsetYield(v); } catch { return false; } return r.sy >= 1.05 * v.sp; } },
  ],

  stem: 'A bar of high-strength steel is pulled in a testing machine. Its stress-strain curve has no clear yield point. The curve is a straight line from the origin to the proportional limit, at a stress of {sp} MPa and a strain of {ep} × 10⁻³. Between this point and a later reading of {s2} MPa at a strain of {e2} × 10⁻³, take the curve as a second straight line.',

  figure: figOffsetYield,
  model: offsetYield,
  live: null,

  items: [
    {
      ask: 'Determine the modulus of elasticity of the steel.',
      pick: 'E', unit: 'GPa', sig: 3,
      distractors: [
        { name: 'usedLaterReading', value: (v, r) => v.s2 / v.e2 },
        { name: 'usedSecondLine', value: (v, r) => r.k },
        { name: 'usedMeanOfReadings', value: (v, r) => (v.sp + v.s2) / (v.ep + v.e2) },
        { name: 'usedLaterStress', value: (v, r) => v.s2 / v.ep },
        { name: 'tookOffsetStrain', value: (v, r) => v.sp / 2 },
      ],
    },
    {
      ask: 'Determine the yield strength by the 0.2% offset method.',
      pick: 'sy', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveProportionalLimit', value: (v, r) => v.sp },
        { name: 'readCurveAtOffset', value: (v, r) => v.sp + 2 * r.k },
        { name: 'gaveLaterReading', value: (v, r) => v.s2 },
        { name: 'averagedReadings', value: (v, r) => (v.sp + v.s2) / 2 },
        { name: 'readAtTwoTenthsPercent', value: (v, r) => r.E * 2 },
        { name: 'usedHalfPercent', value: (v, r) => v.sp + r.k * (5 - v.ep) },
      ],
    },
    {
      ask: 'Determine the modulus of resilience up to the proportional limit.',
      pick: 'U', unit: 'kJ/m³', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.U },
        { name: 'usedOffsetStrength', value: (v, r) => (r.sy * r.ey) / 2 },
        { name: 'usedOffsetTriangle', value: (v, r) => (r.sy ** 2 / r.E) / 2 },
        { name: 'tookThird', value: (v, r) => (2 * r.U) / 3 },
        { name: 'usedLaterStress', value: (v, r) => (v.s2 * v.ep) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `E = ${v.sp}/(${v.ep} × 10⁻³) = ${g(1000 * r.E)} MPa = ${say(r.E)} GPa.`,
    `Slope of the second line: (${v.s2} − ${v.sp})/(${v.e2} − ${v.ep}) = ${g(r.k)} GPa.`,
    `The offset line starts at a strain of 0.002 and has the slope E: σ = ${g(r.E)}(ε − 2), with ε in units of 10⁻³.`,
    `It meets the curve where ${g(r.E)}(ε − 2) = ${v.sp} + ${g(r.k)}(ε − ${v.ep}), so ε = ${g(r.ey)} × 10⁻³ and σ = ${say(r.sy)} MPa.`,
    `Resilience is the area under the first line: ½(${v.sp})(${v.ep} × 10⁻³) = ${g(r.U / 1000)} MJ/m³ = ${say(r.U)} kJ/m³.`,
  ],

  refs: ['Tension test of steel: offset method for yield strength (ASTM A370, ASTM E8)'],

  // Hand-solved: 400/2 = 200; ε = 760/180 = 4.222: 200(2.222) = 444; ½(400)(2) = 400.
  reference_instance: { vars: { sp: 400, ep: 2, s2: 520, e2: 8 }, answers: ['200', '444', '400'] },

  status: 'verified',
  bank_version: null,
};
