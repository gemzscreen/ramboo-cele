// HGE-HYDRO-BATTER-001 — dam with a sloping upstream face: water on the slope, overturning, sliding.
// Situation. Original scenario and wording (ROADMAP §3).
import { slopedFaceDam } from '../../../js/models/slopedFaceDam.js';
import { figSlopedFaceDam } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-BATTER-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Dam with a sloping upstream face: water on the slope, overturning, sliding',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 8, max: 20, step: 1, unit: 'm' },
    h: { min: 6, max: 19, step: 1, unit: 'm' },
    t: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    a: { min: 1, max: 4, step: 0.5, unit: 'm' },
    c: { min: 2, max: 10, step: 0.5, unit: 'm' },
    mu: { min: 0.6, max: 0.75, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the water is 1 to 3 m below the top', test: (v) => v.h <= v.H - 1 && v.h >= v.H - 3 },
    { rule: 'the dam resists overturning 1.5 to 4 times and sliding 1.2 to 3 times', test: (v) => { let r; try { r = slopedFaceDam(v); } catch { return false; } return r.over >= 1.5 && r.over <= 4 && r.slide >= 1.2 && r.slide <= 3; } },
    { rule: 'the resultant stays in the middle third', test: (v) => { let r; try { r = slopedFaceDam(v); } catch { return false; } return (r.RM - r.OM) / r.N >= r.B / 3 && (r.RM - r.OM) / r.N <= (2 * r.B) / 3; } },
  ],

  stem: 'A concrete dam {H} m high holds back water {h} m deep. Its top is {t} m wide. The upstream face slopes, and it covers {a} m of the base. The downstream face covers {c} m of the base. Concrete weighs 24 kN/m³ and water 9.81 kN/m³. The friction factor at the base is {mu}. Neglect uplift and tailwater, and work on 1 m of the length of the dam.',

  figure: figSlopedFaceDam,
  model: slopedFaceDam,
  live: null,

  items: [
    {
      ask: 'Determine the weight of water that rests on the upstream slope.',
      pick: 'Wv', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Wv },
        { name: 'usedWholeSlopeBase', value: (v, r) => (9.81 * v.h * v.a) / 2 },
        { name: 'usedDamHeight', value: (v, r) => (9.81 * v.H * v.a) / 2 },
        { name: 'usedConcrete', value: (v, r) => (24 * r.Wv) / 9.81 },
        { name: 'tookThird', value: (v, r) => (2 * r.Wv) / 3 },
      ],
    },
    {
      ask: 'Determine the factor of safety against overturning about the toe.',
      pick: 'over', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutWaterOnSlope', value: (v, r) => (r.RM - r.Wv * (r.B - r.top / 3)) / r.OM },
        { name: 'usedNetMoment', value: (v, r) => (r.RM - r.OM) / r.OM },
        { name: 'usedMiddleOfBase', value: (v, r) => (r.N * r.B) / 2 / r.OM },
        { name: 'usedArmOfHalfDepth', value: (v, r) => (2 * r.RM) / (3 * r.OM) },
        { name: 'usedArmOfDamHeight', value: (v, r) => (3 * r.RM) / (r.F * v.H) },
        { name: 'usedTwoThirdsOfDepth', value: (v, r) => r.RM / (2 * r.OM) },
      ],
    },
    {
      ask: 'Determine the factor of safety against sliding.',
      pick: 'slide', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutWaterOnSlope', value: (v, r) => (v.mu * r.W) / r.F },
        { name: 'leftOutFriction', value: (v, r) => r.slide / v.mu },
        { name: 'usedWholeSlopeBlock', value: (v, r) => (v.mu * (r.W + 2 * r.Wv)) / r.F },
        { name: 'subtractedWater', value: (v, r) => (v.mu * (r.W - r.Wv)) / r.F },
        { name: 'usedDamHeight', value: (v, r) => (v.mu * r.N) / (4.905 * v.H ** 2) },
        { name: 'usedInverse', value: (v, r) => r.F / (v.mu * r.N) },
      ],
    },
  ],

  solution: (v, r) => [
    `At the water surface the slope is ${v.a}(${v.h})/${v.H} = ${g(r.top)} m from the heel. Water on the slope: ½(9.81)(${v.h})(${g(r.top)}) = ${say(r.Wv)} kN/m.`,
    `Concrete: upstream part ${g(r.W1)} kN, middle ${g(r.W2)} kN, downstream part ${g(r.W3)} kN, on a base of ${g(r.B)} m.`,
    `Push of the water: ½(9.81)(${v.h})² = ${g(r.F)} kN, with a moment of ${g(r.F)}(${v.h}/3) = ${g(r.OM)} kN·m about the toe.`,
    `About the toe the weights resist with ${g(r.W1)}(${g(r.B - (2 * v.a) / 3)}) + ${g(r.W2)}(${g(v.c + v.t / 2)}) + ${g(r.W3)}(${g((2 * v.c) / 3)}) + ${g(r.Wv)}(${g(r.B - r.top / 3)}) = ${g(r.RM)} kN·m, so FS = ${say(r.over)} against overturning.`,
    `Against sliding: ${v.mu}(${g(r.N)})/${g(r.F)} = ${say(r.slide)}.`,
  ],

  refs: ['Hydraulics: gravity dams, stability against overturning and sliding'],

  // Hand-solved: slope 1.8333 m, 9.81(11)(1.8333)/2 = 98.92; weights 288, 576, 432; (1632 + 2304 + 864 + 632.0)/2176.2 = 2.50; 0.75(1394.9)/593.5 = 1.76.
  reference_instance: { vars: { H: 12, h: 11, t: 2, a: 2, c: 3, mu: 0.75 }, answers: ['98.9', '2.50', '1.76'] },

  status: 'verified',
  bank_version: null,
};
