// HGE-FLOW-CULVERTS-001 — round culverts under a road that flow full: discharge of one, number for a flood, level difference then.
// Situation. Original scenario and wording (ROADMAP §3).
import { roadCulverts } from '../../../js/models/roadCulverts.js';
import { figRoadCulverts } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CULVERTS-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Round culverts under a road that flow full: discharge of one, number for a flood, level difference then',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.9, max: 1.5, step: 0.1, unit: 'm' },
    L: { min: 12, max: 30, step: 2, unit: 'm' },
    f: { min: 0.016, max: 0.024, step: 0.002, unit: '' },
    h: { min: 0.5, max: 1.2, step: 0.1, unit: 'm' },
    Q: { min: 6, max: 20, step: 0.5, unit: 'm³/s' },
  },
  constraints: [
    { rule: 'three to eight pipes are needed', test: (v) => { let r; try { r = roadCulverts(v); } catch { return false; } return r.N >= 3 && r.N <= 8 && r.h2 <= 0.97 * v.h; } },
  ],

  stem: 'Round concrete culverts with a diameter of {D} m pass under a road embankment. Each is {L} m long with a friction factor f of {f}. In a flood both ends are under water, so the pipes flow full. The loss at the entrance is 0.5V²/2g, and the whole velocity head is lost at the outlet. The water may stand at most {h} m higher on the upstream side than on the downstream side.',

  figure: figRoadCulverts,
  model: roadCulverts,
  live: null,

  items: [
    {
      ask: 'Determine the discharge of one pipe with this difference of levels.',
      pick: 'q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => r.A * Math.sqrt(19.62 * v.h) },
        { name: 'leftOutFriction', value: (v, r) => r.A * Math.sqrt((19.62 * v.h) / 1.5) },
        { name: 'leftOutEntrance', value: (v, r) => r.A * Math.sqrt((19.62 * v.h) / (r.k - 0.5)) },
        { name: 'leftOutOutlet', value: (v, r) => r.A * Math.sqrt((19.62 * v.h) / (r.k - 1)) },
        { name: 'gaveVelocity', value: (v, r) => r.V },
        { name: 'usedOneG', value: (v, r) => r.q / Math.SQRT2 },
        { name: 'usedRadiusAsDiameter', value: (v, r) => 4 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.04 * r.q,
    },
    {
      ask: 'What is the least number of these pipes that can carry a flood of {Q} m³/s?',
      pick: 'N', unit: 'pipes', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => r.N - 1 },
        { name: 'oneMore', value: (v, r) => r.N + 1 },
        { name: 'leftOutLosses', value: (v, r) => Math.ceil(v.Q / (r.A * Math.sqrt(19.62 * v.h))) },
        { name: 'usedVelocity', value: (v, r) => Math.ceil(v.Q / r.V) },
        { name: 'twoMore', value: (v, r) => r.N + 2 },
        { name: 'threeMore', value: (v, r) => r.N + 3 },
        { name: 'twoLess', value: (v, r) => r.N - 2 },
      ],
      valid: (x, v, r) => Number.isInteger(x) && x > 0 && x !== r.N,
    },
    {
      ask: 'With this number of pipes and this flood, determine the difference of the water levels.',
      pick: 'h2', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveAllowed', value: (v, r) => v.h },
        { name: 'usedLinear', value: (v, r) => (v.h * v.Q) / (r.N * r.q) },
        { name: 'leftOutFriction', value: (v, r) => (1.5 * r.V2 * r.V2) / 19.62 },
        { name: 'gaveVelocityHead', value: (v, r) => (r.V2 * r.V2) / 19.62 },
        { name: 'leftOutOutlet', value: (v, r) => ((r.k - 1) * r.V2 * r.V2) / 19.62 },
        { name: 'usedOnePipeLess', value: (v, r) => (v.h * (v.Q / ((r.N - 1) * r.q)) ** 2) },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.h2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h2) >= 0.03 * r.h2,
    },
  ],

  solution: (v, r) => [
    `All of the level difference is lost: ${v.h} = (0.5 + 1.0 + ${v.f} × ${v.L}/${v.D})V²/2g = ${g(r.k)}V²/2g. V = √(19.62 × ${v.h}/${g(r.k)}) = ${g(r.V)} m/s. Area ${g(r.A)} m²: Q = ${say(r.q)} m³/s.`,
    `${v.Q}/${g(r.q)} = ${g(v.Q / r.q)}, so ${r.N} pipes are needed.`,
    `Each pipe now carries ${v.Q}/${r.N} = ${g(v.Q / r.N)} m³/s at ${g(r.V2)} m/s. Difference: ${g(r.k)}(${g(r.V2)})²/19.62 = ${say(r.h2)} m, less than ${v.h} m.`,
  ],

  refs: ['Hydraulics: culverts, minor losses'],

  // Hand-solved: 2.26; 4; 0.628.
  reference_instance: { vars: { D: 1, L: 20, f: 0.02, h: 0.8, Q: 8 }, answers: ['2.26', '4', '0.628'] },

  status: 'verified',
  bank_version: null,
};
