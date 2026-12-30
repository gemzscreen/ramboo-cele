// PSAD-RC-CRACKED-001 — beam at service load: cracking moment, neutral axis and moment of inertia of the cracked section.
// Situation. Original scenario and wording (ROADMAP §3).
import { crackedSection } from '../../../js/models/crackedSection.js';
import { figCrackedSection } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-RC-CRACKED-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.serviceability',
  archetype: 'Beam at service load: cracking moment, neutral axis and moment of inertia of the cracked section',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    h: { min: 450, max: 650, step: 10, unit: 'mm' },
    d: { min: 390, max: 590, step: 10, unit: 'mm' },
    As: { min: 900, max: 2800, step: 50, unit: 'mm²' },
    n: { min: 7, max: 9, step: 1, unit: '' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the steel is 60 or 70 mm from the bottom', test: (v) => v.h - v.d >= 60 && v.h - v.d <= 70 },
    { rule: 'the modular ratio fits the concrete', test: (v) => v.n === Math.round(200000 / (4700 * Math.sqrt(v.fc))) },
    { rule: 'steel ratio between 0.006 and 0.016', test: (v) => v.As / (v.b * v.d) >= 0.006 && v.As / (v.b * v.d) <= 0.016 },
  ],

  stem: 'A simply supported reinforced concrete beam is {b} mm wide and {h} mm deep. It has {As} mm² of tension steel at an effective depth of {d} mm and no compression steel. The normal-weight concrete has a strength of {fc} MPa, and the modular ratio is {n}. The deflection of the beam at service load is to be checked under NSCP 2015.',

  figure: figCrackedSection,
  model: crackedSection,
  live: null,

  items: [
    {
      ask: 'Determine the cracking moment, using the gross section.',
      pick: 'Mcr', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedEffectiveDepth', value: (v, r) => (r.fr * v.b * v.d ** 2) / 6e6 },
        { name: 'usedSevenTenths', value: (v, r) => (0.7 * r.Mcr) / 0.62 },
        { name: 'usedOneThird', value: (v, r) => (0.33 * r.Mcr) / 0.62 },
        { name: 'usedFullDepthForDistance', value: (v, r) => r.Mcr / 2 },
        { name: 'usedCrackedInertia', value: (v, r) => (r.fr * r.Icr) / (v.h / 2) },
      ],
    },
    {
      ask: 'Determine the depth of the neutral axis of the cracked section.',
      pick: 'kd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutModularRatio', value: (v, r) => (Math.sqrt(v.As ** 2 + 2 * v.b * v.As * v.d) - v.As) / v.b },
        { name: 'usedOverallDepth', value: (v, r) => (Math.sqrt(r.t ** 2 + 2 * v.b * r.t * v.h) - r.t) / v.b },
        { name: 'leftOutHalfOfTheBlock', value: (v, r) => (Math.sqrt(r.t ** 2 + 4 * v.b * r.t * v.d) - r.t) / (2 * v.b) },
        { name: 'usedMiddleOfTheBeam', value: (v, r) => v.h / 2 },
        { name: 'subtractedOneBar', value: (v, r) => (Math.sqrt((r.t - v.As) ** 2 + 2 * v.b * (r.t - v.As) * v.d) - r.t + v.As) / v.b },
      ],
    },
    {
      ask: 'Determine the moment of inertia of the cracked section.',
      pick: 'Icr', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'gaveGrossInertia', value: (v, r) => r.Ig },
        { name: 'leftOutTheConcrete', value: (v, r) => (r.t * (v.d - r.kd) ** 2) / 1e6 },
        { name: 'usedTwelveForThree', value: (v, r) => ((v.b * r.kd ** 3) / 12 + r.t * (v.d - r.kd) ** 2) / 1e6 },
        { name: 'leftOutModularRatio', value: (v, r) => ((v.b * r.kd ** 3) / 3 + v.As * (v.d - r.kd) ** 2) / 1e6 },
        { name: 'usedOverallDepth', value: (v, r) => ((v.b * r.kd ** 3) / 3 + r.t * (v.h - r.kd) ** 2) / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `Modulus of rupture: 0.62√${v.fc} = ${g(r.fr)} MPa. Cracking moment: f<sub>r</sub>(bh²/6) = ${g(r.fr)}(${v.b})(${v.h})²/6 = ${f(r.Mcr)} kN·m.`,
    `Transformed steel: nA<sub>s</sub> = ${v.n}(${v.As}) = ${v.n * v.As} mm². The cracked concrete below the neutral axis is left out.`,
    `Balance of first moments: ${v.b}x²/2 = ${v.n * v.As}(${v.d} − x), so x = ${f(r.kd)} mm.`,
    `Cracked inertia: ${v.b}(${g(r.kd)})³/3 + ${v.n * v.As}(${v.d} − ${g(r.kd)})² = ${f(r.Icr)}×10⁶ mm⁴.`,
  ],

  refs: ['NSCP 2015 Section 419.2.3.1 — modulus of rupture 0.62λ√f′c', 'NSCP 2015 Section 424.2.3.5 — deflections with an effective moment of inertia'],

  // Hand-solved: Mcr = 3.2807(300)(560)²/6 = 51.44; 150x² + 12 000x - 6 000 000 = 0, x = 163.96; Icr = 440.8 + 1355.1.
  reference_instance: { vars: { b: 300, h: 560, d: 500, As: 1500, n: 8, fc: 28 }, answers: ['51.4', '164', '1800'] },

  status: 'verified',
  bank_version: null,
};
