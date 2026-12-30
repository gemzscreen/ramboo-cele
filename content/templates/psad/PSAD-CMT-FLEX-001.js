// PSAD-CMT-FLEX-001 — tensile tests of concrete: modulus of rupture, splitting strength, equal midspan load.
// Situation. Original scenario and wording (ROADMAP §3).
import { concreteTension } from '../../../js/models/concreteTension.js';
import { figConcreteTension } from '../../../js/figures/mechanics.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-CMT-FLEX-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Tensile tests of concrete: modulus of rupture, splitting strength, equal midspan load',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b: { min: 100, max: 150, step: 50, unit: 'mm' },
    d: { min: 100, max: 150, step: 50, unit: 'mm' },
    L: { min: 300, max: 450, step: 150, unit: 'mm' },
    P: { min: 9, max: 40, step: 0.5, unit: 'kN' },
    D: { min: 100, max: 150, step: 50, unit: 'mm' },
    H: { min: 200, max: 300, step: 100, unit: 'mm' },
    Ps: { min: 60, max: 280, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'standard beam: square, with a span of three depths', test: (v) => v.b === v.d && v.L === 3 * v.d },
    { rule: 'standard cylinder, twice as long as wide', test: (v) => v.H === 2 * v.D },
    { rule: 'modulus of rupture between 3 and 5.5 MPa', test: (v) => { const { fr } = concreteTension(v); return fr >= 3 && fr <= 5.5; } },
    { rule: 'splitting strength at 60% to 85% of the modulus of rupture', test: (v) => { const r = concreteTension(v); return r.fct / r.fr >= 0.6 && r.fct / r.fr <= 0.85; } },
  ],

  stem: 'Concrete for a runway slab is tested in tension in two ways. A beam {b} mm wide and {d} mm deep, on supports {L} mm apart, is loaded equally at the third points and breaks inside the middle third when the total load is {P} kN. A cylinder {D} mm in diameter and {H} mm long is laid on its side and compressed across its diameter by a line load along its full length. It splits at {Ps} kN.',

  figure: figConcreteTension,
  model: concreteTension,
  live: null,

  items: [
    {
      ask: 'Determine the modulus of rupture of the concrete.',
      pick: 'fr', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedMidspanFormula', value: (v, r) => 1.5 * r.fr },
        { name: 'putFullLoadAtEachThirdPoint', value: (v, r) => 2 * r.fr },
        { name: 'usedHalfTheLoad', value: (v, r) => r.fr / 2 },
        { name: 'usedUniformLoadMoment', value: (v, r) => 0.75 * r.fr },
      ],
    },
    {
      ask: 'Determine the splitting tensile strength of the concrete.',
      pick: 'fct', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutTheFactorTwo', value: (v, r) => r.fct / 2 },
        { name: 'usedCompressionFormula', value: (v, r) => (4000 * v.Ps) / (Math.PI * v.D ** 2) },
        { name: 'leftOutPi', value: (v, r) => (2000 * v.Ps) / (v.D * v.H) },
        { name: 'usedDiametralPlane', value: (v, r) => (1000 * v.Ps) / (v.D * v.H) },
        { name: 'usedRadius', value: (v, r) => 2 * r.fct },
      ],
    },
    {
      ask: 'A twin of the beam, on the same supports, is loaded with one force at midspan. Neglect the weight of the beam. At what load does it reach the same modulus of rupture?',
      pick: 'Pc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedSameLoad', value: (v, r) => v.P },
        { name: 'invertedTheRatio', value: (v, r) => 1.5 * v.P },
        { name: 'usedHalfTheLoad', value: (v, r) => v.P / 2 },
        { name: 'usedThirdOfTheLoad', value: (v, r) => v.P / 3 },
        { name: 'usedThreeFourths', value: (v, r) => 0.75 * v.P },
      ],
    },
  ],

  solution: (v, r) => [
    `Third-point loading gives a constant moment (P/2)(L/3) = PL/6 in the middle third. With S = bd²/6, the stress is PL/(bd²).`,
    `Modulus of rupture: ${v.P}×10³(${v.L})/[${v.b}(${v.d})²] = ${f(r.fr)} MPa.`,
    `Splitting strength: 2P/(πLD) = 2(${v.Ps}×10³)/[π(${v.H})(${v.D})] = ${f(r.fct)} MPa.`,
    `One force at midspan gives a moment PL/4 in place of PL/6, so the same stress needs 4/6 of the load: (2/3)(${v.P}) = ${f(r.Pc)} kN.`,
  ],

  refs: ['ASTM C78 (third-point loading): R = PL/(bd²) for a break in the middle third', 'ASTM C496 (splitting tensile strength): T = 2P/(πLD)', 'ASTM C293 (center-point loading): R = 3PL/(2bd²)'],

  // Hand-solved: fr = 30000(450)/(150 × 150²) = 4.00; fct = 400000/(π × 300 × 150) = 2.829; Pc = 20.0.
  reference_instance: { vars: { b: 150, d: 150, L: 450, P: 30, D: 150, H: 300, Ps: 200 }, answers: ['4.00', '2.83', '20.0'] },

  status: 'verified',
  bank_version: null,
};
