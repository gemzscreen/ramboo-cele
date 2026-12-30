// PSAD-STEEL-TIEBEAM-001 — steel tie that also carries a floor load: tension strength, moment, interaction.
// Situation. Original scenario and wording (ROADMAP §3).
import { tieBeam } from '../../../js/models/tieBeam.js';
import { figTieBeam } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-TIEBEAM-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.beam-columns',
  archetype: 'Steel tie that also carries a floor load: tension strength, moment, interaction',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 5000, max: 12000, step: 100, unit: 'mm²' },
    Z: { min: 600, max: 1800, step: 10, unit: '× 10³ mm³' },
    L: { min: 5, max: 9, step: 0.5, unit: 'm' },
    P: { min: 150, max: 1500, step: 10, unit: 'kN' },
    w: { min: 8, max: 40, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'a section of common depth', test: (v) => v.Z >= 0.11 * v.A && v.Z <= 0.16 * v.A },
    { rule: 'a useful member', test: (v) => { let r; try { r = tieBeam(v); } catch { return false; } return r.R >= 0.6 && r.R <= 1.15 && r.m >= 0.2 && r.k >= 0.08 && Math.abs(r.k - 0.2) >= 0.02 && Math.abs(r.R - 1) >= 0.02; } },
  ],

  stem: 'The tie of a large steel frame is a wide-flange section with A = {A} mm² and Z<sub>x</sub> = {Z} × 10³ mm³, and F<sub>y</sub> = 248 MPa. It spans {L} m between pins. The factored tension is {P} kN. The tie also carries a floor. The factored load is {w} kN/m, with the weight of the tie included, and it bends the tie about its strong axis. The section is compact, the floor braces its top flange, and its connections are stronger than the section.',

  figure: figTieBeam,
  model: tieBeam,
  live: null,

  items: [
    {
      ask: 'Determine the design tension strength of the section for yielding.',
      pick: 'Pc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.Pc / 0.9 },
        { name: 'ruptureFactor', value: (v, r) => (r.Pc * 0.75) / 0.9 },
        { name: 'allowable', value: (v, r) => r.Pc / 0.9 / 1.67 },
        { name: 'ultimateStress', value: (v, r) => (r.Pc * 400) / 248 },
        { name: 'compressionTwice', value: (v, r) => r.Pc * 0.9 },
        { name: 'halfSection', value: (v, r) => r.Pc / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pc) >= 0.03 * r.Pc,
    },
    {
      ask: 'Determine the largest factored moment, without any help from the tension.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'fixedEnds', value: (v, r) => (v.w * v.L ** 2) / 12 },
        { name: 'continuous', value: (v, r) => (v.w * v.L ** 2) / 10 },
        { name: 'cantilever', value: (v, r) => (v.w * v.L ** 2) / 2 },
        { name: 'middleOfFixed', value: (v, r) => (v.w * v.L ** 2) / 24 },
        { name: 'pointLoad', value: (v, r) => (v.w * v.L ** 2) / 4 },
        { name: 'lengthOnce', value: (v, r) => (v.w * v.L) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the value of the interaction equation of the code for tension and bending. It must not be more than 1.0.',
      pick: 'R', unit: '', sig: 3,
      distractors: [
        { name: 'otherEquation', value: (v, r) => r.k >= 0.2 ? r.k / 2 + r.m : r.k + (8 / 9) * r.m },
        { name: 'simpleSum', value: (v, r) => r.k + r.m },
        { name: 'bendingOnly', value: (v, r) => r.m },
        { name: 'tensionOnly', value: (v, r) => r.k },
        { name: 'eightNinthsOnTension', value: (v, r) => (8 / 9) * r.k + r.m },
        { name: 'noPhi', value: (v, r) => 0.9 * r.R },
        { name: 'root', value: (v, r) => Math.hypot(r.k, r.m) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
  ],

  solution: (v, r) => [
    `φP<sub>n</sub> = 0.90F<sub>y</sub>A = 0.90(248)(${v.A})/1000 = ${say(r.Pc)} kN.`,
    `The tie rests on pins, so M<sub>u</sub> = wL²/8 = ${v.w}(${v.L})²/8 = ${say(r.M)} kN·m in the middle of the span.`,
    `φM<sub>n</sub> = 0.90(248)(${v.Z})/1000 = ${g(r.Mc)} kN·m. P<sub>u</sub>/φP<sub>n</sub> = ${v.P}/${g(r.Pc)} = ${g(r.k)}, which is ${r.k >= 0.2 ? 'at least' : 'less than'} 0.2. So the equation is ${r.k >= 0.2 ? 'P<sub>u</sub>/φP<sub>n</sub> + (8/9)M<sub>u</sub>/φM<sub>n</sub>' : 'P<sub>u</sub>/(2φP<sub>n</sub>) + M<sub>u</sub>/φM<sub>n</sub>'} = ${r.k >= 0.2 ? `${g(r.k)} + (8/9)(${g(r.m)})` : `${g(r.k)}/2 + ${g(r.m)}`} = ${say(r.R)}. ${r.R <= 1 ? 'The section is strong enough.' : 'The section is not strong enough.'} Tension pulls the member straight, so its moment does not grow as in a column.`,
  ],

  refs: ['NSCP 2015 Chapter 5: combined forces, tension and flexure'],

  // Hand-solved: 8000 mm^2, 1100: 1785.6 and 245.52; 24(49)/8 = 147; 700/1785.6 = 0.392025 + (8/9)0.598729 = 0.924229.
  reference_instance: { vars: { A: 8000, Z: 1100, L: 7, P: 700, w: 24 }, answers: ['1790', '147', '0.924'] },

  status: 'verified',
  bank_version: null,
};
