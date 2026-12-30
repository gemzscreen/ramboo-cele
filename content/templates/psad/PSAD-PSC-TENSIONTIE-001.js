// PSAD-PSC-TENSIONTIE-001 — prestressed concrete tie: stress under a pull, pull that cracks it, strength of the strands over the cracking pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { prestressedTie } from '../../../js/models/prestressedTie.js';
import { figPrestressedTie } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-TENSIONTIE-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Prestressed concrete tie: stress under a pull, pull that cracks it, strength of the strands over the cracking pull',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 4, max: 14, step: 1, unit: 'strands' },
    s: { min: 1000, max: 1150, step: 10, unit: 'MPa' },
    a: { min: 200, max: 400, step: 20, unit: 'mm' },
    N: { min: 300, max: 1800, step: 20, unit: 'kN' },
    f: { min: 1.8, max: 2.6, step: 0.1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the tie stays pressed together', test: (v) => { let r; try { r = prestressedTie(v); } catch { return false; } return v.N >= 0.6 * r.P && v.N <= 0.92 * r.P; } },
    { rule: 'strength well above cracking', test: (v) => { let r; try { r = prestressedTie(v); } catch { return false; } return r.q >= 1.25; } },
    { rule: 'a common prestress', test: (v) => { let r; try { r = prestressedTie(v); } catch { return false; } return r.P / (v.a * v.a) >= 0.005 && r.P / (v.a * v.a) <= 0.016; } },
  ],

  stem: 'The tie of an arch is a square concrete member of {a} mm by {a} mm, with {n} strands of 140 mm² each near its axis. After all losses the stress in the strands is {s} MPa. The strands are bonded, and their tensile strength is 1860 MPa. Use the gross section of the concrete, and neglect the small change of the strand stress until the concrete cracks.',

  figure: figPrestressedTie,
  model: prestressedTie,
  live: null,

  items: [
    {
      ask: 'The arch pulls the tie with {N} kN. What compression is left in the concrete?',
      pick: 'c', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'prestressAlone', value: (v, r) => (1000 * r.P) / (v.a * v.a) },
        { name: 'pullAlone', value: (v, r) => (1000 * v.N) / (v.a * v.a) },
        { name: 'added', value: (v, r) => (1000 * (r.P + v.N)) / (v.a * v.a) },
        { name: 'halfPrestress', value: (v, r) => (1000 * (r.P - v.N)) / (2 * v.a * v.a) },
        { name: 'twice', value: (v, r) => 2 * r.c },
        { name: 'withTension', value: (v, r) => r.c + v.f },
        { name: 'lessTension', value: (v, r) => r.c - v.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'The concrete cracks at a tension of {f} MPa. At what pull does this happen?',
      pick: 'K', unit: 'kN', sig: 3,
      distractors: [
        { name: 'zeroStress', value: (v, r) => r.P },
        { name: 'concreteOnly', value: (v, r) => (v.f * v.a * v.a) / 1000 },
        { name: 'subtracted', value: (v, r) => r.P - (v.f * v.a * v.a) / 1000 },
        { name: 'addedToTheLoad', value: (v, r) => v.N + (v.f * v.a * v.a) / 1000 },
        { name: 'twiceTheConcrete', value: (v, r) => r.P + (2 * v.f * v.a * v.a) / 1000 },
        { name: 'strandStrength', value: (v, r) => (1860 * 140 * v.n) / 1000 },
        { name: 'sumOfLoads', value: (v, r) => r.P + v.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.K) >= 0.03 * r.K,
    },
    {
      ask: 'What is the strength of the strands alone, divided by the pull that cracks the concrete?',
      pick: 'q', unit: '', sig: 3,
      distractors: [
        { name: 'overThePrestress', value: (v, r) => r.Q / r.P },
        { name: 'overTheLoad', value: (v, r) => r.Q / v.N },
        { name: 'inverted', value: (v, r) => r.K / r.Q },
        { name: 'strandsLeft', value: (v, r) => (r.Q - r.P) / r.K },
        { name: 'noughtNine', value: (v, r) => 0.9 * r.q },
        { name: 'onePlus', value: (v, r) => (r.Q + (v.f * v.a * v.a) / 1000) / r.K },
        { name: 'yield', value: (v, r) => 0.8 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `The strands press the concrete with P = ${v.n}(140)(${v.s}) = ${g(1000 * r.P)} N = ${g(r.P)} kN. The pull takes away part of this: (${g(r.P)} − ${v.N})(1000)/${v.a * v.a} = ${say(r.c)} MPa.`,
    `First the pull must use up all of the prestress, and then the concrete itself resists ${v.f}(${v.a * v.a}) = ${g(1000 * (r.K - r.P))} N. N = ${g(r.P)} + ${g(r.K - r.P)} = ${say(r.K)} kN.`,
    `The strands can hold ${v.n}(140)(1860) = ${g(1000 * r.Q)} N = ${g(r.Q)} kN. ${g(r.Q)}/${g(r.K)} = ${say(r.q)}. At a crack only the strands are left, so this ratio must be well above 1. Then the tie does not break without warning. A tie without cracks also stays stiff and keeps water away from the strands.`,
  ],

  refs: ['Prestressed concrete: tension members'],

  // Hand-solved: 1232 kN; 332 000/90 000 = 3.68889; 1232 + 198 = 1430; 2083.2/1430 = 1.456783.
  reference_instance: { vars: { n: 8, s: 1100, a: 300, N: 900, f: 2.2 }, answers: ['3.69', '1430', '1.46'] },

  status: 'verified',
  bank_version: null,
};
