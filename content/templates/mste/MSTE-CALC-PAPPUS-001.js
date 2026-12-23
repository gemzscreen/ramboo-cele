// MSTE-CALC-PAPPUS-001 — volume of a round fillet by the theorem of Pappus.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ringVolume } from '../../../js/models/ringVolume.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-PAPPUS-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Volume of a round fillet by the theorem of Pappus',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 2, max: 12, step: 0.5, unit: 'm' },
    a: { min: 1, max: 5, step: 0.5, unit: 'm' },
    h: { min: 0.5, max: 3, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the fill is not steeper than loose soil can stand', test: (v) => v.h <= 0.67 * v.a },
    { rule: 'the fill is narrower than the tank', test: (v) => v.a <= 0.8 * v.R },
  ],

  stem: 'Soil is heaped all around a round tank of {R} m outside radius. The fill stands {h} m high against the wall of the tank and slopes down in a straight line to the level ground, {a} m away from the wall.',

  figure: null,
  model: ringVolume,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the fill.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedRadiusOfTank', value: (v, r) => 2 * Math.PI * v.R * r.A },
        { name: 'usedMiddleOfWidth', value: (v, r) => 2 * Math.PI * (v.R + v.a / 2) * r.A },
        { name: 'usedOuterThird', value: (v, r) => 2 * Math.PI * (v.R + (2 * v.a) / 3) * r.A },
        { name: 'usedOuterRadius', value: (v, r) => 2 * Math.PI * (v.R + v.a) * r.A },
        { name: 'tookRectangle', value: (v, r) => 2 * r.V },
        { name: 'usedHalfTurn', value: (v, r) => r.V / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Section of the fill: a triangle of ½(${v.a})(${v.h}) = ${g(r.A)} m².`,
    `Its centroid is ${v.a}/3 from the wall, at a radius of ${v.R} + ${g(v.a / 3)} = ${g(r.rc)} m.`,
    `Pappus: the volume is the area times the path of its centroid, ${g(r.A)}(2π)(${g(r.rc)}) = ${say(r.V)} m³.`,
  ],

  refs: ['Integral calculus: second theorem of Pappus'],

  // Hand-solved: 3 m² at a radius of 6 m; 3(2π)(6) = 113.
  reference_instance: { vars: { R: 5, a: 3, h: 2 }, answers: ['113'] },

  status: 'verified',
  bank_version: null,
};
