// PSAD-PSC-WEBSHEAR-001 — prestressed beam near a support: stress at the centroid, lift of the inclined tendon, web-shear strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { webShear } from '../../../js/models/webShear.js';
import { figWebShear } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-WEBSHEAR-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Prestressed beam near a support: stress at the centroid, lift of the inclined tendon, web-shear strength',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 1000, max: 3000, step: 50, unit: 'kN' },
    A: { min: 200000, max: 400000, step: 10000, unit: 'mm²' },
    L: { min: 12, max: 30, step: 1, unit: 'm' },
    x: { min: 0.5, max: 1.5, step: 0.1, unit: 'm' },
    a: { min: 250, max: 700, step: 10, unit: 'mm' },
    bw: { min: 150, max: 250, step: 10, unit: 'mm' },
    dp: { min: 700, max: 1100, step: 50, unit: 'mm' },
    fc: { min: 35, max: 50, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the stress at the centroid is 4 to 9 MPa', test: (v) => { let r; try { r = webShear(v); } catch { return false; } return r.fpc >= 4 && r.fpc <= 9; } },
    { rule: 'the shape fits a beam', test: (v) => v.dp >= 38 * v.L && v.dp <= 65 * v.L && v.a <= 0.625 * v.dp - 60 && v.a >= 0.35 * v.dp && v.bw * v.dp <= 0.72 * v.A && v.x >= v.dp / 2000 },
  ],

  stem: 'A simply supported prestressed I-beam has a span of {L} m and an area of {A} mm². The effective prestress is {P} kN. The tendon is a parabola with a sag of {a} mm in the middle of the span, and it starts at the centroid at both ends. Consider the section {x} m from the center of a support. The web is {bw} mm wide, the depth to use for shear is {dp} mm, and f′<sub>c</sub> = {fc} MPa, normal-weight concrete. Near the support the web may crack along a diagonal before the bottom cracks: V<sub>cw</sub> = (0.29√f′<sub>c</sub> + 0.3f<sub>pc</sub>)b<sub>w</sub>d<sub>p</sub> + V<sub>p</sub>. Use φ = 0.75.',

  figure: figWebShear,
  model: webShear,
  live: null,

  items: [
    {
      ask: 'Determine f<sub>pc</sub>, the compressive stress at the centroid.',
      pick: 'fpc', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'webOnly', value: (v, r) => (1000 * v.P) / (v.bw * v.dp) },
        { name: 'partOfIt', value: (v, r) => 0.3 * r.fpc },
        { name: 'withPhi', value: (v, r) => 0.75 * r.fpc },
        { name: 'addedWeb', value: (v, r) => (1000 * v.P) / (v.bw * v.dp + v.A) },
        { name: 'concreteLimit', value: (v, r) => 0.45 * v.fc },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.fpc) >= 0.03 * r.fpc,
    },
    {
      ask: 'Determine V<sub>p</sub>, the vertical part of the prestress at this section.',
      pick: 'Vp', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atSupport', value: (v, r) => (4 * v.P * v.a) / (1000 * v.L) },
        { name: 'chord', value: (v, r) => (2 * v.P * v.a) / (1000 * v.L) },
        { name: 'leftOutTwo', value: (v, r) => ((4 * v.P * v.a) / (1000 * v.L)) * (1 - v.x / v.L) },
        { name: 'sagOverSpan', value: (v, r) => (v.P * v.a) / (1000 * v.L) },
        { name: 'twiceSlope', value: (v, r) => ((8 * v.P * v.a) / (1000 * v.L)) * (1 - (2 * v.x) / v.L) },
        { name: 'straightToSection', value: (v, r) => ((4 * v.P * v.a) / (1000 * v.L)) * (1 - (4 * v.x) / v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vp) >= 0.03 * r.Vp,
    },
    {
      ask: 'Determine the design web-shear strength φV<sub>cw</sub>.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.Vw + r.Vp },
        { name: 'noTendon', value: (v, r) => 0.75 * r.Vw },
        { name: 'subtracted', value: (v, r) => 0.75 * (r.Vw - r.Vp) },
        { name: 'noPrestress', value: (v, r) => 0.75 * ((0.29 * Math.sqrt(v.fc) * v.bw * v.dp) / 1000 + r.Vp) },
        { name: 'notReduced', value: (v, r) => 0.75 * r.Vw + r.Vp },
        { name: 'ordinaryBeam', value: (v, r) => (0.75 * 0.17 * Math.sqrt(v.fc) * v.bw * v.dp) / 1000 },
        { name: 'wholeStress', value: (v, r) => 0.75 * (((0.29 * Math.sqrt(v.fc) + r.fpc) * v.bw * v.dp) / 1000 + r.Vp) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `At the centroid the bending stresses are zero, so f<sub>pc</sub> = P/A = ${1000 * v.P}/${v.A} = ${say(r.fpc)} MPa.`,
    `With a sag a, the slope of the parabola is (4a/L)(1 − 2x/L) = [4(${v.a / 1000})/${v.L}][1 − 2(${v.x})/${v.L}] = ${g(r.s)}. V<sub>p</sub> = P sin α = ${say(r.Vp)} kN. The tendon rises toward the support, so it carries part of the shear itself.`,
    `(0.29√${v.fc} + 0.3(${g(r.fpc)}))(${v.bw})(${v.dp})/1000 = ${g(r.Vw)} kN. φV<sub>cw</sub> = 0.75(${g(r.Vw)} + ${g(r.Vp)}) = ${say(r.V)} kN. The compression from the tendon delays the diagonal cracks.`,
  ],

  refs: ['NSCP 2015, Section 422.5.8: shear strength of prestressed members'],

  // Hand-solved: 1800/300 000 = 6; slope (2/20)(0.9) = 0.09: 1800 sin = 161.349; (0.29 sqrt40 + 1.8)(162) = 588.73; 0.75(750.08).
  reference_instance: { vars: { P: 1800, A: 300000, L: 20, x: 1, a: 500, bw: 180, dp: 900, fc: 40 }, answers: ['6.00', '161', '563'] },

  status: 'verified',
  bank_version: null,
};
