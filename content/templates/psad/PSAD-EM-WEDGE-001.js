// PSAD-EM-WEDGE-001 — wedge under a load between guides: push to raise it, efficiency, pull to take the wedge out.
// Situation. Original scenario and wording (ROADMAP §3).
import { wedgeLift } from '../../../js/models/wedgeLift.js';
import { figWedgeLift } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-WEDGE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.friction',
  archetype: 'Wedge under a load between guides: push to raise it, efficiency, pull to take the wedge out',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    W: { min: 5, max: 60, step: 1, unit: 'kN' },
    a: { min: 4, max: 12, step: 1, unit: '°' },
    u: { min: 0.15, max: 0.4, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the wedge holds by itself with room to spare', test: (v) => 2 * Math.atan(v.u) >= 1.4 * v.a * Math.PI / 180 },
  ],

  stem: 'A machine base that weighs {W} kN must be raised a little to set its bolts. A steel wedge with an angle of {a}° is pushed in under it on a horizontal floor. Smooth guides keep the base from moving sideways. The coefficient of friction is {u} both between the wedge and the floor and between the wedge and the base. Neglect the weight of the wedge.',

  figure: figWedgeLift,
  model: wedgeLift,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal push on the wedge that starts to raise the base.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutFloorFriction', value: (v, r) => v.W * (r.P / v.W - v.u) },
        { name: 'leftOutFriction', value: (v, r) => v.W * Math.tan((v.a * Math.PI) / 180) },
        { name: 'doubledWedgeAngle', value: (v, r) => v.W * (Math.tan(((r.f + 2 * v.a) * Math.PI) / 180) + v.u) },
        { name: 'addedSlopeAgain', value: (v, r) => r.P + v.W * Math.tan((v.a * Math.PI) / 180) },
        { name: 'leftOutWedgeAngle', value: (v, r) => 2 * v.u * v.W },
        { name: 'leftOutUpperFriction', value: (v, r) => v.W * (Math.tan((v.a * Math.PI) / 180) + v.u) },
        { name: 'subtractedAngle', value: (v, r) => r.Q },
        { name: 'usedFloorFrictionOnly', value: (v, r) => v.u * v.W },
      ],
      valid: (x) => x > 0.3,
    },
    {
      ask: 'What percent of the work of the push goes into raising the base?',
      pick: 'eff', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutFloorFriction', value: (v, r) => (100 * Math.tan((v.a * Math.PI) / 180)) / (r.P / v.W - v.u) },
        { name: 'gaveLoss', value: (v, r) => 100 - r.eff },
        { name: 'leftOutWedgeAngle', value: (v, r) => (100 * Math.tan((v.a * Math.PI) / 180)) / (2 * v.u) },
        { name: 'tookHalf', value: (v, r) => r.eff / 2 },
        { name: 'usedAngleRatio', value: (v, r) => (100 * v.a) / (v.a + r.f) },
        { name: 'usedPullOut', value: (v, r) => (100 * Math.tan((v.a * Math.PI) / 180)) / (r.Q / v.W) },
      ],
      valid: (x) => x > 2 && x < 98,
    },
    {
      ask: 'Determine the horizontal pull that takes the wedge out while the base still rests on it.',
      pick: 'Q', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gavePush', value: (v, r) => r.P },
        { name: 'leftOutFloorFriction', value: (v, r) => v.W * Math.abs(r.Q / v.W - v.u) },
        { name: 'leftOutWedgeAngle', value: (v, r) => 2 * v.u * v.W },
        { name: 'usedFloorFrictionOnly', value: (v, r) => v.u * v.W },
        { name: 'subtractedSlopeOnly', value: (v, r) => v.W * (v.u - Math.tan((v.a * Math.PI) / 180)) },
        { name: 'subtractedLiftFromPush', value: (v, r) => r.P - v.W * Math.tan((v.a * Math.PI) / 180) },
      ],
      valid: (x) => x > 0.1,
    },
  ],

  solution: (v, r) => [
    `Friction angle: φ = arctan ${v.u} = ${g(r.f)}°.`,
    `The base presses on the wedge with a force whose vertical part is ${v.W} kN. While the wedge goes in, that force leans φ + ${v.a}° = ${g(r.f + v.a)}° from the vertical, so its horizontal part is ${v.W} tan ${g(r.f + v.a)}° = ${g(v.W * (r.P / v.W - v.u))} kN.`,
    `The floor adds friction of ${v.u}(${v.W}) = ${g(v.u * v.W)} kN. Push: ${say(r.P)} kN.`,
    `When the wedge moves 1 mm the base rises tan ${v.a}° = ${g(Math.tan((v.a * Math.PI) / 180))} mm. Efficiency: ${v.W}(${g(Math.tan((v.a * Math.PI) / 180))})/${g(r.P)} = ${g(r.eff / 100)}, or ${g(r.eff)}%, say ${formatSig(r.eff, 3)}%.`,
    `On the way out friction acts the other way: Q = ${v.W}[tan(${g(r.f)}° − ${v.a}°) + ${v.u}] = ${say(r.Q)} kN. The pull is needed because ${v.a}° is less than 2φ, so the wedge does not slip out by itself.`,
  ],

  refs: ['Engineering mechanics: wedge friction'],

  // Hand-solved: φ = 16.699°; 20(tan 24.699° + 0.3) = 15.2; 0.14054/0.75993 = 18.5%; 20(tan 8.699° + 0.3) = 9.06.
  reference_instance: { vars: { W: 20, a: 8, u: 0.3 }, answers: ['15.2', '18.5', '9.06'] },

  status: 'verified',
  bank_version: null,
};
