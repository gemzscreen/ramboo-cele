// HGE-SOIL-VIBRO-001 — loose sand made denser: void ratio, relative density, settlement of the surface.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandVibrated } from '../../../js/models/sandVibrated.js';
import { figVibroSand } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-VIBRO-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.relative-density',
  archetype: 'Loose sand made denser: void ratio, relative density, settlement of the surface',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    gd: { min: 14, max: 16, step: 0.1, unit: 'kN/m³' },
    Gs: { min: 2.64, max: 2.68, step: 0.01, unit: '' },
    emax: { min: 0.8, max: 0.95, step: 0.01, unit: '' },
    emin: { min: 0.4, max: 0.52, step: 0.01, unit: '' },
    H: { min: 3, max: 8, step: 0.5, unit: 'm' },
    Dr2: { min: 70, max: 90, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the sand is loose to medium in place: 20 to 50%', test: (v) => { let r; try { r = sandVibrated(v); } catch { return false; } return r.Dr >= 20 && r.Dr <= 50; } },
  ],

  stem: 'A layer of sand {H} m thick has a dry unit weight of {gd} kN/m³ in place. The solids have a specific gravity of {Gs}. In the laboratory the void ratio of the sand is {emax} at its loosest and {emin} at its densest. The whole layer will be vibrated until its relative density is {Dr2}%, without any movement sideways.',

  figure: figVibroSand,
  model: sandVibrated,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio of the sand in place.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'tookThirdFromDensest', value: (v, r) => (v.emax + 2 * v.emin) / 3 },
        { name: 'tookThirdFromLoosest', value: (v, r) => (2 * v.emax + v.emin) / 3 },
        { name: 'gavePorosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'inverted', value: (v, r) => v.gd / (9.81 * v.Gs) },
        { name: 'averagedTheLimits', value: (v, r) => (v.emax + v.emin) / 2 },
      ],
    },
    {
      ask: 'Determine the relative density of the sand in place.',
      pick: 'Dr', unit: '%', sig: 3,
      distractors: [
        { name: 'measuredFromDensest', value: (v, r) => 100 - r.Dr },
        { name: 'dividedByLoosest', value: (v, r) => (100 * (v.emax - r.e)) / v.emax },
        { name: 'dividedByInPlace', value: (v, r) => (100 * (v.emax - r.e)) / r.e },
        { name: 'dividedByDensest', value: (v, r) => (100 * (v.emax - r.e)) / v.emin },
        { name: 'gaveRatioOfVoidRatios', value: (v, r) => (100 * v.emin) / r.e },
      ],
    },
    {
      ask: 'By how much does the surface of the sand go down?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutOne', value: (v, r) => (1000 * v.H * (r.e - r.e2)) / r.e },
        { name: 'usedNewVoidRatio', value: (v, r) => (1000 * v.H * (r.e - r.e2)) / (1 + r.e2) },
        { name: 'leftOutDivisor', value: (v, r) => 1000 * v.H * (r.e - r.e2) },
        { name: 'usedLoosest', value: (v, r) => (1000 * v.H * (v.emax - r.e2)) / (1 + v.emax) },
        { name: 'wentToDensest', value: (v, r) => (1000 * v.H * (r.e - v.emin)) / (1 + r.e) },
        { name: 'usedOnlyLoosestDivisor', value: (v, r) => (1000 * v.H * (r.e - r.e2)) / (1 + v.emax) },
      ],
    },
  ],

  solution: (v, r) => [
    `Dry unit weight = 9.81G<sub>s</sub>/(1 + e): e = 9.81(${v.Gs})/${v.gd} − 1 = ${say(r.e)}.`,
    `D<sub>r</sub> = 100(e<sub>max</sub> − e)/(e<sub>max</sub> − e<sub>min</sub>) = 100(${v.emax} − ${g(r.e)})/(${v.emax} − ${v.emin}) = ${say(r.Dr)}%.`,
    `At ${v.Dr2}%: e₂ = ${v.emax} − ${v.Dr2 / 100}(${g(v.emax - v.emin)}) = ${g(r.e2)}.`,
    `The solids stay the same, so ΔH = H(e − e₂)/(1 + e) = ${1000 * v.H}(${g(r.e)} − ${g(r.e2)})/${g(1 + r.e)} = ${say(r.s)} mm.`,
  ],

  refs: ['Relative density and change of volume of sand'],

  // Hand-solved: 25.9965/15 − 1 = 0.733; 0.1169/0.4 = 29.2%; 5000(0.2031)/1.7331 = 586.
  reference_instance: { vars: { gd: 15, Gs: 2.65, emax: 0.85, emin: 0.45, H: 5, Dr2: 80 }, answers: ['0.733', '29.2', '586'] },

  status: 'verified',
  bank_version: null,
};
