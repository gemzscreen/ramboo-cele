// HGE-COMP-PROCTOR-001 — standard Proctor point: dry unit weight, degree of saturation, relative compaction of the field.
// Situation. Original scenario and wording (ROADMAP §3).
import { proctorPoint } from '../../../js/models/proctorPoint.js';
import { figProctorMold } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-COMP-PROCTOR-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.proctor',
  archetype: 'Standard Proctor point: dry unit weight, degree of saturation, relative compaction of the field',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 5.95, max: 6.25, step: 0.01, unit: 'kg' },
    M0: { min: 4.1, max: 4.3, step: 0.05, unit: 'kg' },
    w: { min: 10, max: 18, step: 0.5, unit: '%' },
    Gs: { min: 2.65, max: 2.72, step: 0.01, unit: '' },
    gf: { min: 17.5, max: 21, step: 0.1, unit: 'kN/m³' },
    wf: { min: 8, max: 18, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'saturation at the peak between 70% and 90%', test: (v) => { const w = v.w / 100; const e = (v.Gs * 0.944 * (1 + w)) / (v.M - v.M0) - 1; return e > 0.2 && (v.w * v.Gs) / e >= 70 && (v.w * v.Gs) / e <= 90; } },
    { rule: 'relative compaction between 88% and 99%', test: (v) => { const a = v.gf / (1 + v.wf / 100); const b = ((v.M - v.M0) * 9.81) / 0.944 / (1 + v.w / 100); return a / b >= 0.88 && a / b <= 0.99; } },
    { rule: 'field and laboratory water contents differ by 1% to 4%', test: (v) => Math.abs(v.w - v.wf) >= 1 && Math.abs(v.w - v.wf) <= 4 },
  ],

  stem: 'At the peak of a standard Proctor test, the mold and the moist soil in it have a mass of {M} kg. The empty mold has a mass of {M0} kg and a volume of 944 cm³. The water content of the soil is {w}% and its specific gravity of solids is {Gs}. In the finished fill, a field test gives a moist unit weight of {gf} kN/m³ at a water content of {wf}%. Use g = 9.81 m/s².',

  figure: figProctorMold,
  model: proctorPoint,
  live: null,

  items: [
    {
      ask: 'Determine the maximum dry unit weight.',
      pick: 'dry', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'gaveMoistUnitWeight', value: (v, r) => r.moist },
        { name: 'multipliedByOneMinusW', value: (v, r) => r.moist * (1 - v.w / 100) },
        { name: 'usedFieldWaterContent', value: (v, r) => r.moist / (1 + v.wf / 100) },
        { name: 'gaveTheFieldFill', value: (v, r) => r.field },
        { name: 'multipliedByOnePlusW', value: (v, r) => r.moist * (1 + v.w / 100) },
      ],
    },
    {
      ask: 'Determine the degree of saturation of the soil at the peak.',
      pick: 'S', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutSpecificGravity', value: (v, r) => v.w / r.e },
        { name: 'usedMoistUnitWeight', value: (v, r) => (v.w * v.Gs) / ((v.Gs * 9.81) / r.moist - 1) },
        { name: 'gavePorosity', value: (v, r) => (100 * r.e) / (1 + r.e) },
        { name: 'usedPorosityForVoidRatio', value: (v, r) => (v.w * v.Gs * (1 + r.e)) / r.e },
        { name: 'usedFieldWaterContent', value: (v, r) => (v.wf * v.Gs) / r.e },
        { name: 'gaveAirShareOfVoids', value: (v, r) => 100 - r.S },
      ],
      valid: (x) => x < 100,
    },
    {
      ask: 'Determine the relative compaction of the fill.',
      pick: 'RC', unit: '%', sig: 3,
      distractors: [
        { name: 'comparedMoistUnitWeights', value: (v, r) => (100 * v.gf) / r.moist },
        { name: 'usedMoistFieldUnitWeight', value: (v, r) => (100 * v.gf) / r.dry },
        { name: 'usedMoistLaboratoryUnitWeight', value: (v, r) => (100 * r.field) / r.moist },
        { name: 'usedLaboratoryWaterContent', value: (v, r) => (100 * v.gf) / (1 + v.w / 100) / r.dry },
        { name: 'comparedWithZeroAirVoids', value: (v, r) => (100 * r.field * (1 + (v.w * v.Gs) / 100)) / (v.Gs * 9.81) },
        { name: 'invertedTheRatio', value: (v, r) => (100 * r.dry) / r.field },
        { name: 'multipliedByOneMinusW', value: (v, r) => (v.gf * (100 - v.wf)) / r.dry },
      ],
    },
  ],

  solution: (v, r) => [
    `Moist unit weight in the mold: (${v.M} − ${v.M0})(9.81)/0.944 = ${g(r.moist)} kN/m³.`,
    `Dry unit weight: ${g(r.moist)}/(1 + ${g(v.w / 100)}) = ${f(r.dry)} kN/m³.`,
    `Void ratio: e = G<sub>s</sub>γ<sub>w</sub>/γ<sub>d</sub> − 1 = ${v.Gs}(9.81)/${g(r.dry)} − 1 = ${g(r.e)}. Saturation: S = wG<sub>s</sub>/e = ${v.w}(${v.Gs})/${g(r.e)} = ${f(r.S)}%.`,
    `Dry unit weight in the fill: ${v.gf}/(1 + ${g(v.wf / 100)}) = ${g(r.field)} kN/m³. Relative compaction: ${g(r.field)}/${g(r.dry)} = ${f(r.RC)}%.`,
  ],

  refs: ['ASTM D698 (standard Proctor test), 4-inch mold of about 944 cm³', 'Phase relations: γd = γ/(1 + w), Se = wGs'],

  // Hand-solved: moist 1.9(9.81)/0.944 = 19.745; dry 17.320; e = 0.52928; S = 14(2.7)/0.52928 = 71.42%; field 17.143, 98.98%.
  reference_instance: { vars: { M: 6.1, M0: 4.2, w: 14, Gs: 2.7, gf: 19.2, wf: 12 }, answers: ['17.3', '71.4', '99.0'] },

  status: 'verified',
  bank_version: null,
};
