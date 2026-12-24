// HGE-LEP-STRIPS-001 — wall with steel strips in the fill: pull in a strip, safety against yielding and against pulling out.
// Situation. Original scenario and wording (ROADMAP §3).
import { stripWall } from '../../../js/models/stripWall.js';
import { figStripWall } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-STRIPS-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Wall with steel strips in the fill: pull in a strip, safety against yielding and against pulling out',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 5, max: 9, step: 0.5, unit: 'm' },
    z: { min: 3, max: 7, step: 0.5, unit: 'm' },
    sv: { min: 0.5, max: 0.75, step: 0.25, unit: 'm' },
    sh: { min: 0.5, max: 1, step: 0.25, unit: 'm' },
    L: { min: 5, max: 9, step: 0.5, unit: 'm' },
    g: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 30, max: 36, step: 1, unit: '°' },
    a: { min: 20, max: 26, step: 1, unit: '°' },
    w: { min: 60, max: 120, step: 10, unit: 'mm' },
    t: { min: 4, max: 6, step: 1, unit: 'mm' },
    fy: { min: 240, max: 240, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the strip lies above the foot and is long enough', test: (v) => v.H - v.z >= 1 && v.L >= 0.7 * v.H && v.L <= 1.1 * v.H },
    { rule: 'the strip holds with a safety of 1.5 to 4', test: (v) => { let r; try { r = stripWall(v); } catch { return false; } return r.Fp >= 1.5 && r.Fp <= 4 && r.Fb >= 2 && r.Fb <= 12; } },
  ],

  stem: 'A wall {H} m high has thin concrete panels tied to level steel strips in the dry sand behind them. The sand weighs {g} kN/m³ and has a friction angle of {q}°. The strips are {L} m long, {w} mm wide and {t} mm thick, with f<sub>y</sub> = {fy} MPa. The top of the sand is level and carries no load. The strips are {sv} m apart up the wall and {sh} m apart along it. The friction angle between sand and steel is {a}°. Look at a strip {z} m below the top. Use the active pressure of Rankine and the active wedge that starts at the foot of the wall.',

  figure: figStripWall,
  model: stripWall,
  live: null,

  items: [
    {
      ask: 'Determine the pull in this strip.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'perMeter', value: (v, r) => r.T / v.sh },
        { name: 'atRest', value: (v, r) => (1 - Math.sin((v.q * Math.PI) / 180)) * v.g * v.z * v.sv * v.sh },
        { name: 'leftOutKa', value: (v, r) => v.g * v.z * v.sv * v.sh },
        { name: 'atTheFoot', value: (v, r) => r.Ka * v.g * v.H * v.sv * v.sh },
        { name: 'halfPressure', value: (v, r) => r.T / 2 },
        { name: 'passive', value: (v, r) => (v.g * v.z * v.sv * v.sh) / r.Ka },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the factor of safety of the strip against yielding.',
      pick: 'Fb', unit: '', sig: 3,
      distractors: [
        { name: 'withThePhi', value: (v, r) => 0.9 * r.Fb },
        { name: 'atTheFoot', value: (v, r) => (r.Fb * v.z) / v.H },
        { name: 'halfWidth', value: (v, r) => r.Fb / 2 },
        { name: 'allowableStress', value: (v, r) => 0.6 * r.Fb },
        { name: 'perMeter', value: (v, r) => r.Fb * v.sh },
        { name: 'doubled', value: (v, r) => 2 * r.Fb },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fb) >= 0.03 * r.Fb,
    },
    {
      ask: 'Determine the factor of safety of the strip against being pulled out.',
      pick: 'Fp', unit: '', sig: 3,
      distractors: [
        { name: 'wholeLength', value: (v, r) => (r.Fp * v.L) / r.le },
        { name: 'oneFace', value: (v, r) => r.Fp / 2 },
        { name: 'sandFriction', value: (v, r) => (r.Fp * Math.tan((v.q * Math.PI) / 180)) / Math.tan((v.a * Math.PI) / 180) },
        { name: 'insideWedge', value: (v, r) => (r.Fp * (v.L - r.le)) / r.le },
        { name: 'wedgeFromSlope45', value: (v, r) => (r.Fp * Math.max(v.L - (v.H - v.z), 0.2)) / r.le },
        { name: 'withKa', value: (v, r) => r.Fp * r.Ka },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fp) >= 0.03 * r.Fp,
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.q}°/2) = ${g(r.Ka)}. Each strip holds a panel area of ${v.sv} by ${v.sh} m: T = ${g(r.Ka)}(${v.g})(${v.z})(${v.sv})(${v.sh}) = ${say(r.T)} kN.`,
    `Yielding: ${v.w}(${v.t})(${v.fy})/1000 = ${g((v.w * v.t * v.fy) / 1000)} kN. ${g((v.w * v.t * v.fy) / 1000)}/${g(r.T)} = ${say(r.Fb)}. A designer also takes off the steel that rust will eat.`,
    `Only the part behind the wedge holds: ℓ<sub>e</sub> = ${v.L} − (${v.H} − ${v.z})tan(45° − ${v.q}°/2) = ${g(r.le)} m. Friction acts on two faces: 2(${v.w / 1000})(${g(r.le)})(${v.g})(${v.z})tan ${v.a}° = ${g(r.Tp)} kN. ${g(r.Tp)}/${g(r.T)} = ${say(r.Fp)}. A deeper strip has a larger pull but also more grip.`,
  ],

  refs: ['Geotechnical: reinforced earth walls'],

  // Hand-solved: 12; 7.5; 1.26.
  reference_instance: { vars: { H: 6, z: 4, sv: 0.5, sh: 1, L: 6, g: 18, q: 30, a: 20, w: 80, t: 5, fy: 240 }, answers: ['12.0', '8.00', '1.69'] },

  status: 'verified',
  bank_version: null,
};
