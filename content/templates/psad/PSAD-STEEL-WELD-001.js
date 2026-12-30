// PSAD-STEEL-WELD-001 — fillet-welded lap connection of a flat bar.
// Situation. Original scenario and wording (ROADMAP §3).
import { filletLap } from '../../../js/models/filletLap.js';
import { figWeldedLap } from '../../../js/figures/beamsSimple.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => filletLap({ ...v, Fexx: 482, Fy: 248 });

export default {
  id: 'PSAD-STEEL-WELD-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Longitudinal fillet welds on a flat bar: strength per millimetre, weld length, yielding of the bar',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 80, max: 150, step: 10, unit: 'mm' },
    t: { min: 10, max: 20, step: 2, unit: 'mm' },
    w: { min: 5, max: 10, step: 1, unit: 'mm' },
    Pu: { min: 150, max: 550, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'weld leg not under the code minimum: 5 mm for bars to 13 mm, 6 mm to 19 mm, 8 mm above', test: (v) => v.w >= (v.t <= 13 ? 5 : v.t <= 19 ? 6 : 8) },
    { rule: 'weld leg at least 2 mm less than the bar thickness', test: (v) => v.w <= v.t - 2 },
    { rule: 'the bar can carry the load', test: (v) => { const r = model(v); return v.Pu <= 0.97 * r.bar && v.Pu >= 0.6 * r.bar; } },
    { rule: 'each weld is at least as long as the bar is wide, and not over 300 mm', test: (v) => { const r = model(v); return r.each >= v.b && r.each <= 300; } },
  ],

  stem: 'A flat bar {b} mm wide and {t} mm thick is lapped onto a thick gusset plate and joined to it by two equal fillet welds along its edges, parallel to the load. The welds have {w} mm legs and are made with E70 electrodes (F<sub>EXX</sub> = 482 MPa). '
    + 'The bar has F<sub>y</sub> = 248 MPa and carries a factored tension of {Pu} kN. Use LRFD with φ = 0.75 for the welds, a nominal weld stress of 0.60F<sub>EXX</sub> on the effective throat, and φ = 0.90 for yielding of the bar.',

  figure: figWeldedLap,
  model,
  live: null,

  items: [
    {
      ask: 'Determine the design strength of one millimetre of weld.',
      pick: 'perMm', unit: 'kN/mm', sig: 3,
      distractors: [
        { name: 'usedLegInsteadOfThroat', value: (v, r) => r.perMm / 0.707 },
        { name: 'forgotPhi', value: (v, r) => r.perMm / 0.75 },
        { name: 'forgotShearFactor', value: (v, r) => r.perMm / 0.6 },
        { name: 'usedHalfLegAsThroat', value: (v, r) => (r.perMm * 0.5) / 0.707 },
        { name: 'usedBarYieldStress', value: (v, r) => (r.perMm * 248) / 482 },
      ],
    },
    {
      ask: 'Determine the theoretical length needed for each of the two welds.',
      pick: 'each', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveTotalLength', value: (v, r) => r.total },
        { name: 'countedTheEndWeld', value: (v, r) => (r.total - v.b) / 2 },
        { name: 'usedLegInsteadOfThroat', value: (v, r) => r.each * 0.707 },
        { name: 'forgotPhi', value: (v, r) => r.each * 0.75 },
        { name: 'sizedForTheBarStrength', value: (v, r) => (r.each * r.bar) / v.Pu },
      ],
    },
    {
      ask: 'Determine the design tensile strength of the bar in yielding.',
      pick: 'bar', unit: 'kN', sig: 3,
      distractors: [
        { name: 'forgotPhi', value: (v, r) => r.bar / 0.9 },
        { name: 'usedRupturePhi', value: (v, r) => (r.bar * 0.75) / 0.9 },
        { name: 'usedAllowableStress', value: (v, r) => (r.bar * 0.6) / 0.9 },
        { name: 'usedUltimateStress', value: (v, r) => (r.bar * 400) / 248 },
        { name: 'usedShearYielding', value: (v, r) => 0.6 * r.bar },
      ],
    },
  ],

  solution: (v, r) => [
    `The weld fails through its throat, the shortest way across the triangle: 0.707(${v.w}) = ${g(r.throat)} mm.`,
    `Design strength per millimetre: 0.75(0.60)(482)(${g(r.throat)})/1000 = ${f(r.perMm)} kN/mm.`,
    `Total weld length: ${v.Pu}/${g(r.perMm)} = ${g(r.total)} mm, so each of the two welds needs ${say(r.each)} mm; on the drawing it is rounded up. This is not less than the ${v.b} mm distance between them, as the code requires for longitudinal welds alone.`,
    `Yielding of the bar: φF<sub>y</sub>A<sub>g</sub> = 0.90(248)(${v.b})(${v.t})/1000 = ${f(r.bar)} kN, more than the ${v.Pu} kN applied.`,
  ],

  refs: ['NSCP 2015 Section 510.2.4: fillet welds, nominal stress 0.60FEXX', 'NSCP 2015 Section 504.2: tensile yielding, φ = 0.90'],

  // Hand-solved: throat 5.656; 0.45(482)(5.656)/1000 = 1.22679 kN/mm; 300/1.22679 = 244.54 mm, 122.27 each; bar 0.9(248)(1440)/1000 = 321.41.
  reference_instance: { vars: { b: 120, t: 12, w: 8, Pu: 300 }, answers: ['1.23', '122', '321'] },

  status: 'verified',
  bank_version: null,
};
