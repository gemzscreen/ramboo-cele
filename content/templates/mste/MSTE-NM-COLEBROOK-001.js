// MSTE-NM-COLEBROOK-001 — friction factor of a pipe by repeated substitution.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { colebrookRounds } from '../../../js/models/colebrookRounds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-COLEBROOK-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Friction factor of a pipe by repeated substitution',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 100, max: 600, step: 50, unit: 'mm' },
    e: { min: 0.03, max: 0.3, step: 0.03, unit: 'mm' },
    R: { min: 0.5, max: 6, step: 0.5, unit: '× 10⁵' },
  },
  constraints: [
    { rule: 'water would flow at 0.4 to 4 m/s', test: (v) => (100 * v.R) / v.D >= 0.4 && (100 * v.R) / v.D <= 4 },
    { rule: 'the first guess is off by 4% or more', test: (v) => { let r; try { r = colebrookRounds(v); } catch { return false; } return Math.abs(0.02 / r.f - 1) >= 0.04 && Math.abs(r.f1 / r.f2 - 1) >= 0.003; } },
  ],

  stem: 'The Darcy friction factor f of a pipe follows 1/√f = −2 log[(ε/D)/3.7 + 2.51/(Re√f)]. The pipe is {D} mm in diameter with a roughness ε of {e} mm, and Re = {R} × 10⁵. The logarithm is to base 10.',

  figure: null,
  model: colebrookRounds,
  live: null,

  items: [
    {
      ask: 'Start with f = 0.0200 on the right side and substitute twice. What is f after the second round?',
      pick: 'f2', unit: '', sig: 3,
      distractors: [
        { name: 'gaveFirstGuess', value: (v, r) => 0.02 },
        { name: 'usedNaturalLog', value: (v, r) => r.f2 / 5.3019 },
        { name: 'leftOutTwo', value: (v, r) => 4 * r.f2 },
        { name: 'leftOutRoughness', value: (v, r) => (() => { let f = 0.02; for (let j = 0; j < 2; j++) f = (-2 * Math.log10(2.51 / (r.Re * Math.sqrt(f)))) ** -2; return f; })() },
        { name: 'leftOutReynoldsTerm', value: (v, r) => (-2 * Math.log10(r.a)) ** -2 },
        { name: 'leftOutRootOfFactor', value: (v, r) => (() => { let f = 0.02; for (let j = 0; j < 2; j++) f = (-2 * Math.log10(r.a + 2.51 / (r.Re * f))) ** -2; return f; })() },
        { name: 'leftOutDivisor', value: (v, r) => (() => { let f = 0.02; for (let j = 0; j < 2; j++) f = (-2 * Math.log10(3.7 * r.a + 2.51 / (r.Re * Math.sqrt(f)))) ** -2; return f; })() },
      ],
      valid: (x) => x > 0.002 && x < 0.12,
    },
  ],

  solution: (v, r) => [
    `Roughness term: (${v.e}/${v.D})/3.7 = ${g(r.a * 1e5)} × 10⁻⁵.`,
    `Round 1: 2.51/(${v.R} × 10⁵ × √0.02) = ${g((2.51 / (r.Re * Math.sqrt(0.02))) * 1e5)} × 10⁻⁵, so 1/√f = ${g(1 / Math.sqrt(r.f1))} and f = ${g(r.f1)}.`,
    `Round 2: 2.51/(${v.R} × 10⁵ × √${g(r.f1)}) = ${g((2.51 / (r.Re * Math.sqrt(r.f1))) * 1e5)} × 10⁻⁵, so 1/√f = ${g(1 / Math.sqrt(r.f2))} and f = ${say(r.f2)}.`,
    `More rounds end at ${g(r.f)}${Math.abs(r.f / r.f2 - 1) < 0.0005 ? ', so two rounds are enough here' : ', so the last figure can still move a little after two rounds'}.`,
  ],

  refs: ['Numerical methods: fixed-point iteration', 'Fluid mechanics: Colebrook formula'],

  // Hand-solved: 4.054 × 10⁻⁵ + 8.874 × 10⁻⁵ gives 7.7769 and f = 0.016534; then 7.7193 and f = 0.0168.
  reference_instance: { vars: { D: 300, e: 0.045, R: 2 }, answers: ['0.0168'] },

  status: 'verified',
  bank_version: null,
};
