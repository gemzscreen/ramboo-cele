// HGE-CONSOL-RING-001 — ring of clay in a consolidation test: void ratio at the start, at the end, compression index.
// Situation. Original scenario and wording (ROADMAP §3).
import { consolRing } from '../../../js/models/consolRing.js';
import { figOedometer } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-RING-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.primary-consolidation',
  archetype: 'Ring of clay in a consolidation test: void ratio at the start, at the end, compression index',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 60, max: 75, step: 5, unit: 'mm' },
    H0: { min: 19, max: 25, step: 1, unit: 'mm' },
    m: { min: 55, max: 110, step: 1, unit: 'g' },
    G: { min: 2.65, max: 2.75, step: 0.01, unit: '' },
    d1: { min: 0.4, max: 1, step: 0.05, unit: 'mm' },
    d2: { min: 1.3, max: 2.8, step: 0.05, unit: 'mm' },
    s1: { min: 200, max: 200, step: 50, unit: 'kPa' },
    s2: { min: 400, max: 400, step: 50, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a normal clay', test: (v) => { let r; try { r = consolRing(v); } catch { return false; } return r.e0 >= 0.7 && r.e0 <= 1.4 && r.Cc >= 0.2 && r.Cc <= 0.6; } },
  ],

  stem: 'A specimen of saturated clay fills a metal ring with an inside diameter of {D} mm and a height of {H0} mm. In a consolidation test the clay had settled {d1} mm in all when it came to rest under {s1} kPa, and {d2} mm in all under {s2} kPa. Both pressures are above the past maximum. Afterward the clay was dried and had a mass of {m} g. The specific gravity of the grains is {G}. Water has a density of 1 g/cm³.',

  figure: figOedometer,
  model: consolRing,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio at the start of the test.',
      pick: 'e0', unit: '', sig: 3,
      distractors: [
        { name: 'porosity', value: (v, r) => r.e0 / (1 + r.e0) },
        { name: 'forgotOne', value: (v, r) => 1 + r.e0 },
        { name: 'atTheEnd', value: (v, r) => r.e2 },
        { name: 'solidsShare', value: (v, r) => r.Hs / v.H0 },
        { name: 'underFirst', value: (v, r) => r.e1 },
        { name: 'inverted', value: (v, r) => 1 / r.e0 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e0) >= 0.03 * r.e0,
    },
    {
      ask: 'Determine the void ratio under {s2} kPa.',
      pick: 'e2', unit: '', sig: 3,
      distractors: [
        { name: 'atTheStart', value: (v, r) => r.e0 },
        { name: 'underFirst', value: (v, r) => r.e1 },
        { name: 'subtractedStrain', value: (v, r) => r.e0 - v.d2 / v.H0 },
        { name: 'porosity', value: (v, r) => r.e2 / (1 + r.e2) },
        { name: 'tookOffBoth', value: (v, r) => (v.H0 - v.d1 - v.d2) / r.Hs - 1 },
        { name: 'forgotOne', value: (v, r) => 1 + r.e2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e2) >= 0.02,
    },
    {
      ask: 'Determine the compression index.',
      pick: 'Cc', unit: '', sig: 3,
      distractors: [
        { name: 'naturalLogarithm', value: (v, r) => (r.e1 - r.e2) / Math.log(v.s2 / v.s1) },
        { name: 'fromTheStart', value: (v, r) => (r.e0 - r.e2) / Math.log10(v.s2 / v.s1) },
        { name: 'differenceOnly', value: (v, r) => r.e1 - r.e2 },
        { name: 'usedStrain', value: (v, r) => (v.d2 - v.d1) / v.H0 / Math.log10(v.s2 / v.s1) },
        { name: 'firstStep', value: (v, r) => (r.e0 - r.e1) / Math.log10(v.s2 / v.s1) },
        { name: 'wholeSettlement', value: (v, r) => v.d2 / v.H0 / Math.log10(v.s2 / v.s1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Cc) >= 0.03 * r.Cc,
    },
  ],

  solution: (v, r) => [
    `Solids: ${v.m}/${v.G} = ${g(v.m / v.G)} cm³. On an area of π(${v.D / 10})²/4 = ${g((Math.PI * v.D * v.D) / 400)} cm² they alone would be H<sub>s</sub> = ${g(r.Hs)} mm high. e₀ = (${v.H0} − ${g(r.Hs)})/${g(r.Hs)} = ${say(r.e0)}.`,
    `The clay is then ${v.H0} − ${v.d2} = ${g(v.H0 - v.d2)} mm high: e = ${g(v.H0 - v.d2)}/${g(r.Hs)} − 1 = ${say(r.e2)}.`,
    `Under ${v.s1} kPa, e = ${g(v.H0 - v.d1)}/${g(r.Hs)} − 1 = ${g(r.e1)}. C<sub>c</sub> = (${g(r.e1)} − ${g(r.e2)})/log(${v.s2}/${v.s1}) = ${say(r.Cc)}. This is the slope of the straight part of the curve.`,
  ],

  refs: ['Consolidation test: height of solids, compression index'],

  // Hand-solved: Hs = 10.7413 mm; 20/Hs - 1; 18/Hs - 1; (1.2/Hs)/log 2.
  reference_instance: { vars: { D: 60, H0: 20, m: 82, G: 2.7, d1: 0.8, d2: 2, s1: 200, s2: 400 }, answers: ['0.862', '0.676', '0.371'] },

  status: 'verified',
  bank_version: null,
};
