// MSTE-HWY-STONEDITCH-001 — roadside ditch lined with stone: largest flow before the stone moves.
// Single item. Original scenario and wording (ROADMAP §3).
import { stoneDitch } from '../../../js/models/stoneDitch.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-STONEDITCH-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.highway-drainage',
  archetype: 'Roadside ditch lined with stone: largest flow before the stone moves',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 30, max: 110, step: 5, unit: 'Pa' },
    S: { min: 1, max: 5, step: 0.5, unit: '%' },
    z: { min: 2, max: 4, step: 0.5, unit: '' },
    n: { min: 0.03, max: 0.045, step: 0.005, unit: '' },
  },
  constraints: [
    { rule: 'larger stone is rougher', test: (v) => v.s <= 45 || v.n >= 0.035 },
    { rule: 'a ditch of common depth', test: (v) => { let r; try { r = stoneDitch(v); } catch { return false; } return r.y >= 0.15 && r.y <= 0.6; } },
  ],

  stem: 'A roadside ditch has a V shape. Both sides slope {z} horizontal to 1 vertical. The ditch falls {S}% along the road and is lined with loose stone, with Manning’s n = {n}. The stone stays in place while the shear stress at the deepest point, γyS, is not more than {s} Pa. Here y is the depth and γ = 9.81 kN/m³.',

  figure: null,
  model: stoneDitch,
  live: null,

  items: [
    {
      ask: 'What is the largest uniform flow for which the stone stays in place?',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'oneSide', value: (v, r) => r.Q / 2 },
        { name: 'depthForRadius', value: (v, r) => (r.A * r.y ** (2 / 3) * Math.sqrt(v.S / 100)) / v.n },
        { name: 'radiusLimited', value: (v, r) => r.Q * (r.y / r.R) ** (8 / 3) },
        { name: 'widthOfWater', value: (v, r) => r.Q * (r.P / (2 * v.z * r.y)) ** (2 / 3) },
        { name: 'speedOnly', value: (v, r) => r.Q / r.A },
        { name: 'squareChannel', value: (v, r) => (r.y * r.y * (r.y / 3) ** (2 / 3) * Math.sqrt(v.S / 100)) / v.n },
        { name: 'halfRadius', value: (v, r) => r.Q * 2 ** (-2 / 3) },
        { name: 'rootOfRadius', value: (v, r) => (r.A * Math.sqrt(r.R) * Math.sqrt(v.S / 100)) / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `The allowed depth is y = ${v.s}/[9810(${v.S / 100})] = ${g(r.y)} m. A = zy² = ${v.z}(${g(r.y)})² = ${g(r.A)} m², P = 2y√(1 + z²) = ${g(r.P)} m and R = ${g(r.R)} m. Q = (1/${v.n})(${g(r.A)})(${g(r.R)})<sup>2/3</sup>(${v.S / 100})<sup>1/2</sup> = ${say(r.Q)} m³/s. If the road brings more water, the ditch needs larger stone, flatter sides or an outlet that comes earlier.`,
  ],

  refs: ['Highway drainage: allowable shear stress of a lining'],

  // Hand-solved: 60 Pa, 2%, 3 to 1, 0.035: 0.305810 m; 0.280560 m^2; 1.934115 m; 0.145058; 0.31297.
  reference_instance: { vars: { s: 60, S: 2, z: 3, n: 0.035 }, answers: ['0.313'] },

  status: 'verified',
  bank_version: null,
};
