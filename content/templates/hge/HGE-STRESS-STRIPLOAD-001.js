// HGE-STRESS-STRIPLOAD-001 — long strip of pressure: stress below the center and an edge, 2:1 method.
// Situation. Original scenario and wording (ROADMAP §3).
import { longLoad } from '../../../js/models/longLoad.js';
import { figLongStrip } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-STRIPLOAD-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Long strip of pressure: stress below the center and an edge, 2:1 method',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 60, max: 200, step: 5, unit: 'kPa' },
    B: { min: 3, max: 10, step: 0.5, unit: 'm' },
    z: { min: 2, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the depth is 0.4 to 1.6 times the width', test: (v) => v.z >= 0.4 * v.B && v.z <= 1.6 * v.B },
  ],

  stem: 'A long strip on level ground carries a uniform pressure of {q} kPa over a width of {B} m. For a point below the ground, take lines from it to the two edges of the strip. If α is the angle between these lines and δ is the angle from the vertical to the nearer line, positive when both lines are on the same side of the vertical, the increase of vertical stress is (q/π)[α + sin α cos(α + 2δ)], where the α outside the sine and cosine must be in radians. Point M is {z} m below the center line and point E is {z} m below an edge.',

  figure: figLongStrip,
  model: longLoad,
  live: null,

  items: [
    {
      ask: 'Determine the increase of vertical stress at M.',
      pick: 'mid', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedHalfOfAngle', value: (v, r) => (v.q * (r.c / 2 + Math.sin(r.c / 2) * Math.cos(r.c / 2))) / Math.PI },
        { name: 'leftOutAngle', value: (v, r) => (v.q * Math.sin(r.c)) / Math.PI },
        { name: 'leftOutSine', value: (v, r) => (v.q * r.c) / Math.PI },
        { name: 'gaveSpreadMethod', value: (v, r) => r.spread },
        { name: 'keptPressure', value: (v, r) => v.q },
        { name: 'leftOutPi', value: (v, r) => (v.q * (r.c + Math.sin(r.c))) / 4 },
      ],
      valid: (x, v, r) => x > 1 && x <= v.q && Math.abs(x - r.mid) >= 0.05 * r.mid,
    },
    {
      ask: 'Determine the increase of vertical stress at E.',
      pick: 'edge', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'tookHalfOfPressure', value: (v, r) => v.q / 2 },
        { name: 'gaveCenter', value: (v, r) => r.mid },
        { name: 'leftOutCosine', value: (v, r) => (v.q * (r.s + Math.sin(r.s))) / Math.PI },
        { name: 'leftOutSecondTerm', value: (v, r) => (v.q * r.s) / Math.PI },
        { name: 'leftOutFirstTerm', value: (v, r) => (v.q * Math.sin(r.s) * Math.cos(r.s)) / Math.PI },
        { name: 'tookHalfOfSpreadMethod', value: (v, r) => r.spread / 2 },
      ],
      valid: (x, v, r) => x > 1 && Math.abs(x - r.edge) >= 0.05 * r.edge,
    },
    {
      ask: 'Determine the increase at the same depth by the method that spreads the load 2 vertical to 1 horizontal, for a strip.',
      pick: 'spread', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'spreadBothWays', value: (v, r) => v.q * (v.B / (v.B + v.z)) ** 2 },
        { name: 'spreadOnOneSideOnly', value: (v, r) => (v.q * v.B) / (v.B + v.z / 2) },
        { name: 'spreadOneToOne', value: (v, r) => (v.q * v.B) / (v.B + 2 * v.z) },
        { name: 'gaveCenter', value: (v, r) => r.mid },
        { name: 'usedDepthOverWidth', value: (v, r) => (v.q * v.z) / (v.B + v.z) },
        { name: 'gaveEdge', value: (v, r) => r.edge },
      ],
    },
  ],

  solution: (v, r) => [
    `Below the center each half of the angle is arctan(${v.B / 2}/${v.z}), so α = ${g(r.c)} rad = ${g((r.c * 180) / Math.PI)}°. By symmetry δ = −α/2, so the cosine is 1.`,
    `At M: (${v.q}/π)(${g(r.c)} + ${g(Math.sin(r.c))}) = ${say(r.mid)} kPa.`,
    `Below the edge δ = 0 and α = arctan(${v.B}/${v.z}) = ${g(r.s)} rad = ${g((r.s * 180) / Math.PI)}°. At E: (${v.q}/π)[${g(r.s)} + ${g(Math.sin(r.s))}(${g(Math.cos(r.s))})] = ${say(r.edge)} kPa.`,
    `2:1 method for a strip: ${v.q}(${v.B})/(${v.B} + ${v.z}) = ${say(r.spread)} kPa. It gives only a mean value at that depth.`,
  ],

  refs: ['Soil mechanics: stress increase below a strip load'],

  // Hand-solved: α = 90°: (100/π)(1.5708 + 1) = 81.8; α = 63.43°: (100/π)(1.1071 + 0.4) = 48.0; 100(4)/6 = 66.7.
  reference_instance: { vars: { q: 100, B: 4, z: 2 }, answers: ['81.8', '48.0', '66.7'] },

  status: 'verified',
  bank_version: null,
};
