// HGE-FLOW-STEP-001 — channel with a rise in its bed: specific energy, critical depth, highest rise that does not hold the water back.
// Situation. Original scenario and wording (ROADMAP §3).
import { raisedBed } from '../../../js/models/raisedBed.js';
import { figRaisedBed } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-STEP-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Channel with a rise in its bed: specific energy, critical depth, highest rise that does not hold the water back',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 6, max: 30, step: 1, unit: 'm³/s' },
    b: { min: 3, max: 7, step: 0.5, unit: 'm' },
    y: { min: 1.4, max: 2.8, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the flow is slow and the rise is 0.2 to 1.2 m', test: (v) => { let r; try { r = raisedBed(v); } catch { return false; } return r.v <= 0.55 * Math.sqrt(9.81 * v.y) && r.v >= 0.8 && r.z >= 0.2 && r.z <= 1.2; } },
  ],

  stem: 'A rectangular channel {b} m wide carries {Q} m³/s at a depth of {y} m. A water main must cross under the channel, so the bed will be raised smoothly over a short length, with the same width. Neglect the loss of energy.',

  figure: figRaisedBed,
  model: raisedBed,
  live: null,

  items: [
    {
      ask: 'Determine the specific energy of the flow before the rise.',
      pick: 'E', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutVelocityHead', value: (v, r) => v.y },
        { name: 'leftOutTwo', value: (v, r) => v.y + (r.v * r.v) / 9.81 },
        { name: 'subtractedHead', value: (v, r) => v.y - (r.v * r.v) / 19.62 },
        { name: 'usedVelocity', value: (v, r) => v.y + r.v / 19.62 },
        { name: 'gaveCriticalEnergy', value: (v, r) => r.Ec },
        { name: 'usedOneAndHalf', value: (v, r) => 1.5 * v.y },
        { name: 'gaveVelocityHead', value: (v, r) => (r.v * r.v) / 19.62 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.02 * r.E,
    },
    {
      ask: 'Determine the critical depth.',
      pick: 'yc', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWholeDischarge', value: (v, r) => Math.cbrt((v.Q * v.Q) / 9.81) },
        { name: 'usedSquareRoot', value: (v, r) => Math.sqrt((r.q * r.q) / 9.81) },
        { name: 'twoThirdsOfDepth', value: (v, r) => (2 * v.y) / 3 },
        { name: 'usedTwoG', value: (v, r) => Math.cbrt((r.q * r.q) / 19.62) },
        { name: 'twoThirdsOfEnergy', value: (v, r) => (2 * r.E) / 3 },
        { name: 'leftOutSquare', value: (v, r) => Math.cbrt(r.q / 9.81) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.yc) >= 0.05 * Math.abs(r.yc),
    },
    {
      ask: 'Determine the highest rise of the bed that does not raise the water before it.',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'subtractedCriticalDepth', value: (v, r) => r.E - r.yc },
        { name: 'usedDepths', value: (v, r) => v.y - r.yc },
        { name: 'leftOutVelocityHead', value: (v, r) => v.y - 1.5 * r.yc },
        { name: 'gaveThirdOfEnergy', value: (v, r) => r.E / 3 },
        { name: 'gaveHalfCritical', value: (v, r) => r.yc / 2 },
        { name: 'usedCriticalOnly', value: (v, r) => r.yc },
      ],
      valid: (x, v, r) => x > 0.02 && Math.abs(x - r.z) >= 0.05 * r.z,
    },
  ],

  solution: (v, r) => [
    `Velocity: ${v.Q}/(${v.b} × ${v.y}) = ${g(r.v)} m/s. E = ${v.y} + ${g(r.v)}²/(2 × 9.81) = ${say(r.E)} m.`,
    `Discharge of one metre of width: q = ${v.Q}/${v.b} = ${g(r.q)} m²/s. y<sub>c</sub> = (q²/g)<sup>1/3</sup> = (${g(r.q)}²/9.81)<sup>1/3</sup> = ${say(r.yc)} m, less than ${v.y} m, so the flow is subcritical.`,
    `On the rise the water needs at least the critical energy, 1.5y<sub>c</sub> = ${g(r.Ec)} m. Highest rise: ${g(r.E)} − ${g(r.Ec)} = ${say(r.z)} m. A higher step would back the water up.`,
  ],

  refs: ['Hydraulics: specific energy, critical flow'],

  // Hand-solved: 2.11; 0.972; 0.657.
  reference_instance: { vars: { Q: 12, b: 4, y: 2 }, answers: ['2.11', '0.972', '0.657'] },

  status: 'verified',
  bank_version: null,
};
