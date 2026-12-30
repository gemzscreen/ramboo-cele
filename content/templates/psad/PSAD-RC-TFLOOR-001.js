// PSAD-RC-TFLOOR-001 — interior floor beam as a T-beam: effective flange width, stress block, design moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { floorTee } from '../../../js/models/floorTee.js';
import { figFloorTee } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-TFLOOR-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.t-beams',
  archetype: 'Interior floor beam as a T-beam: effective flange width, stress block, design moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    hf: { min: 100, max: 125, step: 25, unit: 'mm' },
    bw: { min: 250, max: 350, step: 50, unit: 'mm' },
    sw: { min: 1.4, max: 3, step: 0.2, unit: 'm' },
    ln: { min: 5, max: 8, step: 0.5, unit: 'm' },
    d: { min: 400, max: 600, step: 50, unit: 'mm' },
    n: { min: 3, max: 6, step: 1, unit: 'bars' },
    db: { min: 20, max: 28, step: 1, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the bars fit in the web in one layer', test: (v) => v.bw >= 2 * 50 + v.n * v.db + (v.n - 1) * Math.max(25, v.db) },
    { rule: 'a common bar size', test: (v) => [20, 25, 28].includes(v.db) },
    { rule: 'the steel is above the code minimum', test: (v) => { let r; try { r = floorTee(v); } catch { return false; } return r.As >= (1.4 * v.bw * v.d) / 420; } },
    { rule: 'the three limits for the overhang differ by at least 5%', test: (v) => { const x = [8 * v.hf, 500 * v.sw, 125 * v.ln].sort((p, q) => p - q); return x[1] >= 1.05 * x[0] && x[2] >= 1.05 * x[1]; } },
  ],

  stem: 'A concrete floor has a {hf} mm slab cast in one piece with parallel beams. The webs are {bw} mm wide and {sw} m apart in the clear, and the clear span of the beams is {ln} m. An interior beam has {n} bars of {db} mm diameter at an effective depth of {d} mm. f′<sub>c</sub> = {fc} MPa and f<sub>y</sub> = 420 MPa. At midspan the slab is in compression. Use NSCP 2015 with φ = 0.90.',

  figure: figFloorTee,
  model: floorTee,
  live: null,

  items: [
    {
      ask: 'Determine the effective width of the flange.',
      pick: 'bf', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedSlabRuleOnly', value: (v, r) => v.bw + 16 * v.hf },
        { name: 'usedSpacing', value: (v, r) => v.bw + 1000 * v.sw },
        { name: 'usedSpanRuleOnly', value: (v, r) => v.bw + 250 * v.ln },
        { name: 'countedOneSide', value: (v, r) => v.bw + r.over },
        { name: 'leftOutWeb', value: (v, r) => 2 * r.over },
        { name: 'usedQuarterSpan', value: (v, r) => 250 * v.ln },
      ],
    },
    {
      ask: 'Determine the depth of the rectangular stress block at midspan.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedWebWidth', value: (v, r) => (r.As * 420) / (0.85 * v.fc * v.bw) },
        { name: 'gaveNeutralAxis', value: (v, r) => r.a / 0.85 },
        { name: 'leftOutFactor', value: (v, r) => r.a * 0.85 },
        { name: 'usedTwoOverhangs', value: (v, r) => (r.a * r.bf) / (2 * r.over) },
        { name: 'usedOneOverhang', value: (v, r) => (r.a * r.bf) / (v.bw + r.over) },
      ],
    },
    {
      ask: 'Determine the design moment strength of the beam at midspan.',
      pick: 'Md', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Md / 0.9 },
        { name: 'usedWebWidth', value: (v, r) => (0.378 * r.As * (v.d - (r.As * 210) / (0.85 * v.fc * v.bw))) / 1000 },
        { name: 'leftOutArm', value: (v, r) => (0.378 * r.As * v.d) / 1000 },
        { name: 'usedWholeBlock', value: (v, r) => (0.378 * r.As * (v.d - r.a)) / 1000 },
        { name: 'usedShearPhi', value: (v, r) => (r.Md * 0.75) / 0.9 },
      ],
    },
  ],

  solution: (v, r) => [
    `Overhang on each side: the least of 8h<sub>f</sub> = ${8 * v.hf} mm, half of the clear distance = ${500 * v.sw} mm and ℓ<sub>n</sub>/8 = ${125 * v.ln} mm. It is ${r.over} mm.`,
    `Effective width: ${v.bw} + 2(${r.over}) = ${say(r.bf)} mm.`,
    `A<sub>s</sub> = ${v.n}(π/4)(${v.db})² = ${g(r.As)} mm².`,
    `Take the block inside the slab: a = A<sub>s</sub>f<sub>y</sub>/(0.85f′<sub>c</sub>b<sub>f</sub>) = ${g(r.As)}(420)/[0.85(${v.fc})(${r.bf})] = ${say(r.a)} mm. This is less than ${v.hf} mm, so the beam works like a rectangular one ${r.bf} mm wide.`,
    `The neutral axis is only ${g(r.a / 0.85)} mm deep, so the section is controlled by tension and φ = 0.90.`,
    `φM<sub>n</sub> = 0.90(${g(r.As)})(420)(${v.d} − ${g(r.a)}/2)/10⁶ = ${say(r.Md)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 406.3.2.1: effective flange width of T-beams', 'NSCP 2015 Section 422.2: equivalent rectangular stress block', 'NSCP 2015 Section 421.2: φ = 0.90 when tension-controlled'],

  // Hand-solved: least 750; 300 + 1500 = 1800; 824 668/32 130 = 25.7; 0.9(0.824668)(437.17) = 324.
  reference_instance: { vars: { hf: 100, bw: 300, sw: 2.6, ln: 6, d: 450, n: 4, db: 25, fc: 21 }, answers: ['1800', '25.7', '324'] },

  status: 'verified',
  bank_version: null,
};
