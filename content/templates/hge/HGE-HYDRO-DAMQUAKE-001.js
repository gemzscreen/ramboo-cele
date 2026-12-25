// HGE-HYDRO-DAMQUAKE-001 — dam in an earthquake: extra pressure of the water at a depth, extra force, overturning moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { damQuake } from '../../../js/models/damQuake.js';
import { figDamQuake } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-DAMQUAKE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Dam in an earthquake: extra pressure of the water at a depth, extra force, overturning moment',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 16, max: 60, step: 1, unit: 'm' },
    k: { min: 0.1, max: 0.3, step: 0.01, unit: '' },
    y: { min: 6, max: 50, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'a depth well inside the water', test: (v) => v.y >= 0.3 * v.h && v.y <= 0.85 * v.h },
  ],

  stem: 'A concrete dam has a vertical upstream face. The water behind it is {h} m deep. In an earthquake the ground pushes the dam against the water with an acceleration of {k} times gravity. By the formula of Westergaard, the extra pressure of the water at a depth y is <sup>7</sup>/<sub>8</sub>kγ√(hy), where k is the acceleration divided by gravity, h is the whole depth of the water and γ is 9.81 kN/m³.',

  figure: figDamQuake,
  model: damQuake,
  live: null,

  items: [
    {
      ask: 'Determine the extra pressure at a depth of {y} m.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noFactor', value: (v, r) => (r.p * 8) / 7 },
        { name: 'depthOnly', value: (v, r) => 0.875 * v.k * 9.81 * v.y },
        { name: 'wholeDepth', value: (v, r) => 0.875 * v.k * 9.81 * v.h },
        { name: 'noFactorDepth', value: (v, r) => v.k * 9.81 * v.y },
        { name: 'sum', value: (v, r) => 9.81 * v.y + r.p },
        { name: 'halfDepth', value: (v, r) => r.p * Math.SQRT1_2 },
        { name: 'noCoefficientSquare', value: (v, r) => r.p * v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'Determine the extra force on 1 m of the length of the dam.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'triangle', value: (v, r) => (0.875 * v.k * 9.81 * v.h * v.h) / 2 },
        { name: 'rectangle', value: (v, r) => 0.875 * v.k * 9.81 * v.h * v.h },
        { name: 'noFactor', value: (v, r) => (2 * v.k * 9.81 * v.h * v.h) / 3 },
        { name: 'weightOfTriangle', value: (v, r) => (v.k * 9.81 * v.h * v.h) / 2 },
        { name: 'stillWater', value: (v, r) => (9.81 * v.h * v.h) / 2 },
        { name: 'oneThird', value: (v, r) => (0.875 * v.k * 9.81 * v.h * v.h) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'The extra force acts at 0.4h above the base. Determine the moment about the base from all of the water, still water and extra force together, on 1 m of the dam.',
      pick: 'M', unit: 'MN·m', sig: 3,
      distractors: [
        { name: 'stillOnly', value: (v, r) => r.Ms / 1000 },
        { name: 'bothAtThird', value: (v, r) => (r.Ms + (r.P * v.h) / 3) / 1000 },
        { name: 'fromTheTop', value: (v, r) => (r.Ms + 0.6 * r.P * v.h) / 1000 },
        { name: 'stillAtHalf', value: (v, r) => ((9.81 * v.h ** 3) / 4 + 0.4 * r.P * v.h) / 1000 },
        { name: 'extraOnly', value: (v, r) => (0.4 * r.P * v.h) / 1000 },
        { name: 'difference', value: (v, r) => (r.Ms - 0.4 * r.P * v.h) / 1000 },
        { name: 'bothAtHalf', value: (v, r) => ((9.81 * v.h ** 3) / 4 + 0.5 * r.P * v.h) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `p = (7/8)(${v.k})(9.81)√(${v.h}(${v.y})) = ${g(0.875 * v.k * 9.81)}(${g(Math.sqrt(v.h * v.y))}) = ${say(r.p)} kPa. The still water already presses there with ${g(9.81 * v.y)} kPa.`,
    `The area of √y from 0 to h is (2/3)h√h. So P = (7/8)(2/3)kγh² = (7/12)(${v.k})(9.81)(${v.h})² = ${say(r.P)} kN.`,
    `Still water: γh³/6 = 9.81(${v.h})³/6 = ${g(r.Ms)} kN·m. Extra force: ${g(r.P)}(0.4)(${v.h}) = ${g(0.4 * r.P * v.h)} kN·m. Together: ${g(1000 * r.M)} kN·m = ${say(r.M)} MN·m. The extra force acts higher than the push of the still water, at 0.4h and not at h/3. The mass of the dam itself adds one more force in the earthquake.`,
  ],

  refs: ['Fluid pressure on dams in earthquakes: Westergaard'],

  // Hand-solved: 0.875(0.2)(9.81) = 1.71675, root of 576 = 24; 7(0.2)(9.81)(1296)/12 = 1483.272; 9.81(46656)/6 = 76282.56 and 1483.272(14.4) = 21359.1168.
  reference_instance: { vars: { h: 36, k: 0.2, y: 16 }, answers: ['41.2', '1480', '97.6'] },

  status: 'verified',
  bank_version: null,
};
