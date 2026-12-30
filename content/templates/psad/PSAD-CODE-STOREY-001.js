// PSAD-CODE-STOREY-001 — base shear spread over three levels: force at the roof, storey shear, overturning.
// Situation. Original scenario and wording (ROADMAP §3).
import { storeyForces } from '../../../js/models/storeyForces.js';
import { figThreeStoreys } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-STOREY-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Base shear spread over three levels: force at the roof, storey shear, overturning',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 300, max: 1500, step: 20, unit: 'kN' },
    w: { min: 1000, max: 3000, step: 100, unit: 'kN' },
    wr: { min: 600, max: 2000, step: 100, unit: 'kN' },
    h1: { min: 3.5, max: 4.5, step: 0.5, unit: 'm' },
    h: { min: 3, max: 3.5, step: 0.1, unit: 'm' },
    T: { min: 0.4, max: 0.6, step: 0.05, unit: 's' },
  },
  constraints: [
    { rule: 'the roof is lighter than a floor', test: (v) => v.wr <= 0.9 * v.w },
    { rule: 'the first storey is higher', test: (v) => v.h1 >= v.h + 0.3 },
    { rule: 'the base shear is 8 to 25% of the weight', test: (v) => v.V >= 0.08 * (2 * v.w + v.wr) && v.V <= 0.25 * (2 * v.w + v.wr) },
  ],

  stem: 'A three-storey building has a seismic weight of {w:comma} kN at each of the second and third floors and {wr:comma} kN at the roof. The first storey is {h1} m high and the other two are {h} m each. The period is {T} s, and the design base shear by the static force procedure of the NSCP is {V:comma} kN.',

  figure: figThreeStoreys,
  model: storeyForces,
  live: null,

  items: [
    {
      ask: 'Determine the lateral force at the roof level.',
      pick: 'F3', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sharedByWeightOnly', value: (v, r) => (v.V * v.wr) / (2 * v.w + v.wr) },
        { name: 'sharedByHeightOnly', value: (v, r) => (v.V * r.H[2]) / (r.H[0] + r.H[1] + r.H[2]) },
        { name: 'sharedEqually', value: (v, r) => v.V / 3 },
        { name: 'addedTopForce', value: (v, r) => 0.07 * v.T * v.V + ((1 - 0.07 * v.T) * r.F3) },
        { name: 'gaveThirdFloor', value: (v, r) => r.F2 },
        { name: 'gaveSecondFloor', value: (v, r) => r.F1 },
        { name: 'usedStoreyHeights', value: (v, r) => (v.V * v.wr * v.h) / (v.w * v.h1 + v.w * v.h + v.wr * v.h) },
      ],
    },
    {
      ask: 'Determine the shear in the second storey, between the second and third floors.',
      pick: 'V2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveBaseShear', value: (v, r) => v.V },
        { name: 'gaveRoofForce', value: (v, r) => r.F3 },
        { name: 'gaveSumBelow', value: (v, r) => r.F1 + r.F2 },
        { name: 'gaveForceAtLevel', value: (v, r) => r.F1 },
        { name: 'sharedEqually', value: (v, r) => (2 * v.V) / 3 },
        { name: 'leftOutRoof', value: (v, r) => r.F2 },
      ],
    },
    {
      ask: 'Determine the overturning moment at the base.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'tookBaseShearAtRoof', value: (v, r) => v.V * r.H[2] },
        { name: 'tookTwoThirdsOfHeight', value: (v, r) => (2 * v.V * r.H[2]) / 3 },
        { name: 'usedStoreyHeights', value: (v, r) => r.F1 * v.h1 + (r.F2 + r.F3) * v.h },
        { name: 'leftOutSecondFloor', value: (v, r) => r.M - r.F1 * r.H[0] },
        { name: 'tookHalfHeight', value: (v, r) => (v.V * r.H[2]) / 2 },
        { name: 'usedMomentAtSecondFloor', value: (v, r) => r.M - v.V * v.h1 },
      ],
    },
  ],

  solution: (v, r) => [
    `Levels above the base: ${g(r.H[0])}, ${g(r.H[1])} and ${g(r.H[2])} m. Weight times height: ${g(v.w * r.H[0])}, ${g(v.w * r.H[1])} and ${g(v.wr * r.H[2])}, in all ${g(r.sum)} kN·m.`,
    `The extra force at the top, F<sub>t</sub> = 0.07TV, is used only when the period is more than 0.7 s, so here it is zero.`,
    `Roof: ${v.V}(${g(v.wr * r.H[2])})/${g(r.sum)} = ${say(r.F3)} kN. Third floor: ${g(r.F2)} kN. Second floor: ${g(r.F1)} kN.`,
    `Shear in the second storey is the sum of the forces above it: ${g(r.F2)} + ${g(r.F3)} = ${say(r.V2)} kN.`,
    `Overturning: ${g(r.F1)}(${g(r.H[0])}) + ${g(r.F2)}(${g(r.H[1])}) + ${g(r.F3)}(${g(r.H[2])}) = ${say(r.M)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 208.5.2.3: vertical distribution of force'],

  // Hand-solved: 4000 + 7000 + 5000 = 16,000; 620(5/16) = 193.75; 271.25 + 193.75 = 465; 155(4) + 271.25(7) + 193.75(10) = 4456.
  reference_instance: { vars: { V: 620, w: 1000, wr: 500, h1: 4, h: 3, T: 0.5 }, answers: ['194', '465', '4460'] },

  status: 'verified',
  bank_version: null,
};
