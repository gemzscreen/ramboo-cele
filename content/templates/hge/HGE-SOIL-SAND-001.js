// HGE-SOIL-SAND-001 — sand in the field: void ratio, relative density and saturation.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandDensity } from '../../../js/models/sandDensity.js';
import { figSandDensity } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-SOIL-SAND-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.relative-density',
  archetype: 'Sand in the field: void ratio, relative density and saturation',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Gs: { min: 2.64, max: 2.7, step: 0.01, unit: '' },
    gd: { min: 15.4, max: 17.6, step: 0.1, unit: 'kN/m³' },
    w: { min: 4, max: 14, step: 1, unit: '%' },
    emax: { min: 0.75, max: 0.95, step: 0.05, unit: '' },
    emin: { min: 0.35, max: 0.5, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'relative density between 25% and 85%', test: (v) => { const r = sandDensity(v); return r.Dr >= 25 && r.Dr <= 85; } },
    { rule: 'not saturated', test: (v) => sandDensity(v).S <= 85 },
  ],

  stem: 'A contractor will build a tank pad on a natural deposit of clean sand. Tests in the field give a dry unit weight of {gd} kN/m³ and a water content of {w}%. In the laboratory the grains have a specific gravity of {Gs}, and the void ratio of the sand is {emax} in its loosest state and {emin} in its densest state. Use γ<sub>w</sub> = 9.81 kN/m³.',

  figure: figSandDensity,
  model: sandDensity,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio of the sand in the field.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'gavePorosity', value: (v, r) => r.n },
        { name: 'invertedTheRatio', value: (v, r) => v.gd / (v.Gs * 9.81) },
        { name: 'usedMoistUnitWeight', value: (v, r) => Math.abs((v.Gs * 9.81) / (v.gd * (1 + v.w / 100)) - 1) },
        { name: 'averagedTheLimits', value: (v, r) => (v.emax + v.emin) / 2 },
        { name: 'forgotToSubtractOne', value: (v, r) => 1 + r.e },
      ],
    },
    {
      ask: 'Determine the relative density of the sand in the field.',
      pick: 'Dr', unit: '%', sig: 3,
      distractors: [
        { name: 'measuredFromTheDensestState', value: (v, r) => 100 - r.Dr },
        { name: 'dividedByLoosestOnly', value: (v, r) => (100 * (v.emax - r.e)) / v.emax },
        { name: 'dividedByFieldVoidRatio', value: (v, r) => (100 * (v.emax - r.e)) / r.e },
        { name: 'gaveVoidRatioOverLoosest', value: (v, r) => (100 * r.e) / v.emax },
        { name: 'usedPorosities', value: (v, r) => (100 * (v.emax / (1 + v.emax) - r.n)) / (v.emax / (1 + v.emax) - v.emin / (1 + v.emin)) },
      ],
    },
    {
      ask: 'Determine the degree of saturation of the sand in the field.',
      pick: 'S', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutSpecificGravity', value: (v, r) => v.w / r.e },
        { name: 'usedOnePlusVoidRatio', value: (v, r) => (v.w * v.Gs) / (1 + r.e) },
        { name: 'gaveAirPart', value: (v, r) => 100 - r.S },
        { name: 'usedPorosity', value: (v, r) => (v.w * v.Gs) / r.n },
        { name: 'dividedByGs', value: (v, r) => v.w / (r.e * v.Gs) },
      ],
    },
  ],

  solution: (v, r) => [
    `Dry unit weight: γ<sub>d</sub> = G<sub>s</sub>γ<sub>w</sub>/(1 + e), so e = ${v.Gs}(9.81)/${v.gd} − 1 = ${f(r.e)}.`,
    `Relative density compares the void ratios: D<sub>r</sub> = (e<sub>max</sub> − e)/(e<sub>max</sub> − e<sub>min</sub>) = (${v.emax} − ${g(r.e)})/(${v.emax} − ${v.emin}) = ${g(r.Dr / 100)}, or ${f(r.Dr)}%.`,
    `Saturation: S·e = w·G<sub>s</sub>, so S = ${v.w}(${v.Gs})/${g(r.e)} = ${f(r.S)}%.`,
  ],

  refs: ['Soil mechanics: phase relations γd = Gsγw/(1 + e) and S·e = w·Gs; relative density Dr = (emax − e)/(emax − emin)'],

  // Hand-solved: e = 25.9965/16.5 - 1 = 0.5755; Dr = 0.2245/0.4 = 56.1%; S = 26.5/0.5755 = 46.0%.
  reference_instance: { vars: { Gs: 2.65, gd: 16.5, w: 10, emax: 0.8, emin: 0.4 }, answers: ['0.576', '56.1', '46.0'] },

  status: 'verified',
  bank_version: null,
};
