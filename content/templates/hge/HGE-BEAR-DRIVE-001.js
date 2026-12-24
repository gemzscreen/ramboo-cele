// HGE-BEAR-DRIVE-001 — pile driven by a hammer: energy left after the impact, ultimate load by the driving formula, allowable load.
// Situation. Original scenario and wording (ROADMAP §3).
import { drivenPile } from '../../../js/models/drivenPile.js';
import { figDrivenPile } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-DRIVE-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Pile driven by a hammer: energy left after the impact, ultimate load by the driving formula, allowable load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 30, max: 70, step: 5, unit: 'kN' },
    Wp: { min: 25, max: 80, step: 5, unit: 'kN' },
    h: { min: 0.9, max: 1.4, step: 0.1, unit: 'm' },
    e: { min: 0.75, max: 0.85, step: 0.05, unit: '' },
    n: { min: 0.3, max: 0.5, step: 0.05, unit: '' },
    s: { min: 4, max: 12, step: 0.5, unit: 'mm' },
    F: { min: 4, max: 6, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the hammer suits the pile', test: (v) => v.W >= 0.6 * v.Wp && v.W <= 1.6 * v.Wp },
  ],

  stem: 'A concrete pile with its cap weighs {Wp} kN. A hammer of {W} kN drops {h} m on it with an efficiency of {e}. The coefficient of restitution between hammer and cap is n = {n}. Under the last blows the pile goes down {s} mm for each blow. Use the modified Engineering News formula, P<sub>u</sub> = [eWh/(s + C)] × [(W + n²W<sub>p</sub>)/(W + W<sub>p</sub>)], with C = 2.54 mm.',

  figure: figDrivenPile,
  model: drivenPile,
  live: null,

  items: [
    {
      ask: 'Of the energy that the hammer has just before it hits, what part is left after the impact?',
      pick: 'k', unit: '%', sig: 3,
      distractors: [
        { name: 'noSquare', value: (v, r) => (100 * (v.W + v.n * v.Wp)) / (v.W + v.Wp) },
        { name: 'noRebound', value: (v, r) => (100 * v.W) / (v.W + v.Wp) },
        { name: 'lost', value: (v, r) => 100 - r.k },
        { name: 'withEfficiency', value: (v, r) => v.e * r.k },
        { name: 'swapped', value: (v, r) => (100 * (v.Wp + v.n * v.n * v.W)) / (v.W + v.Wp) },
        { name: 'reboundOnly', value: (v, r) => 100 * (1 - v.n * v.n) },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.k) >= 0.02 * r.k,
    },
    {
      ask: 'Determine the ultimate load of the pile.',
      pick: 'Pu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutImpact', value: (v, r) => (100 * r.Pu) / r.k },
        { name: 'leftOutEfficiency', value: (v, r) => r.Pu / v.e },
        { name: 'leftOutC', value: (v, r) => (r.Pu * (v.s + 2.54)) / v.s },
        { name: 'steamHammer', value: (v, r) => (r.Pu * (v.s + 2.54)) / (v.s + 25.4) },
        { name: 'bothLeftOut', value: (v, r) => (1000 * v.W * v.h) / (v.s + 2.54) },
        { name: 'halfOnly', value: (v, r) => r.Pu / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pu) >= 0.03 * r.Pu,
    },
    {
      ask: 'Determine the allowable load with a factor of safety of {F}.',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedThree', value: (v, r) => r.Pu / 3 },
        { name: 'usedTwo', value: (v, r) => r.Pu / 2 },
        { name: 'minusPile', value: (v, r) => (r.Pu - v.Wp) / v.F },
        { name: 'leftOutImpact', value: (v, r) => (100 * r.Pa) / r.k },
        { name: 'oneMore', value: (v, r) => r.Pu / (v.F + 2) },
        { name: 'leftOutEfficiency', value: (v, r) => r.Pa / v.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pa) >= 0.03 * r.Pa,
    },
  ],

  solution: (v, r) => [
    `[${v.W} + ${v.n}²(${v.Wp})]/(${v.W} + ${v.Wp}) = ${g(r.k / 100)}, or ${say(r.k)}%. The heavier the pile is compared with the hammer, the more energy is lost in the impact.`,
    `eWh = ${v.e}(${v.W})(${v.h}) = ${g(v.e * v.W * v.h)} kN·m. P<sub>u</sub> = 1000(${g(v.e * v.W * v.h)})(${g(r.k / 100)})/(${v.s} + 2.54) = ${say(r.Pu)} kN.`,
    `${g(r.Pu)}/${v.F} = ${say(r.Pa)} kN. The large factor is needed because driving formulas scatter widely, above all in clay. A load test tells much more.`,
  ],

  refs: ['Geotechnical: pile driving formulas'],

  // Hand-solved: 55; 1760; 352 at s = 7.46.
  reference_instance: { vars: { W: 40, Wp: 60, h: 1, e: 0.8, n: 0.5, s: 6, F: 5 }, answers: ['55.0', '2060', '412'] },

  status: 'verified',
  bank_version: null,
};
