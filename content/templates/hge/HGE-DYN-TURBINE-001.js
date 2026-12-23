// HGE-DYN-TURBINE-001 — turbine with a long penstock: head lost, output, discharge for the most power.
// Situation. Original scenario and wording (ROADMAP §3).
import { turbinePower } from '../../../js/models/turbinePower.js';
import { figTurbine } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-TURBINE-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.pumps-turbines',
  archetype: 'Turbine with a long penstock: head lost, output, discharge for the most power',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 40, max: 90, step: 5, unit: 'm' },
    D: { min: 600, max: 1000, step: 50, unit: 'mm' },
    L: { min: 300, max: 800, step: 50, unit: 'm' },
    f: { min: 0.016, max: 0.024, step: 0.002, unit: '' },
    Q: { min: 0.8, max: 2, step: 0.1, unit: 'm³/s' },
    eff: { min: 80, max: 90, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'friction takes 4.5 to 20% of the head', test: (v) => { let r; try { r = turbinePower(v); } catch { return false; } return r.hf >= 0.045 * v.H && r.hf <= 0.2 * v.H; } },
  ],

  stem: 'A small hydroelectric plant uses a gross head of {H} m between the reservoir and the tailwater. The penstock is {L} m long and {D} mm in diameter, with a Darcy friction factor of {f}. The turbine has an efficiency of {eff}% and takes {Q} m³/s of fresh water. Count only the friction in the penstock, and take the friction factor as constant.',

  figure: figTurbine,
  model: turbinePower,
  live: null,

  items: [
    {
      ask: 'Determine the head lost in the penstock.',
      pick: 'hf', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.hf },
        { name: 'usedFanning', value: (v, r) => 4 * r.hf },
        { name: 'usedRadius', value: (v, r) => r.hf / 2 },
        { name: 'leftOutFriction', value: (v, r) => r.V ** 2 / 19.62 },
      ],
    },
    {
      ask: 'Determine the power output of the turbine.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'usedGrossHead', value: (v, r) => (9.81 * v.Q * v.H * v.eff) / 100 },
        { name: 'leftOutEfficiency', value: (v, r) => (100 * r.P) / v.eff },
        { name: 'dividedByEfficiency', value: (v, r) => (1e4 * r.P) / v.eff ** 2 },
        { name: 'addedLoss', value: (v, r) => (9.81 * v.Q * (v.H + r.hf) * v.eff) / 100 },
        { name: 'usedLostHead', value: (v, r) => (9.81 * v.Q * r.hf * v.eff) / 100 },
      ],
    },
    {
      ask: 'With the same penstock, what discharge brings the most power to the turbine?',
      pick: 'Qm', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedHalfTheHead', value: (v, r) => v.Q * Math.sqrt(v.H / 2 / r.hf) },
        { name: 'usedAllTheHead', value: (v, r) => v.Q * Math.sqrt(v.H / r.hf) },
        { name: 'usedTwoThirds', value: (v, r) => v.Q * Math.sqrt((2 * v.H) / 3 / r.hf) },
        { name: 'leftOutRoot', value: (v, r) => (v.Q * v.H) / 3 / r.hf },
        { name: 'keptDischarge', value: (v, r) => v.Q },
      ],
    },
  ],

  solution: (v, r) => [
    `V = ${v.Q}/[(π/4)(${v.D / 1000})²] = ${g(r.V)} m/s.`,
    `h<sub>f</sub> = (fL/D)V²/(2g) = ${v.f}(${v.L}/${v.D / 1000})(${g(r.V)})²/19.62 = ${say(r.hf)} m.`,
    `Output: ηγQ(H − h<sub>f</sub>) = ${v.eff / 100}(9.81)(${v.Q})(${v.H} − ${g(r.hf)}) = ${say(r.P)} kW.`,
    `The loss grows with the square of the discharge: h<sub>f</sub> = kQ². The power in the water is γQ(H − kQ²), and it is largest when H − 3kQ² = 0, that is when h<sub>f</sub> = H/3 = ${g(v.H / 3)} m.`,
    `Q = ${v.Q}√(${g(v.H / 3)}/${g(r.hf)}) = ${say(r.Qm)} m³/s. A third of the head would then be wasted, so plants run well below this.`,
  ],

  refs: ['Darcy-Weisbach equation', 'Power of a turbine: P = ηγQH'],

  // Hand-solved: V 2.5863; 10(0.34092) = 3.4092; 9.81(1.3)(56.591)(0.85) = 613.4; 1.3√(20/3.4092) = 3.149.
  reference_instance: { vars: { H: 60, D: 800, L: 400, f: 0.02, Q: 1.3, eff: 85 }, answers: ['3.41', '613', '3.15'] },

  status: 'verified',
  bank_version: null,
};
