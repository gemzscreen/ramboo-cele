// PSAD-PSC-LIFTPILE-001 — prestressed pile lifted by slings: largest moment, least compression, longest pile for one sling.
// Situation. Original scenario and wording (ROADMAP §3).
import { liftedPile } from '../../../js/models/liftedPile.js';
import { figLiftedPile } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-LIFTPILE-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Prestressed pile lifted by slings: largest moment, least compression, longest pile for one sling',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 300, max: 500, step: 25, unit: 'mm' },
    L: { min: 14, max: 26, step: 1, unit: 'm' },
    Pe: { min: 500, max: 2200, step: 50, unit: 'kN' },
  },
  constraints: [
    { rule: 'a common prestress for piles', test: (v) => (1000 * v.Pe) / (v.b * v.b) >= 4.5 && (1000 * v.Pe) / (v.b * v.b) <= 9 },
    { rule: 'no tension with two slings', test: (v) => { let r; try { r = liftedPile(v); } catch { return false; } return r.f >= 0.25 * r.fp && r.f <= 0.75 * r.fp; } },
  ],

  stem: 'A solid square pile of prestressed concrete is {L} m long with sides of {b} mm. After all losses the strands press it with {Pe} kN at its centroid. A crane lifts it level with two slings, each 0.207L from an end. Concrete weighs 24 kN/m³, and the weight is raised by 50% for the jerks of the crane.',

  figure: figLiftedPile,
  model: liftedPile,
  live: null,

  items: [
    {
      ask: 'Determine the largest bending moment in the pile while it hangs in the two slings.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noImpact', value: (v, r) => r.M / 1.5 },
        { name: 'atTheEnds', value: (v, r) => (r.w * v.L ** 2) / 8 },
        { name: 'oneSling', value: (v, r) => (r.w * (0.293 * v.L) ** 2) / 2 },
        { name: 'fixedEnds', value: (v, r) => (r.w * v.L ** 2) / 24 },
        { name: 'partBetween', value: (v, r) => (r.w * (0.586 * v.L) ** 2) / 8 },
        { name: 'doubleImpact', value: (v, r) => (2 * r.M) / 1.5 },
        { name: 'fixedBetween', value: (v, r) => (r.w * (0.586 * v.L) ** 2) / 24 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the least compressive stress in the pile at that moment.',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'prestressOnly', value: (v, r) => r.fp },
        { name: 'largest', value: (v, r) => r.fp + r.sb },
        { name: 'bendingOnly', value: (v, r) => r.sb },
        { name: 'noImpact', value: (v, r) => r.fp - r.sb / 1.5 },
        { name: 'halfBending', value: (v, r) => r.fp - r.sb / 2 },
        { name: 'smallModulus', value: (v, r) => r.fp - 0.75 * r.sb },
        { name: 'doubleImpact', value: (v, r) => r.fp - (2 * r.sb) / 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Another crane pulls up one end only: a single sling is 0.293L from the top of the pile, and the other end still rests on the ground. The weight is again raised by 50%. Take the pile as still level, just as it leaves the ground. What is the longest pile of this section that can be lifted in this way without any tension in the concrete?',
      pick: 'L1', unit: 'm', sig: 3,
      distractors: [
        { name: 'twoSlings', value: (v, r) => Math.sqrt((2 * r.M0) / r.w) / 0.207 },
        { name: 'noImpact', value: (v, r) => Math.sqrt((2 * r.M0) / r.w0) / 0.293 },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt(r.M0 / r.w) / 0.293 },
        { name: 'simpleBeam', value: (v, r) => Math.sqrt((8 * r.M0) / r.w) },
        { name: 'atTheEnd', value: (v, r) => Math.sqrt((2 * r.M0) / r.w) },
        { name: 'halfLength', value: (v, r) => Math.sqrt((2 * r.M0) / r.w) / 0.5 },
        { name: 'quarter', value: (v, r) => Math.sqrt((2 * r.M0) / r.w) / 0.25 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L1) >= 0.03 * r.L1,
    },
  ],

  solution: (v, r) => [
    `The pile weighs 24(${v.b / 1000})² = ${g(r.w0)} kN/m, and 1.5 times this is w = ${g(r.w)} kN/m. At a sling: w(0.207L)²/2 = ${g(r.Me)} kN·m. In the middle: wL²/8 − (wL/2)(0.207L) = ${g(r.Mm)} kN·m. The slings are placed so that the two are almost equal. The largest is ${say(r.M)} kN·m.`,
    `The prestress gives ${1000 * v.Pe}/${v.b}² = ${g(r.fp)} MPa everywhere. S = b³/6 = ${g(r.S)} mm³, so bending gives ${g(1e6 * r.M)}/${g(r.S)} = ${g(r.sb)} MPa. The least compression is ${g(r.fp)} − ${g(r.sb)} = ${say(r.f)} MPa. No side of the pile is in tension.`,
    `Without tension the pile can take M = ${g(r.fp)}(${g(r.S)}) N·mm = ${g(r.M0)} kN·m. The part beyond the sling gives w(0.293L)²/2 at the sling, and the part toward the ground has nearly the same largest moment. L = √[2(${g(r.M0)})/${g(r.w)}]/0.293 = ${say(r.L1)} m. One sling causes twice the moment of two slings.`,
  ],

  refs: ['Prestressed concrete: handling of precast piles'],

  // Hand-solved: 350 mm: 2.94, 4.41 kN/m; 18 m: 4.41(324)(0.0215) = 30.7201; 800 kN: 6.53061; S = 7 145 833: 4.29902; 2.23159; 46.6667: sqrt(21.1640)/0.293.
  reference_instance: { vars: { b: 350, L: 18, Pe: 800 }, answers: ['30.7', '2.23', '15.7'] },

  status: 'verified',
  bank_version: null,
};
