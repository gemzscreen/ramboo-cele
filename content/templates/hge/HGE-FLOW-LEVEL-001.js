// HGE-FLOW-LEVEL-001 — two tanks joined by a hole: first flow, final level, time until they are level.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoTanksLevel } from '../../../js/models/twoTanksLevel.js';
import { figTwoTanksLevel } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-LEVEL-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Two tanks joined by a hole: first flow, final level, time until they are level',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A1: { min: 6, max: 40, step: 1, unit: 'm²' },
    A2: { min: 4, max: 30, step: 1, unit: 'm²' },
    H: { min: 1, max: 5, step: 0.25, unit: 'm' },
    d: { min: 75, max: 200, step: 25, unit: 'mm' },
    C: { min: 0.6, max: 0.64, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the areas differ', test: (v) => Math.abs(v.A1 - v.A2) >= 2 },
    { rule: 'the time is 2 to 60 minutes', test: (v) => { let r; try { r = twoTanksLevel(v); } catch { return false; } return r.t >= 2 && r.t <= 60; } },
  ],

  stem: 'Two open tanks with vertical walls stand side by side. The plan area is {A1} m² for the first tank and {A2} m² for the second. A round hole {d} mm in diameter near the bottom of the wall between them is closed by a plate, and the water in the first tank is {H} m higher than in the second. The hole is under water on both sides. The plate is then removed. The discharge coefficient is {C}.',

  figure: figTwoTanksLevel,
  model: twoTanksLevel,
  live: null,

  items: [
    {
      ask: 'Determine the discharge through the hole just after the plate is removed.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'leftOutCoefficient', value: (v, r) => r.Q / v.C },
        { name: 'usedCoefficientTwice', value: (v, r) => r.Q * v.C },
        { name: 'usedHalfTheHead', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'leftOutHeadRoot', value: (v, r) => r.Q / Math.sqrt(v.H) },
        { name: 'usedRadiusAsDiameter', value: (v, r) => r.Q / 4 },
        { name: 'doubledTheHead', value: (v, r) => r.Q * Math.SQRT2 },
      ],
    },
    {
      ask: 'How far does the water go down in the first tank before the flow stops?',
      pick: 'drop', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedOwnArea', value: (v, r) => (v.H * v.A1) / (v.A1 + v.A2) },
        { name: 'tookHalf', value: (v, r) => v.H / 2 },
        { name: 'gaveWholeDifference', value: (v, r) => v.H },
        { name: 'usedRatioOfAreas', value: (v, r) => (v.H * v.A2) / v.A1 },
        { name: 'usedInverseRatio', value: (v, r) => (v.H * v.A1) / v.A2 },
        { name: 'tookThird', value: (v, r) => v.H / 3 },
        { name: 'tookTwoThirds', value: (v, r) => (2 * v.H) / 3 },
      ],
      valid: (x, v) => x <= v.H,
    },
    {
      ask: 'How long does the flow last until the two levels are equal?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'usedFirstFlow', value: (v, r) => r.t / 2 },
        { name: 'usedFirstTankOnly', value: (v, r) => (r.t * (v.A1 + v.A2)) / v.A2 },
        { name: 'usedSecondTankOnly', value: (v, r) => (r.t * (v.A1 + v.A2)) / v.A1 },
        { name: 'addedAreas', value: (v, r) => (r.t * (v.A1 + v.A2) ** 2) / (v.A1 * v.A2) },
        { name: 'leftOutCoefficient', value: (v, r) => r.t * v.C },
        { name: 'gaveTimeToHalf', value: (v, r) => r.half },
      ],
    },
  ],

  solution: (v, r) => [
    `Hole: a = π(${v.d / 1000})²/4 = ${g(r.a)} m². First flow: ${v.C}(${g(r.a)})√[19.62(${v.H})] = ${say(r.Q)} L/s.`,
    `The water that leaves one tank enters the other: ${v.A1}x = ${v.A2}(${v.H} − x), so x = ${say(r.drop)} m.`,
    `The difference h falls at the rate Q(1/A<sub>1</sub> + 1/A<sub>2</sub>), with Q in proportion to √h.`,
    `Integrating from ${v.H} m to 0: t = 2A<sub>1</sub>A<sub>2</sub>√H/[(A<sub>1</sub> + A<sub>2</sub>)Ca√(2g)] = ${g(r.t * 60)} s = ${say(r.t)} min.`,
    `This is twice the time that the first flow would need, because the flow dies out as the levels meet.`,
  ],

  refs: ['Fluid mechanics: submerged orifice under a falling head'],

  // Hand-solved: 0.6(0.0078540)√78.48 = 41.7 L/s; 4(6)/18 = 1.33; 288/[18(0.0208733)] = 766.5 s = 12.8 min.
  reference_instance: { vars: { A1: 12, A2: 6, H: 4, d: 100, C: 0.6 }, answers: ['41.7', '1.33', '12.8'] },

  status: 'verified',
  bank_version: null,
};
