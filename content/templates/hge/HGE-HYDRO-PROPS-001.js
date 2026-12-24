// HGE-HYDRO-PROPS-001 — panel that holds back water on sloping props: water force, push in a prop, depth for a given push.
// Situation. Original scenario and wording (ROADMAP §3).
import { proppedPanel } from '../../../js/models/proppedPanel.js';
import { figProppedPanel } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-PROPS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Panel that holds back water on sloping props: water force, push in a prop, depth for a given push',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 1.8, max: 3, step: 0.1, unit: 'm' },
    s: { min: 1, max: 2, step: 0.25, unit: 'm' },
    y: { min: 1, max: 1.6, step: 0.1, unit: 'm' },
    x: { min: 1.2, max: 2.4, step: 0.1, unit: 'm' },
    Nm: { min: 40, max: 120, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the prop holds the panel above the center of pressure and below the water', test: (v) => v.y >= v.h / 3 + 0.1 && v.y <= 0.8 * v.h },
    { rule: 'the allowed push is 1.15 to 2 times the push', test: (v) => { let r; try { r = proppedPanel(v); } catch { return false; } return v.Nm >= 1.15 * r.N && v.Nm <= 2 * r.N && r.h2 <= v.h + 0.7 && v.y <= 0.8 * v.h; } },
  ],

  stem: 'A row of upright timber panels keeps water out of a dry work area. The panels are hinged at the bed and stand higher than the water could rise. A sloping prop holds them every {s} m. Each prop meets the panel {y} m above the bed, and its foot stands on the bed {x} m from the panel. The water is {h} m deep. Neglect the weight of the panels.',

  figure: figProppedPanel,
  model: proppedPanel,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the part of the panels that one prop holds.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.F },
        { name: 'leftOutSpacing', value: (v, r) => r.F / v.s },
        { name: 'usedPropHeight', value: (v, r) => 4.905 * v.y * v.y * v.s },
        { name: 'usedThird', value: (v, r) => (2 * r.F) / 3 },
        { name: 'usedOneDepth', value: (v, r) => 9.81 * v.h * v.s },
        { name: 'halved', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the push in one prop.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveLevelPart', value: (v, r) => r.Fx },
        { name: 'usedWholeWaterForce', value: (v, r) => r.F / r.c },
        { name: 'usedSine', value: (v, r) => r.Fx / Math.sqrt(1 - r.c * r.c) },
        { name: 'multipliedByCosine', value: (v, r) => r.Fx * r.c },
        { name: 'usedHalfDepth', value: (v, r) => 1.5 * r.N },
        { name: 'usedTwoThirds', value: (v, r) => 2 * r.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'A prop may carry {Nm} kN. How deep may the water become?',
      pick: 'h2', unit: 'm', sig: 3,
      distractors: [
        { name: 'proportional', value: (v, r) => (v.h * v.Nm) / r.N },
        { name: 'usedSquareRoot', value: (v, r) => v.h * Math.sqrt(v.Nm / r.N) },
        { name: 'usedLevelPart', value: (v, r) => v.h * Math.cbrt(v.Nm / r.Fx) },
        { name: 'usedWaterForce', value: (v, r) => v.h * Math.sqrt(v.Nm / r.F) },
        { name: 'noChange', value: (v, r) => v.h },
        { name: 'usedFourthRoot', value: (v, r) => v.h * (v.Nm / r.N) ** 0.25 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h2) >= 0.02 * r.h2,
    },
  ],

  solution: (v, r) => [
    `F = 9.81(${v.h}/2)(${v.h})(${v.s}) = ${say(r.F)} kN on the part of one prop.`,
    `The force acts ${v.h}/3 = ${g(v.h / 3)} m above the hinge. Moments about the hinge: level part of the push = ${g(r.F)}(${g(v.h / 3)})/${v.y} = ${g(r.Fx)} kN. The cosine of the slope is ${v.x}/√(${v.x}² + ${v.y}²) = ${g(r.c)}, so N = ${say(r.N)} kN.`,
    `The moment of the water grows with the cube of the depth. h = ${v.h}(${v.Nm}/${g(r.N)})<sup>1/3</sup> = ${say(r.h2)} m.`,
  ],

  refs: ['Hydrostatics: force on a plane surface, moments'],

  // Hand-solved: 42.4; 35.3; 2.86.
  reference_instance: { vars: { h: 2.4, s: 1.5, y: 1.2, x: 1.6, Nm: 60 }, answers: ['42.4', '35.3', '2.86'] },

  status: 'verified',
  bank_version: null,
};
