// HGE-FLOW-CREST-001 — broad-crested weir: critical depth on the crest, discharge, level for a flood.
// Situation. Original scenario and wording (ROADMAP §3).
import { broadCrest } from '../../../js/models/broadCrest.js';
import { figBroadCrest } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CREST-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Broad-crested weir: critical depth on the crest, discharge, level for a flood',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 1.5, max: 8, step: 0.5, unit: 'm' },
    H: { min: 0.3, max: 1.1, step: 0.05, unit: 'm' },
    Q2: { min: 1, max: 25, step: 0.5, unit: 'm³/s' },
  },
  constraints: [
    { rule: 'the flood is 1.3 to 2.8 times the present flow', test: (v) => { let r; try { r = broadCrest(v); } catch { return false; } return v.Q2 >= 1.3 * r.Q && v.Q2 <= 2.8 * r.Q; } },
  ],

  stem: 'A concrete broad-crested weir crosses an irrigation canal. Its level crest is {L} m long, measured across the canal. Upstream the water is deep and almost still, and its surface stands {H} m above the crest. The water falls freely beyond the weir, so the flow is critical on the crest. Neglect losses and the velocity of approach.',

  figure: figBroadCrest,
  model: broadCrest,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the water on the crest where the flow is critical.',
      pick: 'yc', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveVelocityHead', value: (v, r) => v.H / 3 },
        { name: 'gaveUpstreamLevel', value: (v, r) => v.H },
        { name: 'tookHalf', value: (v, r) => v.H / 2 },
        { name: 'tookThreeQuarters', value: (v, r) => 0.75 * v.H },
        { name: 'usedJumpRatio', value: (v, r) => 0.8 * v.H },
        { name: 'usedRootOfRatio', value: (v, r) => v.H * Math.sqrt(2 / 3) },
      ],
    },
    {
      ask: 'Determine the discharge over the weir.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedSharpCrest', value: (v, r) => 1.84 * v.L * v.H ** 1.5 },
        { name: 'usedHeadAsDepth', value: (v, r) => v.L * v.H * Math.sqrt(9.81 * v.H) },
        { name: 'usedCriticalSpeedWithWholeHead', value: (v, r) => v.L * v.H * r.V },
        { name: 'usedWholeHeadForSpeed', value: (v, r) => v.L * r.yc * Math.sqrt(19.62 * v.H) },
        { name: 'leftOutRootOfGravity', value: (v, r) => r.Q / Math.sqrt(9.81) },
        { name: 'usedVelocityHeadAsDepth', value: (v, r) => (v.L * v.H * r.V) / 3 },
      ],
    },
    {
      ask: 'In a flood the weir must pass {Q2} m³/s. How high does the water upstream then stand above the crest? Neglect the velocity of approach again.',
      pick: 'H2', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveCriticalDepth', value: (v, r) => (2 * r.H2) / 3 },
        { name: 'usedProportion', value: (v, r) => (v.H * v.Q2) / r.Q },
        { name: 'usedRootOfRatio', value: (v, r) => v.H * Math.sqrt(v.Q2 / r.Q) },
        { name: 'usedSharpCrest', value: (v, r) => (v.Q2 / (1.84 * v.L)) ** (2 / 3) },
        { name: 'addedVelocityHeadTwice', value: (v, r) => (4 * r.H2) / 3 },
        { name: 'usedCubeRootOfRatio', value: (v, r) => v.H * Math.cbrt(v.Q2 / r.Q) },
      ],
      valid: (x, v) => x > v.H,
    },
  ],

  solution: (v, r) => [
    `On the crest the velocity head of critical flow is half the depth, so ${v.H} = y<sub>c</sub> + y<sub>c</sub>/2 and y<sub>c</sub> = 2(${v.H})/3 = ${say(r.yc)} m.`,
    `Critical velocity: √(9.81 × ${g(r.yc)}) = ${g(r.V)} m/s.`,
    `Discharge: ${v.L}(${g(r.yc)})(${g(r.V)}) = ${say(r.Q)} m³/s. This is the same as Q = 1.705LH<sup>3/2</sup>.`,
    `Flood: q = ${v.Q2}/${v.L} = ${g(v.Q2 / v.L)} m²/s and y<sub>c</sub> = (q²/g)<sup>1/3</sup> = ${g((2 * r.H2) / 3)} m. Upstream level: 1.5(${g((2 * r.H2) / 3)}) = ${say(r.H2)} m above the crest.`,
  ],

  refs: ['Open channel flow: critical depth, broad-crested weir'],

  // Hand-solved: 0.4; √3.924 = 1.98091, times 1.2 = 2.38; q = 1.5: (2.25/9.81)^(1/3) = 0.61212, × 1.5 = 0.918.
  reference_instance: { vars: { L: 3, H: 0.6, Q2: 4.5 }, answers: ['0.400', '2.38', '0.918'] },

  status: 'verified',
  bank_version: null,
};
