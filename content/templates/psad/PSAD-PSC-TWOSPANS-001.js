// PSAD-PSC-TWOSPANS-001 — prestressed beam over two spans: upward load of the tendon, moment over the support, secondary moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { tendonTwoSpans } from '../../../js/models/tendonTwoSpans.js';
import { figPrestressTwoSpans } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-TWOSPANS-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Prestressed beam over two spans: upward load of the tendon, moment over the support, secondary moment',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 12, max: 28, step: 1, unit: 'm' },
    P: { min: 900, max: 4000, step: 50, unit: 'kN' },
    e1: { min: 140, max: 320, step: 10, unit: 'mm' },
    e2: { min: 140, max: 320, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'a clear secondary moment', test: (v) => v.e2 >= 0.75 * v.e1 && v.e2 <= 1.3 * v.e1 && v.e1 !== v.e2 },
    { rule: 'the upward load is 5 to 30 kN/m', test: (v) => { let r; try { r = tendonTwoSpans(v); } catch { return false; } return r.w >= 5 && r.w <= 30; } },
  ],

  stem: 'A prestressed beam of constant rectangular section runs over two equal spans of {L} m. In each span the tendon follows a parabola. It lies at mid-depth at the outer ends, {e1} mm above mid-depth over the middle support, and {e2} mm below mid-depth in the middle of each span. The prestress after losses is {P} kN along the whole beam. Neglect the rounding of the tendon over the support.',

  figure: figPrestressTwoSpans,
  model: tendonTwoSpans,
  live: null,

  items: [
    {
      ask: 'What uniform upward load does the tendon put on the beam in the spans?',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'spanOnly', value: (v, r) => (8 * v.P * v.e2) / (1000 * v.L ** 2) },
        { name: 'fullDrop', value: (v, r) => (8 * v.P * (v.e1 + v.e2)) / (1000 * v.L ** 2) },
        { name: 'supportOnly', value: (v, r) => (8 * v.P * v.e1) / (1000 * v.L ** 2) },
        { name: 'halfDropLost', value: (v, r) => (8 * v.P * (v.e2 - v.e1 / 2)) / (1000 * v.L ** 2) },
        { name: 'halfFormula', value: (v, r) => r.w / 2 },
        { name: 'twoSpans', value: (v, r) => r.w / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
    {
      ask: 'How large is the total bending moment that the prestress alone causes over the middle support, with the effect of the support reactions?',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'positionOnly', value: (v, r) => r.M1 },
        { name: 'spanOnly', value: (v, r) => (v.P * v.e2) / 1000 },
        { name: 'fullDrop', value: (v, r) => (v.P * (v.e1 + v.e2)) / 1000 },
        { name: 'fixedEnds', value: (v, r) => (2 * r.M) / 3 },
        { name: 'halfOnly', value: (v, r) => r.M / 2 },
        { name: 'middleOfSpan', value: (v, r) => (9 * r.M) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'How large is the secondary moment over the middle support, the part caused by the support reactions?',
      pick: 'M2', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'position', value: (v, r) => r.M1 },
        { name: 'all', value: (v, r) => r.M },
        { name: 'sum', value: (v, r) => r.M + r.M1 },
        { name: 'spanMinusSupport', value: (v, r) => (v.P * Math.abs(v.e2 - v.e1)) / 1000 },
        { name: 'halfOnly', value: (v, r) => r.M2 / 2 },
        { name: 'spanPosition', value: (v, r) => (v.P * v.e2) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M2) >= 0.03 * r.M2,
    },
  ],

  solution: (v, r) => [
    `The straight line between the ends of the parabola passes ${v.e1}/2 = ${v.e1 / 2} mm above mid-depth in the middle of the span. The sag of the tendon is a = ${v.e2} + ${v.e1 / 2} = ${r.a} mm. w = 8Pa/L² = 8(${v.P})(${r.a / 1000})/${v.L}² = ${say(r.w)} kN/m.`,
    `A uniform load on both spans of a two-span beam gives wL²/8 over the middle support: ${g(r.w)}(${v.L})²/8 = ${say(r.M)} kN·m. It presses the top of the beam together, against the effect of the loads.`,
    `The tendon itself lies ${v.e1} mm off mid-depth there, which gives Pe = ${v.P}(${v.e1 / 1000}) = ${g(r.M1)} kN·m. The rest, ${g(r.M)} − ${g(r.M1)} = ${say(r.M2)} kN·m, comes from the reactions: the middle support holds the beam down, because the prestress alone would lift it there.`,
  ],

  refs: ['Prestressed concrete: load balancing, secondary moments in continuous beams'],

  // Hand-solved: a = 200 + 120 = 320; 8(2000)(0.32)/400 = 12.8; 640; 640 - 480 = 160.
  reference_instance: { vars: { L: 20, P: 2000, e1: 240, e2: 200 }, answers: ['12.8', '640', '160'] },

  status: 'verified',
  bank_version: null,
};
