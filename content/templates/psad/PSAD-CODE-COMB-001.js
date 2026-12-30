// PSAD-CODE-COMB-001 — NSCP strength load combinations for a ground-floor column.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnCombos } from '../../../js/models/columnCombos.js';
import { figColumnLoads } from '../../../js/figures/frames.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);

export default {
  id: 'PSAD-CODE-COMB-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.load-combinations',
  archetype: 'NSCP 2015 strength combinations: gravity, earthquake with gravity, net uplift',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 300, max: 800, step: 20, unit: 'kN' },
    L: { min: 150, max: 450, step: 10, unit: 'kN' },
    Lr: { min: 30, max: 90, step: 10, unit: 'kN' },
    E: { min: 350, max: 1000, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'live load 40% to 80% of dead load', test: (v) => v.L >= 0.4 * v.D && v.L <= 0.8 * v.D },
    { rule: 'net uplift between 40 and 300 kN', test: (v) => { const u = columnCombos(v).uplift; return u >= 40 && u <= 300; } },
  ],

  stem: 'An exterior ground-floor column of an office building carries these unfactored axial loads: dead load {D} kN, floor live load {L} kN and roof live load {Lr} kN, all in compression. '
    + 'The total earthquake load effect E is {E} kN and may act up or down. Wind does not govern. Use the strength design load combinations of NSCP 2015 Section 203.3.1, with a factor f₁ = 0.5 on the floor live load wherever that factor appears.',

  figure: figColumnLoads,
  model: columnCombos,
  live: null,

  items: [
    {
      ask: 'Determine the largest factored axial load from gravity loads alone.',
      pick: 'gravity', unit: 'kN', sig: 3,
      distractors: [
        { name: 'deadLoadOnly', value: (v, r) => r.c1 },
        { name: 'roofLiveGoverns', value: (v, r) => r.c3 },
        { name: 'usedOldFactors', value: (v) => 1.4 * v.D + 1.7 * (v.L + v.Lr) },
        { name: 'serviceLoads', value: (v) => v.D + v.L + v.Lr },
        { name: 'fullFactorOnRoofLive', value: (v) => 1.2 * v.D + 1.6 * (v.L + v.Lr) },
      ],
    },
    {
      ask: 'Determine the largest factored compression in the combinations that include earthquake.',
      pick: 'quake', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullFloorLive', value: (v, r) => r.quake + 0.5 * v.L },
        { name: 'leftOutFloorLive', value: (v, r) => r.quake - 0.5 * v.L },
        { name: 'usedNinetyPercentDead', value: (v) => 0.9 * v.D + v.E },
        { name: 'addedEarthquakeToGravity', value: (v, r) => r.gravity + v.E },
        { name: 'usedFactor1p6OnLive', value: (v) => 1.2 * v.D + 1.6 * v.L + v.E },
      ],
    },
    {
      ask: 'Determine the net factored uplift the footing must hold down.',
      pick: 'uplift', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedFullDeadLoad', value: (v) => Math.abs(v.E - v.D) },
        { name: 'usedFactor1p2OnDead', value: (v) => Math.abs(v.E - 1.2 * v.D) },
        { name: 'usedAllowableStressFactors', value: (v) => Math.abs(v.E / 1.4 - 0.6 * v.D) },
        { name: 'ignoredDeadLoad', value: (v) => v.E },
        { name: 'factoredTheEarthquake', value: (v) => 1.4 * v.E - 0.9 * v.D },
      ],
    },
  ],

  solution: (v, r) => [
    `Gravity: 1.4D = ${say(r.c1)} kN; 1.2D + 1.6L + 0.5L<sub>r</sub> = 1.2(${v.D}) + 1.6(${v.L}) + 0.5(${v.Lr}) = ${say(r.c2)} kN; 1.2D + 1.6L<sub>r</sub> + f₁L = ${say(r.c3)} kN. The largest is ${f(r.gravity)} kN.`,
    `Earthquake with gravity, acting down: 1.2D + 1.0E + f₁L = 1.2(${v.D}) + ${v.E} + 0.5(${v.L}) = ${say(r.quake)} kN. Roof live load is not part of this combination.`,
    `Earthquake acting up: only the dead load helps, and it is reduced: 0.9D − 1.0E = 0.9(${v.D}) − ${v.E} = −${say(r.uplift)} kN.`,
    `The minus sign means tension: the footing and its anchorage must hold down ${f(r.uplift)} kN.`,
  ],

  refs: ['NSCP 2015 Section 203.3.1: basic load combinations for strength design'],

  // Hand-solved: 560; 480 + 416 + 30 = 926; 480 + 96 + 130 = 706; quake 480 + 450 + 130 = 1060; uplift 450 - 360 = 90.
  reference_instance: { vars: { D: 400, L: 260, Lr: 60, E: 450 }, answers: ['926', '1060', '90.0'] },

  status: 'verified',
  bank_version: null,
};
