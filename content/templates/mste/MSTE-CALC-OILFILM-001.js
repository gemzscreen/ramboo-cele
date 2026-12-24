// MSTE-CALC-OILFILM-001 — oil film that spreads on water: rate at which it gets thinner.
// Single item. Original scenario and wording (ROADMAP §3).
import { thinFilm } from '../../../js/models/thinFilm.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-OILFILM-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Oil film that spreads on water: rate at which it gets thinner',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 10, max: 60, step: 2, unit: 'm' },
    h: { min: 2, max: 9, step: 0.5, unit: 'mm' },
    s: { min: 0.4, max: 2, step: 0.2, unit: 'm/min' },
  },
  constraints: [
    { rule: 'the film is thin and the rate is clear', test: (v) => v.s !== 1 && v.s <= 0.1 * v.r },
  ],

  stem: 'Oil from a leaking storage tank forms a round film of even thickness on still water. The leak has stopped, so the volume of the film stays the same while it spreads. When the radius is {r} m, the film is {h} mm thick and its edge moves outward at {s} m/min.',

  figure: null,
  model: thinFilm,
  live: null,

  items: [
    {
      ask: 'How fast is the film getting thinner at this moment?',
      pick: 'd', unit: 'mm/min', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => (v.h * v.s) / v.r },
        { name: 'likeSphere', value: (v, r) => (3 * v.h * v.s) / v.r },
        { name: 'usedDiameter', value: (v, r) => (4 * v.h * v.s) / v.r },
        { name: 'leftOutSpeed', value: (v, r) => (2 * v.h) / v.r },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `V = πr²h is constant.`,
    `Differentiate with respect to time: 2rh(dr/dt) + r²(dh/dt) = 0, so dh/dt = −2h(dr/dt)/r.`,
    `dh/dt = −2(${v.h})(${v.s})/${v.r} = −${say(r.d)} mm/min. The film gets thinner more slowly as it grows. It now holds ${g(r.V)} L of oil.`,
  ],

  refs: ['Calculus: related rates'],

  // Hand-solved: 2(5)(0.8)/20 = 0.4.
  reference_instance: { vars: { r: 20, h: 5, s: 0.8 }, answers: ['0.400'] },

  status: 'verified',
  bank_version: null,
};
