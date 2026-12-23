// HGE-COMP-CONE-001 — sand-cone test: volume of the hole, dry unit weight, relative compaction.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandCone } from '../../../js/models/sandCone.js';
import { figSandCone } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-CONE-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.field-compaction',
  archetype: 'Sand-cone test: volume of the hole, dry unit weight, relative compaction',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 3.8, max: 5.8, step: 0.05, unit: 'kg' },
    Mc: { min: 1.1, max: 1.5, step: 0.05, unit: 'kg' },
    p: { min: 1.4, max: 1.55, step: 0.01, unit: 'kg/L' },
    W: { min: 3, max: 6, step: 0.05, unit: 'kg' },
    w: { min: 8, max: 16, step: 1, unit: '%' },
    dm: { min: 17.5, max: 20, step: 0.1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the fill is compacted to 88 to 102%', test: (v) => { let r; try { r = sandCone(v); } catch { return false; } return r.RC >= 88 && r.RC <= 102 && Math.abs(r.RC - 100) >= 2; } },
    { rule: 'the soil is not more than 95% saturated', test: (v) => { const d = (9.81 * v.W * v.p) / (v.M - v.Mc) / (1 + v.w / 100); return ((v.w / 100) * 2.7) / ((2.7 * 9.81) / d - 1) <= 0.95; } },
    { rule: 'the hole holds 1.6 to 3 liters', test: (v) => { let r; try { r = sandCone(v); } catch { return false; } return r.V >= 1.6 && r.V <= 3; } },
  ],

  stem: 'The compaction of a road fill is checked with the sand-cone method. The soil dug from the hole weighs {W} kg moist and has a water content of {w}%. In all, {M} kg of dry sand runs out of the bottle, and {Mc} kg of it fills the cone and the base plate. The sand has a density of {p} kg/L. In the laboratory the maximum dry unit weight of the soil is {dm} kN/m³. Use g = 9.81 m/s².',

  figure: figSandCone,
  model: sandCone,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the hole.',
      pick: 'V', unit: 'liters', sig: 3,
      distractors: [
        { name: 'leftOutCone', value: (v, r) => v.M / v.p },
        { name: 'addedCone', value: (v, r) => (v.M + v.Mc) / v.p },
        { name: 'multipliedByDensity', value: (v, r) => (v.M - v.Mc) * v.p },
        { name: 'usedSoilMass', value: (v, r) => v.W / v.p },
        { name: 'gaveConeSand', value: (v, r) => v.Mc / v.p },
      ],
    },
    {
      ask: 'Determine the dry unit weight of the fill.',
      pick: 'dry', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'gaveMoist', value: (v, r) => r.moist },
        { name: 'leftOutCone', value: (v, r) => (9.81 * v.W * v.p) / v.M / (1 + v.w / 100) },
        { name: 'usedWetFactorTwice', value: (v, r) => r.dry / (1 + v.w / 100) },
        { name: 'multipliedByWetFactor', value: (v, r) => r.moist * (1 + v.w / 100) },
      ],
    },
    {
      ask: 'Determine the relative compaction of the fill.',
      pick: 'RC', unit: '%', sig: 3,
      distractors: [
        { name: 'usedMoistWeight', value: (v, r) => (100 * r.moist) / v.dm },
        { name: 'inverted', value: (v, r) => (100 * v.dm) / r.dry },
        { name: 'usedWetFactorTwice', value: (v, r) => r.RC / (1 + v.w / 100) },
        { name: 'leftOutCone', value: (v, r) => (981 * v.W * v.p) / v.M / (1 + v.w / 100) / v.dm },
      ],
    },
  ],

  solution: (v, r) => [
    `Sand in the hole: ${v.M} − ${v.Mc} = ${g(v.M - v.Mc)} kg. Volume: ${g(v.M - v.Mc)}/${v.p} = ${say(r.V)} L.`,
    `Moist unit weight: 9.81(${v.W})/${g(r.V)} = ${g(r.moist)} kN/m³, because 1 kg/L is 9.81 kN/m³.`,
    `Dry unit weight: ${g(r.moist)}/(1 + ${v.w / 100}) = ${say(r.dry)} kN/m³.`,
    `Relative compaction: 100(${g(r.dry)})/${v.dm} = ${say(r.RC)}%.`,
  ],

  refs: ['Field density by the sand-cone method (ASTM D1556)'],

  // Hand-solved: 3/1.5 = 2.00; 9.81(3.9)/2/1.12 = 17.08; /18 = 94.9.
  reference_instance: { vars: { M: 4.2, Mc: 1.2, p: 1.5, W: 3.9, w: 12, dm: 18 }, answers: ['2.00', '17.1', '94.9'] },

  status: 'verified',
  bank_version: null,
};
