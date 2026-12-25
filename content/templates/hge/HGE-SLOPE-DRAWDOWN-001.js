// HGE-SLOPE-DRAWDOWN-001 — bank below a lake that is lowered fast: safety under water, safety after the drop, cohesion for a wanted safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { suddenDrawdown } from '../../../js/models/suddenDrawdown.js';
import { figDrawdown } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-DRAWDOWN-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.infinite-slopes',
  archetype: 'Bank below a lake that is lowered fast: safety under water, safety after the drop, cohesion for a wanted safety',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    g: { min: 18.5, max: 21, step: 0.1, unit: 'kN/m³' },
    z: { min: 2, max: 5, step: 0.25, unit: 'm' },
    b: { min: 14, max: 28, step: 1, unit: '°' },
    f: { min: 24, max: 34, step: 1, unit: '°' },
    c: { min: 2, max: 12, step: 0.5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'safe below the water', test: (v) => { let r; try { r = suddenDrawdown(v); } catch { return false; } return r.A >= 1.3 && r.A <= 3.5; } },
    { rule: 'a bank at risk after the drop', test: (v) => { let r; try { r = suddenDrawdown(v); } catch { return false; } return r.S >= 0.7 && r.S <= 1.15; } },
  ],

  stem: 'The long bank of a lake slopes at {b}° and lies fully below the water. A layer of soil {z} m thick, measured vertically, lies on rock with the same slope. The soil has c′ = {c} kPa, φ′ = {f}° and a saturated unit weight of {g} kN/m³. Then the lake is lowered so fast that the soil stays full of water, which now seeps down along the slope.',

  figure: figDrawdown,
  model: suddenDrawdown,
  live: null,

  items: [
    {
      ask: 'What is the factor of safety against sliding on the rock before the lake is lowered?',
      pick: 'A', unit: '', sig: 3,
      distractors: [
        { name: 'frictionOnly', value: (v, r) => r.t },
        { name: 'saturatedWeight', value: (v, r) => v.c / (v.g * v.z * r.m) + r.t },
        { name: 'afterTheDrop', value: (v, r) => r.S },
        { name: 'cohesionOnly', value: (v, r) => v.c / ((v.g - 9.81) * v.z * r.m) },
        { name: 'shareAdded', value: (v, r) => r.S + r.t },
        { name: 'half', value: (v, r) => r.A / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.A },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'What is the factor of safety just after the lake is lowered?',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'beforeTheDrop', value: (v, r) => r.A },
        { name: 'noWater', value: (v, r) => v.c / (v.g * v.z * r.m) + r.t },
        { name: 'buoyantCohesion', value: (v, r) => v.c / ((v.g - 9.81) * v.z * r.m) + ((v.g - 9.81) / v.g) * r.t },
        { name: 'frictionOnly', value: (v, r) => ((v.g - 9.81) / v.g) * r.t },
        { name: 'allReduced', value: (v, r) => ((v.g - 9.81) / v.g) * r.S },
        { name: 'half', value: (v, r) => r.S / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'What cohesion would the soil need for a factor of safety of 1.2 after the drop?',
      pick: 'k', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'safetyOne', value: (v, r) => (1 - ((v.g - 9.81) / v.g) * r.t) * v.g * v.z * r.m },
        { name: 'inProportion', value: (v, r) => (1.2 * v.c) / r.S },
        { name: 'addedPart', value: (v, r) => r.k - v.c },
        { name: 'buoyantWeight', value: (v, r) => (1.2 - ((v.g - 9.81) / v.g) * r.t) * (v.g - 9.81) * v.z * r.m },
        { name: 'frictionLeftOut', value: (v, r) => 1.2 * v.g * v.z * r.m },
        { name: 'half', value: (v, r) => r.k / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
  ],

  solution: (v, r) => [
    `Under still water only the submerged weight counts: γ′ = ${v.g} − 9.81 = ${g(v.g - 9.81)} kN/m³. FS = c′/(γ′z sin β cos β) + tan φ′/tan β = ${v.c}/[${g(v.g - 9.81)}(${v.z})(${g(r.m)})] + ${g(r.t)} = ${say(r.A)}.`,
    `After the drop the full weight of the wet soil pulls down the slope, but the grains still press on each other with the submerged weight only: FS = ${v.c}/[${v.g}(${v.z})(${g(r.m)})] + (${g(v.g - 9.81)}/${v.g})(${g(r.t)}) = ${say(r.S)}.`,
    `c′ = [1.2 − ${g(((v.g - 9.81) / v.g) * r.t)}](${v.g})(${v.z})(${g(r.m)}) = ${say(r.k)} kPa. For this reason, reservoirs with clay banks are lowered slowly, and drains or coarse stone are placed on the slope.`,
  ],

  refs: ['Soil mechanics: infinite slope, sudden drawdown'],

  // Hand-solved: sin cos = 0.321394, tan ratio 1.460858: 0.508902 + 1.460858 = 1.96976; 0.259287 + 0.744307 = 1.003594; 0.455693(19.28363) = 8.78742.
  reference_instance: { vars: { g: 20, z: 3, b: 20, f: 28, c: 5 }, answers: ['1.97', '1.00', '8.79'] },

  status: 'verified',
  bank_version: null,
};
