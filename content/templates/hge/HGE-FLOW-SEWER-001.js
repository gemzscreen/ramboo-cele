// HGE-FLOW-SEWER-001 — round sewer partly full: wetted area, discharge, share of the full flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { partlyFullSewer } from '../../../js/models/partlyFullSewer.js';
import { figSewerPart } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SEWER-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Round sewer partly full: wetted area, discharge, share of the full flow',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.3, max: 1.5, step: 0.1, unit: 'm' },
    y: { min: 0.08, max: 1.2, step: 0.02, unit: 'm' },
    n: { min: 0.011, max: 0.015, step: 0.001, unit: '' },
    S: { min: 0.001, max: 0.01, step: 0.0005, unit: '' },
  },
  constraints: [
    { rule: 'the sewer is 20 to 80% full, but not near half', test: (v) => v.y >= 0.2 * v.D && v.y <= 0.8 * v.D && Math.abs(v.y / v.D - 0.5) >= 0.08 },
    { rule: 'the water moves at 0.6 to 3 m/s', test: (v) => { let r; try { r = partlyFullSewer(v); } catch { return false; } return r.V >= 0.6 && r.V <= 3; } },
  ],

  stem: 'A round sewer {D} m in diameter is laid on a slope of {S}. Its Manning roughness coefficient is {n}. At a certain hour the water in it is {y} m deep, and the flow is uniform.',

  figure: figSewerPart,
  model: partlyFullSewer,
  live: null,

  items: [
    {
      ask: 'Determine the area of the flow.',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'tookShareOfDepth', value: (v, r) => ((Math.PI * v.D ** 2) / 4) * (v.y / v.D) },
        { name: 'tookFullPipe', value: (v, r) => (Math.PI * v.D ** 2) / 4 },
        { name: 'addedSine', value: (v, r) => ((v.D * v.D) / 8) * (r.a + Math.sin(r.a)) },
        { name: 'leftOutTriangle', value: (v, r) => ((v.D * v.D) / 8) * r.a },
        { name: 'gaveEmptyPart', value: (v, r) => (Math.PI * v.D ** 2) / 4 - r.A },
        { name: 'tookRectangle', value: (v, r) => v.D * v.y },
      ],
    },
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedFullRadius', value: (v, r) => (r.A * (v.D / 4) ** (2 / 3) * Math.sqrt(v.S)) / v.n },
        { name: 'usedShareOfDepth', value: (v, r) => (r.full * v.y) / v.D },
        { name: 'usedDepthForRadius', value: (v, r) => (r.A * v.y ** (2 / 3) * Math.sqrt(v.S)) / v.n },
        { name: 'usedWholeWall', value: (v, r) => (r.A * (r.A / (Math.PI * v.D)) ** (2 / 3) * Math.sqrt(v.S)) / v.n },
        { name: 'countedSurfaceAsWetted', value: (v, r) => (r.A * (r.A / (r.Pw + v.D * Math.sin(r.a / 2))) ** (2 / 3) * Math.sqrt(v.S)) / v.n },
        { name: 'usedRootOfRadius', value: (v, r) => (r.A * Math.sqrt(r.R) * Math.sqrt(v.S)) / v.n },
        { name: 'gaveFullFlow', value: (v, r) => r.full },
      ],
    },
    {
      ask: 'What percent of the discharge of the sewer running just full is the discharge at this depth?',
      pick: 'share', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveShareOfDepth', value: (v, r) => (100 * v.y) / v.D },
        { name: 'gaveShareOfArea', value: (v, r) => (400 * r.A) / (Math.PI * v.D ** 2) },
        { name: 'gaveShareOfRadius', value: (v, r) => (400 * r.R) / v.D },
        { name: 'gaveRest', value: (v, r) => 100 - r.share },
        { name: 'usedSquareOfDepth', value: (v, r) => 100 * (v.y / v.D) ** 2 },
        { name: 'usedVelocityRatio', value: (v, r) => 100 * ((4 * r.R) / v.D) ** (2 / 3) },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `Angle θ at the center that spans the wetted wall: cos(θ/2) = 1 − 2(${v.y})/${v.D} = ${g(1 - (2 * v.y) / v.D)}, so θ = ${g(r.a)} rad.`,
    `Area: (D²/8)(θ − sin θ) = (${v.D}²/8)(${g(r.a)} ${Math.sin(r.a) < 0 ? '+' : '−'} ${g(Math.abs(Math.sin(r.a)))}) = ${say(r.A)} m².`,
    `Wetted perimeter: Dθ/2 = ${g(r.Pw)} m. Hydraulic radius: ${g(r.A)}/${g(r.Pw)} = ${g(r.R)} m.`,
    `Q = AR<sup>2/3</sup>√S/n = ${g(r.A)}(${g(r.R)})<sup>2/3</sup>√${v.S}/${v.n} = ${say(r.Q)} m³/s.`,
    `Just full: A = ${g((Math.PI * v.D ** 2) / 4)} m² and R = D/4 = ${g(v.D / 4)} m give ${g(r.full)} m³/s. Share: ${g(r.Q)}/${g(r.full)} = ${say(r.share / 100)}, or ${say(r.share).split(' say ').pop()}%.`,
  ],

  refs: ['Open channel flow: Manning formula, circular section partly full'],

  // Hand-solved: θ = 3.96463; (3.96463 + 0.73321)/8 = 0.58723; R = 0.29623; Q = 1.2696; full 1.5164; 83.72%.
  reference_instance: { vars: { D: 1, y: 0.7, n: 0.013, S: 0.004 }, answers: ['0.587', '1.27', '83.7'] },

  status: 'verified',
  bank_version: null,
};
