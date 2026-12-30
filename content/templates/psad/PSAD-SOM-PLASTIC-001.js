// PSAD-SOM-PLASTIC-001 — fixed beam of three plates: moment at first yield, plastic moment, collapse load.
// Situation. Original scenario and wording (ROADMAP §3).
import { plasticGirder } from '../../../js/models/plasticGirder.js';
import { figPlasticGirder } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-PLASTIC-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Fixed beam of three plates: moment at first yield, plastic moment, collapse load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 150, max: 300, step: 10, unit: 'mm' },
    tf: { min: 12, max: 24, step: 2, unit: 'mm' },
    h: { min: 300, max: 600, step: 50, unit: 'mm' },
    tw: { min: 8, max: 14, step: 2, unit: 'mm' },
    Fy: { min: 248, max: 345, step: 97, unit: 'MPa' },
    L: { min: 6, max: 12, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the flanges and the web are stocky, and the span is usual', test: (v) => v.b / (2 * v.tf) <= 8 && v.h / v.tw <= 60 && (1000 * v.L) / (v.h + 2 * v.tf) >= 14 && (1000 * v.L) / (v.h + 2 * v.tf) <= 26 },
  ],

  stem: 'A steel beam is welded from two flanges {b} × {tf} mm and a web {h} × {tw} mm, with F<sub>y</sub> = {Fy} MPa. It bends about its strong axis, is braced against sideways movement, and its parts do not buckle. Both ends are fixed over a span of {L} m, and it carries a uniform load that includes its own weight. Neglect the residual stresses.',

  figure: figPlasticGirder,
  model: plasticGirder,
  live: null,

  items: [
    {
      ask: 'Determine the moment at which the steel first yields.',
      pick: 'My', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutWeb', value: (v, r) => (v.Fy * (2 * r.I - (v.tw * v.h ** 3) / 6e6)) / r.H },
        { name: 'usedWholeDepth', value: (v, r) => r.My / 2 },
        { name: 'usedWebDepth', value: (v, r) => (r.My * r.H) / v.h },
        { name: 'usedSolidRectangle', value: (v, r) => (v.Fy * v.b * r.H * r.H) / 6e6 },
        { name: 'appliedPhi', value: (v, r) => 0.9 * r.My },
        { name: 'usedOneFlangeWithWeb', value: (v, r) => (v.Fy * (v.b * v.tf * (v.h + v.tf)) / 2) / 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.My) >= 0.05 * r.My && Math.abs(x - r.Mp) >= 0.02 * r.Mp,
    },
    {
      ask: 'Determine the plastic moment.',
      pick: 'Mp', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutWeb', value: (v, r) => (v.Fy * v.b * v.tf * (v.h + v.tf)) / 1e6 },
        { name: 'usedRectangleFactor', value: (v, r) => 1.5 * r.My },
        { name: 'appliedPhi', value: (v, r) => 0.9 * r.Mp },
        { name: 'usedHalfOfWeb', value: (v, r) => (v.Fy * (v.b * v.tf * (v.h + v.tf) + (v.tw * v.h * v.h) / 2)) / 1e6 },
        { name: 'usedOneFlange', value: (v, r) => (v.Fy * ((v.b * v.tf * (v.h + v.tf)) / 2 + (v.tw * v.h * v.h) / 8)) / 1e6 },
        { name: 'usedFactorOneThird', value: (v, r) => (4 * r.My) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mp) >= 0.05 * r.Mp && Math.abs(x - r.My) >= 0.02 * r.My,
    },
    {
      ask: 'Determine the uniform load at which the beam collapses as a mechanism.',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedSimpleBeam', value: (v, r) => r.w / 2 },
        { name: 'usedElasticMoments', value: (v, r) => (12 * r.Mp) / (v.L * v.L) },
        { name: 'usedFirstYield', value: (v, r) => r.wy },
        { name: 'usedOneFixedEnd', value: (v, r) => (11.66 * r.Mp) / (v.L * v.L) },
        { name: 'usedMidspanMoment', value: (v, r) => (24 * r.Mp) / (v.L * v.L) },
        { name: 'usedYieldMoment', value: (v, r) => (16 * r.My) / (v.L * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.05 * Math.abs(r.w),
    },
  ],

  solution: (v, r) => [
    `I = [${v.b}(${r.H})³ − ${v.b - v.tw}(${v.h})³]/12 = ${g(r.I)} × 10⁶ mm⁴ and S = I/${r.H / 2} = ${g(r.S)} × 10³ mm³. M<sub>y</sub> = ${v.Fy}(${g(r.S)})/1000 = ${say(r.My)} kN·m.`,
    `Z = ${v.b}(${v.tf})(${v.h} + ${v.tf}) + ${v.tw}(${v.h})²/4 = ${g(r.Z)} × 10³ mm³. M<sub>p</sub> = ${v.Fy}(${g(r.Z)})/1000 = ${say(r.Mp)} kN·m, ${formatSig(r.k, 3)} times the moment at first yield.`,
    `Hinges form at both ends and at midspan. The moment of the load, wL²/8, then equals 2M<sub>p</sub>, so w = 16(${g(r.Mp)})/(${v.L})² = ${say(r.w)} kN/m.`,
  ],

  refs: ['Strength of materials: plastic bending; plastic analysis of beams'],

  // Hand-solved: 250(1847.27) = 462; 250(2080) = 520; 16(520)/64 = 130.
  reference_instance: { vars: { b: 200, tf: 20, h: 400, tw: 10, Fy: 250, L: 8 }, answers: ['462', '520', '130'] },

  status: 'verified',
  bank_version: null,
};
