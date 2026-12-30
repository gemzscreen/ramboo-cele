// PSAD-TOS-ROOFTRUSS-001 — roof truss with two slopes: rafter, inclined strut and middle post.
// Situation. Original scenario and wording (ROADMAP §3).
import { roofTruss } from '../../../js/models/roofTruss.js';
import { figRoofTruss } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-ROOFTRUSS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Roof truss with two slopes: rafter, inclined strut and middle post',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 1.5, max: 3.5, step: 0.25, unit: 'm' },
    h: { min: 1.2, max: 4, step: 0.1, unit: 'm' },
    P: { min: 6, max: 30, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the slope is 15 to 40°', test: (v) => { let r; try { r = roofTruss(v); } catch { return false; } return r.angle >= 15 && r.angle <= 40; } },
  ],

  stem: 'A steel roof truss spans four equal panels of {p} m and rises {h} m to the ridge at midspan. It has a joint at the middle of each slope. A post goes down from each of these joints and from the ridge to the lower chord, and a strut goes from the middle of each slope down to the lower chord at midspan. Purlins put {P} kN at each of three joints: the ridge and the middle of each slope. Neglect the weight of the truss. The truss has a pin at one end and a roller at the other.',

  figure: figRoofTruss,
  model: roofTruss,
  live: null,

  items: [
    {
      ask: 'Determine the force in the rafter between the support and the middle of the slope.',
      pick: 'top', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveLowerChord', value: (v, r) => r.chord },
        { name: 'gaveUpperRafter', value: (v, r) => r.upper },
        { name: 'gaveReaction', value: (v, r) => r.R },
        { name: 'usedOneLoad', value: (v, r) => (r.top * 2) / 3 },
        { name: 'usedAllLoads', value: (v, r) => 2 * r.top },
        { name: 'usedHalfAngle', value: (v, r) => r.R / Math.sin((r.angle * Math.PI) / 360) },
      ],
    },
    {
      ask: 'Determine the force in the inclined strut.',
      pick: 'strut', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.strut },
        { name: 'tookLoadAlong', value: (v, r) => (v.P * Math.sin((r.angle * Math.PI) / 180)) },
        { name: 'usedCosine', value: (v, r) => v.P / (2 * Math.cos((r.angle * Math.PI) / 180)) },
        { name: 'gaveHalfLoad', value: (v, r) => v.P / 2 },
        { name: 'usedReaction', value: (v, r) => r.strut * 1.5 },
        { name: 'usedTangent', value: (v, r) => v.P / (2 * Math.tan((r.angle * Math.PI) / 180)) },
      ],
    },
    {
      ask: 'Determine the pull in the middle post, below the ridge.',
      pick: 'post', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOneStrut', value: (v, r) => v.P / 2 },
        { name: 'addedRidgeLoad', value: (v, r) => 2 * v.P },
        { name: 'gaveReaction', value: (v, r) => 1.5 * v.P },
        { name: 'gaveStrut', value: (v, r) => r.strut },
        { name: 'tookBothStrutsWhole', value: (v, r) => 2 * r.strut },
        { name: 'gaveAllLoads', value: (v, r) => 3 * v.P },
      ],
    },
  ],

  solution: (v, r) => [
    `Slope: tan θ = ${v.h}/${g(2 * v.p)}, θ = ${g(r.angle)}°. Each reaction is 1.5(${v.P}) = ${g(r.R)} kN.`,
    `At the support: rafter = ${g(r.R)}/sin θ = ${say(r.top)} kN, a push. The lower chord pulls with ${g(r.chord)} kN.`,
    `Cut through the second panel and take moments about the support: ${v.P}(${v.p}) = F sin θ (${g(2 * v.p)}), so the strut pushes with F = ${say(r.strut)} kN.`,
    `At midspan of the lower chord two struts push down with F sin θ = ${g(v.P / 2)} kN each. The post holds them: ${say(r.post)} kN, a pull.`,
    `The posts under the middle of the slopes carry nothing, because no load hangs on the lower chord.`,
  ],

  refs: ['Theory of structures: trusses by joints and sections'],

  // Hand-solved: sin θ = 0.6: 30/0.6 = 50.0; 20(3)/[6(0.6)] = 16.7; 2(16.667)(0.6) = 20.0.
  reference_instance: { vars: { p: 3, h: 4.5, P: 20 }, answers: ['50.0', '16.7', '20.0'] },

  status: 'verified',
  bank_version: null,
};
