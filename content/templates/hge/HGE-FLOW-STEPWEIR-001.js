// HGE-FLOW-STEPWEIR-001 — weir with a narrow notch and a wide opening above it: dry season flow, flood, head on a plain weir.
// Situation. Original scenario and wording (ROADMAP §3).
import { stepWeir } from '../../../js/models/stepWeir.js';
import { figStepWeir } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-STEPWEIR-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Weir with a narrow notch and a wide opening above it: dry season flow, flood, head on a plain weir',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b1: { min: 0.4, max: 1.2, step: 0.1, unit: 'm' },
    b2: { min: 2.5, max: 5, step: 0.5, unit: 'm' },
    p: { min: 0.3, max: 0.6, step: 0.05, unit: 'm' },
    h: { min: 0.12, max: 0.4, step: 0.02, unit: 'm' },
    H: { min: 0.9, max: 1.6, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the small head stays well inside the notch', test: (v) => v.h <= 0.8 * v.p && v.h >= 0.3 * v.p },
    { rule: 'the flood rises well above the step', test: (v) => v.H >= 1.8 * v.p },
  ],

  stem: 'A sharp-crested weir measures the flow of a stream. Its lower part is a notch {b1} m wide and {p} m high. Above the notch the opening is {b2} m wide, with the notch in the middle. For each part of the width, take the flow as 1.84 times the width times the head on its own crest to the power 1.5, in meters and seconds. Leave out the velocity of approach and the contraction at the sides.',

  figure: figStepWeir,
  model: stepWeir,
  live: null,

  items: [
    {
      ask: 'In the dry season the water stands {h} m above the bottom of the notch. Determine the discharge.',
      pick: 'Q1', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedWholeOpening', value: (v, r) => 1.84 * v.b2 * v.h ** 1.5 },
        { name: 'usedFirstPower', value: (v, r) => 1.84 * v.b1 * v.h },
        { name: 'usedSquare', value: (v, r) => 1.84 * v.b1 * v.h * v.h },
        { name: 'leftOutFactor', value: (v, r) => v.b1 * v.h ** 1.5 },
        { name: 'fullNotch', value: (v, r) => 1.84 * v.b1 * v.p ** 1.5 },
        { name: 'orificeFactor', value: (v, r) => (2 / 3) * Math.sqrt(19.62) * v.b1 * v.h ** 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q1) >= 0.03 * r.Q1,
    },
    {
      ask: 'In a flood the water stands {H} m above the bottom of the notch. Determine the discharge.',
      pick: 'Q2', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'notchFullOnly', value: (v, r) => 1.84 * v.b1 * v.p ** 1.5 + 1.84 * v.b2 * (v.H - v.p) ** 1.5 },
        { name: 'wholeWidth', value: (v, r) => 1.84 * v.b2 * v.H ** 1.5 },
        { name: 'countedNotchTwice', value: (v, r) => r.Qn + 1.84 * v.b2 * (v.H - v.p) ** 1.5 },
        { name: 'openingOnly', value: (v, r) => 1.84 * v.b2 * (v.H - v.p) ** 1.5 },
        { name: 'notchOnly', value: (v, r) => r.Qn },
        { name: 'sidesOnly', value: (v, r) => r.Qs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q2) >= 0.03 * r.Q2,
    },
    {
      ask: 'What head would the same flood need on a plain weir as wide as the whole opening, with the same factor of 1.84?',
      pick: 'He', unit: 'm', sig: 3,
      distractors: [
        { name: 'sameHead', value: (v, r) => v.H },
        { name: 'lessTheNotch', value: (v, r) => v.H - v.p },
        { name: 'usedNotchWidth', value: (v, r) => (r.Q2 / (1.84 * v.b1)) ** (2 / 3) },
        { name: 'usedSquareRoot', value: (v, r) => Math.sqrt(r.Q2 / (1.84 * v.b2)) },
        { name: 'leftOutFactor', value: (v, r) => (r.Q2 / v.b2) ** (2 / 3) },
        { name: 'usedFirstPower', value: (v, r) => r.Q2 / (1.84 * v.b2) },
        { name: 'meanOfHeads', value: (v, r) => v.H - v.p / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.He) >= 0.03 * r.He,
    },
  ],

  solution: (v, r) => [
    `Only the notch works: Q = 1.84(${v.b1})(${v.h})<sup>1.5</sup> = ${say(r.Q1)} m³/s. The narrow notch gives a head that can be read well even in the dry season.`,
    `Over the width of the notch the head is ${v.H} m, and over the other ${g(v.b2 - v.b1)} m it is ${v.H} − ${v.p} = ${g(v.H - v.p)} m. Q = 1.84(${v.b1})(${v.H})<sup>1.5</sup> + 1.84(${g(v.b2 - v.b1)})(${g(v.H - v.p)})<sup>1.5</sup> = ${g(r.Qn)} + ${g(r.Qs)} = ${say(r.Q2)} m³/s.`,
    `${g(r.Q2)} = 1.84(${v.b2})H<sup>1.5</sup>, so H = ${g(r.Q2 / 1.84 / v.b2)}<sup>2/3</sup> = ${say(r.He)} m above the crest of the plain weir.`,
  ],

  refs: ['Fluid flow: compound sharp-crested weirs'],

  // Hand-solved: 1.84(0.25^1.5); 1.84(1.4^1.5 + 3 x 0.9^1.5); (Q/7.36)^(2/3).
  reference_instance: { vars: { b1: 1, b2: 4, p: 0.5, h: 0.25, H: 1.4 }, answers: ['0.230', '7.76', '1.04'] },

  status: 'verified',
  bank_version: null,
};
