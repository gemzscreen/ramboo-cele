// PSAD-RC-EDGEBEAM-001 — beam at the edge of a floor: effective width, stress block, design moment strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { edgeBeam } from '../../../js/models/edgeBeam.js';
import { figEdgeBeam } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-EDGEBEAM-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.t-beams',
  archetype: 'Beam at the edge of a floor: effective width, stress block, design moment strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    bw: { min: 250, max: 350, step: 25, unit: 'mm' },
    hf: { min: 100, max: 130, step: 10, unit: 'mm' },
    d: { min: 400, max: 600, step: 25, unit: 'mm' },
    sw: { min: 2, max: 3.5, step: 0.1, unit: 'm' },
    ln: { min: 5, max: 8.5, step: 0.1, unit: 'm' },
    n: { min: 3, max: 5, step: 1, unit: 'bars' },
    db: { min: 20, max: 28, step: 1, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
    fy: { min: 420, max: 420, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a common bar size', test: (v) => [20, 25, 28].includes(v.db) },
    { rule: 'the bars fit in one layer', test: (v) => v.n * v.db + (v.n - 1) * 25 + 100 <= v.bw },
    { rule: 'the stress block stays in the slab and the steel yields', test: (v) => { let r; try { r = edgeBeam(v); } catch { return false; } return r.a <= v.hf && r.a <= 0.2 * v.d && r.As >= 0.0034 * v.bw * v.d; } },
  ],

  stem: 'The outer beam of a concrete floor is cast in one piece with the {hf} mm slab, which lies on one side of it only. The web is {bw} mm wide. The clear distance to the next beam is {sw} m, and the clear span of the beam is {ln} m. At midspan it has {n} bars of {db} mm at d = {d} mm. f′<sub>c</sub> = {fc} MPa and f<sub>y</sub> = {fy} MPa. The slab is in compression at midspan, and the floor keeps the beam from twisting. Use NSCP 2015.',

  figure: figEdgeBeam,
  model: edgeBeam,
  live: null,

  items: [
    {
      ask: 'Determine the effective width of the flange.',
      pick: 'be', unit: 'mm', sig: 3,
      distractors: [
        { name: 'likeInnerBeam', value: (v, r) => v.bw + 2 * Math.min(8 * v.hf, 500 * v.sw, 125 * v.ln) },
        { name: 'partOnly', value: (v, r) => r.o },
        { name: 'eightSlabs', value: (v, r) => v.bw + 8 * v.hf },
        { name: 'halfClear', value: (v, r) => v.bw + 500 * v.sw },
        { name: 'spanOverEight', value: (v, r) => v.bw + 125 * v.ln },
        { name: 'bothSides', value: (v, r) => v.bw + 2 * r.o },
        { name: 'sixSlabs', value: (v, r) => v.bw + 6 * v.hf },
        { name: 'spanOverTwelve', value: (v, r) => v.bw + (1000 * v.ln) / 12 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.be) >= 0.03 * r.be,
    },
    {
      ask: 'Determine the depth of the rectangular stress block.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'webOnly', value: (v, r) => (r.As * 420) / (0.85 * v.fc * v.bw) },
        { name: 'neutralAxis', value: (v, r) => r.a / 0.85 },
        { name: 'leftOutFactor', value: (v, r) => 0.85 * r.a },
        { name: 'partOnly', value: (v, r) => (r.a * r.be) / r.o },
        { name: 'bothSides', value: (v, r) => (r.a * r.be) / (v.bw + 2 * r.o) },
        { name: 'oneBarLess', value: (v, r) => (r.a * (v.n - 1)) / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'Determine the design moment strength φM<sub>n</sub> at midspan, with φ = 0.90.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'nominal', value: (v, r) => r.Mu / 0.9 },
        { name: 'wholeBlock', value: (v, r) => (0.9 * r.As * 420 * (v.d - r.a)) / 1e6 },
        { name: 'webOnly', value: (v, r) => (0.9 * r.As * 420 * (v.d - (r.As * 420) / (0.85 * v.fc * v.bw) / 2)) / 1e6 },
        { name: 'shearFactor', value: (v, r) => (0.75 * r.Mu) / 0.9 },
        { name: 'leverEightyFive', value: (v, r) => (0.9 * r.As * 420 * 0.85 * v.d) / 1e6 },
        { name: 'oneBarMore', value: (v, r) => (r.Mu * (v.n + 1)) / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mu) >= 0.02 * r.Mu,
    },
  ],

  solution: (v, r) => [
    `With the slab on one side, the part beside the web is the least of 6h<sub>f</sub> = ${6 * v.hf} mm, half the clear distance = ${g(500 * v.sw)} mm and ℓ<sub>n</sub>/12 = ${g((1000 * v.ln) / 12)} mm. b<sub>e</sub> = ${v.bw} + ${g(r.o)} = ${say(r.be)} mm.`,
    `A<sub>s</sub> = ${v.n}(π/4)(${v.db})² = ${g(r.As)} mm². a = ${g(r.As)}(420)/[0.85(${v.fc})(${g(r.be)})] = ${say(r.a)} mm, which is within the slab of ${v.hf} mm.`,
    `φM<sub>n</sub> = 0.90(${g(r.As)})(420)(${v.d} − ${g(r.a / 2)})/10⁶ = ${say(r.Mu)} kN·m. The strain in the steel is far above 0.005, so the section is tension-controlled and φ = 0.90 is right.`,
  ],

  refs: ['NSCP 2015, Section 406.3.2 (effective flange width)', 'NSCP 2015, Section 422.2 (flexural strength)'],

  // Hand-solved: 800; 43.3; 355.
  reference_instance: { vars: { bw: 300, hf: 100, d: 500, sw: 3, ln: 6, n: 4, db: 25, fc: 28, fy: 420 }, answers: ['800', '43.3', '355'] },

  status: 'verified',
  bank_version: null,
};
