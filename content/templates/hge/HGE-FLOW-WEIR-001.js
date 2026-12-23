// HGE-FLOW-WEIR-001 — reservoir with a rectangular weir: discharge, V-notch head for the same flow, time to fall.
// Situation. Original scenario and wording (ROADMAP §3).
import { weirDrawdown } from '../../../js/models/weirDrawdown.js';
import { figWeir } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-WEIR-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Reservoir with a rectangular weir: discharge, V-notch head for the same flow, time to fall',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 0.8, max: 1.5, step: 0.1, unit: 'm' },
    H1: { min: 0.25, max: 0.4, step: 0.05, unit: 'm' },
    H2: { min: 0.06, max: 0.16, step: 0.02, unit: 'm' },
    A: { min: 500, max: 3000, step: 50, unit: 'm²' },
  },
  constraints: [
    { rule: 'the head falls by 0.15 m or more', test: (v) => v.H1 - v.H2 >= 0.149 },
    { rule: 'the time is from 8 to 90 minutes', test: (v) => { let r; try { r = weirDrawdown(v); } catch { return false; } return r.t >= 8 && r.t <= 90; } },
  ],

  stem: 'Water leaves a small reservoir over a sharp-crested rectangular weir with a crest {L} m long and no end contractions. The water surface is {H1} m above the crest. The reservoir has vertical sides and a surface area of {A:comma} m². Use Q = 1.84LH<sup>1.5</sup> for this weir and Q = 1.4H<sup>2.5</sup> for a 90° V-notch weir, in SI units. Neglect the velocity of approach. Later the inflow to the reservoir stops, and the head on the rectangular weir falls to {H2} m.',

  figure: figWeir,
  model: weirDrawdown,
  live: null,

  items: [
    {
      ask: 'Determine the discharge over the weir at first.',
      pick: 'Q1', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedFirstPower', value: (v, r) => 1.84 * v.L * v.H1 },
        { name: 'usedSquare', value: (v, r) => 1.84 * v.L * v.H1 ** 2 },
        { name: 'usedVNotchPower', value: (v, r) => 1.84 * v.L * v.H1 ** 2.5 },
        { name: 'leftOutLength', value: (v, r) => 1.84 * v.H1 ** 1.5 },
        { name: 'usedTwoContractions', value: (v, r) => 1.84 * (v.L - 0.4 * v.H1) * v.H1 ** 1.5 },
      ],
    },
    {
      ask: 'Determine the head on a 90° V-notch weir that carries the same discharge.',
      pick: 'Hv', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWrongPower', value: (v, r) => (r.Q1 / 1.4) ** (2 / 3) },
        { name: 'leftOutPower', value: (v, r) => r.Q1 / 1.4 },
        { name: 'usedSquareRoot', value: (v, r) => Math.sqrt(r.Q1 / 1.4) },
        { name: 'leftOutCoefficient', value: (v, r) => r.Q1 ** 0.4 },
        { name: 'keptSameHead', value: (v, r) => v.H1 },
      ],
    },
    {
      ask: 'Determine the time from the end of the inflow until the head reaches the lower value.',
      pick: 't', unit: 'minutes', sig: 3,
      distractors: [
        { name: 'keptFirstDischarge', value: (v, r) => (v.A * (v.H1 - v.H2)) / r.Q1 / 60 },
        { name: 'leftOutTwo', value: (v, r) => r.t / 2 },
        { name: 'usedAverageHead', value: (v, r) => (v.A * (v.H1 - v.H2)) / (1.84 * v.L * ((v.H1 + v.H2) / 2) ** 1.5) / 60 },
        { name: 'keptLastDischarge', value: (v, r) => (v.A * (v.H1 - v.H2)) / (1.84 * v.L * v.H2 ** 1.5) / 60 },
        { name: 'usedRootsUpsideDown', value: (v, r) => ((2 * v.A) / (1.84 * v.L)) * (Math.sqrt(v.H1) - Math.sqrt(v.H2)) / 60 },
      ],
    },
  ],

  solution: (v, r) => [
    `Discharge: Q = 1.84(${v.L})(${v.H1})<sup>1.5</sup> = ${say(r.Q1)} m³/s.`,
    `V-notch: 1.4H<sup>2.5</sup> = ${g(r.Q1)}, so H = (${g(r.Q1)}/1.4)<sup>0.4</sup> = ${say(r.Hv)} m.`,
    `Falling head: −A dH = 1.84LH<sup>1.5</sup> dt, which gives t = [2A/(1.84L)](1/√H₂ − 1/√H₁).`,
    `t = [2(${v.A})/(1.84 × ${v.L})](1/√${v.H2} − 1/√${v.H1}) = ${g(60 * r.t)} s, or ${formatSig(r.t, 3)} minutes.`,
  ],

  refs: ['Francis formula for a suppressed rectangular weir', 'Flow with a falling head: t = ∫ A dH/Q'],

  // Hand-solved: 1.84(0.164317) = 0.30234; 0.215959^0.4 = 0.5417; 1358.70(1.33654)/60 = 30.27.
  reference_instance: { vars: { L: 1, H1: 0.3, H2: 0.1, A: 1250 }, answers: ['0.302', '0.542', '30.3'] },

  status: 'verified',
  bank_version: null,
};
