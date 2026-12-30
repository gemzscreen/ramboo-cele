// PSAD-STEEL-BASEMOMENT-001 — column base plate with a large moment: eccentricity, length under pressure, pull in the anchor bolts.
// Situation. Original scenario and wording (ROADMAP §3).
import { baseMoment } from '../../../js/models/baseMoment.js';
import { figBaseMoment } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BASEMOMENT-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.beam-columns',
  archetype: 'Column base plate with a large moment: eccentricity, length under pressure, pull in the anchor bolts',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 150, max: 700, step: 10, unit: 'kN' },
    M: { min: 60, max: 260, step: 2, unit: 'kN·m' },
    N: { min: 400, max: 600, step: 20, unit: 'mm' },
    B: { min: 350, max: 500, step: 10, unit: 'mm' },
    p: { min: 10, max: 18, step: 0.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the bolts are needed', test: (v) => { let r; try { r = baseMoment(v); } catch { return false; } return r.e >= 0.55 * v.N && r.e <= 1.6 * v.N; } },
    { rule: 'a common length under pressure', test: (v) => { let r; try { r = baseMoment(v); } catch { return false; } return r.Y >= 0.12 * v.N && r.Y <= 0.45 * v.N; } },
    { rule: 'a pull worth checking', test: (v) => { let r; try { r = baseMoment(v); } catch { return false; } return r.T >= 60 && r.T <= 700; } },
  ],

  stem: 'A steel column brings a factored load of {P} kN and a factored moment of {M} kN·m to the center of its base plate. The plate is {N} mm long in the direction of the moment and {B} mm wide. The anchor bolts on the tension side stand 50 mm from the edge of the plate. Take the pressure on the concrete as {p} MPa, spread evenly over a strip along the other edge and over the whole width.',

  figure: figBaseMoment,
  model: baseMoment,
  live: null,

  items: [
    {
      ask: 'What is the eccentricity of the load?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'halved', value: (v, r) => r.e / 2 },
        { name: 'fromTheEdge', value: (v, r) => r.e - v.N / 2 },
        { name: 'fromTheBolts', value: (v, r) => r.e + v.N / 2 - 50 },
        { name: 'inverted', value: (v, r) => (1000 * v.P) / v.M },
        { name: 'sixthOfPlate', value: (v, r) => v.N / 6 },
        { name: 'doubled', value: (v, r) => 2 * r.e },
        { name: 'armOfBolts', value: (v, r) => (1000 * v.M) / v.P / 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'How long is the strip that presses on the concrete?',
      pick: 'Y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noBolts', value: (v, r) => (1000 * v.P) / (v.p * v.B) },
        { name: 'linearPressure', value: (v, r) => v.N / 2 + r.e / 6 },
        { name: 'otherRoot', value: (v, r) => 2 * r.s - r.Y },
        { name: 'armNotShortened', value: (v, r) => (1000 * v.P * (r.e + r.f)) / (v.p * v.B * r.s) },
        { name: 'twice', value: (v, r) => 2 * r.Y },
        { name: 'half', value: (v, r) => r.Y / 2 },
        { name: 'noTwo', value: (v, r) => r.s - Math.sqrt(r.s * r.s - (1000 * v.P * (r.e + r.f)) / (v.p * v.B)) },
        { name: 'fullEdge', value: (v, r) => v.N - 2 * r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
    {
      ask: 'What pull do the anchor bolts on the tension side take, all together?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'pressureForce', value: (v, r) => (v.p * v.B * r.Y) / 1000 },
        { name: 'added', value: (v, r) => (v.p * v.B * r.Y) / 1000 + v.P },
        { name: 'momentOverArm', value: (v, r) => (1000 * v.M) / (v.N - 100) },
        { name: 'momentOverLever', value: (v, r) => (1000 * v.M) / (r.s - r.Y / 2) },
        { name: 'oneOfTwo', value: (v, r) => r.T / 2 },
        { name: 'lessHalfLoad', value: (v, r) => (v.p * v.B * r.Y) / 1000 - v.P / 2 },
        { name: 'momentLessLoad', value: (v, r) => (1000 * v.M) / (v.N - 100) - v.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `e = M/P = ${1000 * v.M}/${v.P} = ${say(r.e)} mm. The load acts ${g(r.e - v.N / 2)} mm outside the plate, so pressure alone cannot balance it, and the bolts must pull.`,
    `The bolts are ${g(r.f)} mm from the center. The concrete pushes with ${g((v.p * v.B) / 1000)} kN on each millimeter of Y. Moments about the bolts: ${v.P}(${g(r.e)} + ${g(r.f)}) = ${g((v.p * v.B) / 1000)}Y(${g(r.s)} − Y/2). The smaller root is Y = ${g(r.s)} − √[${g(r.s)}² − 2(${v.P})(${g(r.e + r.f)})/${g((v.p * v.B) / 1000)}] = ${say(r.Y)} mm.`,
    `Vertical forces: T = ${g((v.p * v.B) / 1000)}(${g(r.Y)}) − ${v.P} = ${say(r.T)} kN. The plate must also be thick enough to bend over the strip and beside the bolts.`,
  ],

  refs: ['Steel design: column base plates with large moments'],

  // Hand-solved: e = 400; f = 200; s = 450; 202 500 - 100 000 = 102 500, root 320.1562; Y = 129.8438; 4.8(129.8438) - 400 = 223.250.
  reference_instance: { vars: { P: 400, M: 160, N: 500, B: 400, p: 12 }, answers: ['400', '130', '223'] },

  status: 'verified',
  bank_version: null,
};
