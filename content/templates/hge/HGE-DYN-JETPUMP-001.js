// HGE-DYN-JETPUMP-001 — water jet that drags water along in a pipe: speed after mixing, rise of pressure, power lost.
// Situation. Original scenario and wording (ROADMAP §3).
import { jetPump } from '../../../js/models/jetPump.js';
import { figJetPump } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-JETPUMP-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Water jet that drags water along in a pipe: speed after mixing, rise of pressure, power lost',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 100, max: 200, step: 10, unit: 'mm' },
    d: { min: 30, max: 80, step: 5, unit: 'mm' },
    V1: { min: 12, max: 30, step: 1, unit: 'm/s' },
    V2: { min: 1, max: 4, step: 0.5, unit: 'm/s' },
  },
  constraints: [
    { rule: 'the jet takes 8 to 25% of the pipe', test: (v) => v.d >= 0.28 * v.D && v.d <= 0.5 * v.D },
    { rule: 'the pressure rises by 10 to 100 kPa', test: (v) => { let r; try { r = jetPump(v); } catch { return false; } return r.dp >= 10 && r.dp <= 100; } },
  ],

  stem: 'A jet pump has no moving parts. In a straight, level pipe with an inside diameter of {D} mm, a jet of water {d} mm in diameter shoots along the middle at {V1} m/s. The water that fills the rest of the pipe moves along at {V2} m/s, and the pressure is the same over this whole section. Farther on, all the water has mixed and moves at one speed. Leave out the thickness of the nozzle and the friction at the wall. The density is 1000 kg/m³.',

  figure: figJetPump,
  model: jetPump,
  live: null,

  items: [
    {
      ask: 'What is the speed after mixing?',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'mean', value: (v, r) => (v.V1 + v.V2) / 2 },
        { name: 'byDiameters', value: (v, r) => (v.d * v.V1 + (v.D - v.d) * v.V2) / v.D },
        { name: 'jetOnly', value: (v, r) => r.a * v.V1 },
        { name: 'noAreaTaken', value: (v, r) => r.a * v.V1 + v.V2 },
        { name: 'rootMeanSquare', value: (v, r) => Math.sqrt(r.a * v.V1 ** 2 + (1 - r.a) * v.V2 ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'By how much does the pressure rise while the water mixes?',
      pick: 'dp', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'bernoulli', value: (v, r) => (r.a * v.V1 ** 2 + (1 - r.a) * v.V2 ** 2 - r.V ** 2) / 2 },
        { name: 'jetOnly', value: (v, r) => r.a * v.V1 ** 2 },
        { name: 'leftOutOuter', value: (v, r) => Math.abs(r.a * v.V1 ** 2 - r.V ** 2) },
        { name: 'jetToMixed', value: (v, r) => (v.V1 ** 2 - r.V ** 2) / 2 },
        { name: 'speedDifference', value: (v, r) => r.a * (v.V1 - v.V2) ** 2 },
        { name: 'added', value: (v, r) => r.dp + r.V ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dp) >= 0.03 * r.dp,
    },
    {
      ask: 'How much power is lost in the mixing?',
      pick: 'W', unit: 'kW', sig: 3,
      distractors: [
        { name: 'jetPower', value: (v, r) => ((Math.PI * v.d * v.d) / 4e6) * v.V1 ** 3 / 2 },
        { name: 'leftOutPressure', value: (v, r) => r.W + r.Q * r.dp },
        { name: 'pressureOnly', value: (v, r) => r.Q * r.dp },
        { name: 'halfOnly', value: (v, r) => r.W / 2 },
        { name: 'mixedPower', value: (v, r) => (r.Q * r.V ** 2) / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `The jet fills (${v.d}/${v.D})² = ${g(r.a)} of the section. V = ${g(r.a)}(${v.V1}) + ${g(1 - r.a)}(${v.V2}) = ${say(r.V)} m/s.`,
    `No wall pushes along the pipe, so momentum gives the pressure: Δp = ρ[aV₁² + (1 − a)V₂² − V²] = ${g(r.a)}(${v.V1})² + ${g(1 - r.a)}(${v.V2})² − ${g(r.V)}² = ${say(r.dp)} kPa, with ρ = 1 t/m³. Bernoulli’s equation cannot be used, because the mixing loses energy.`,
    `Pipe area ${g((Math.PI * v.D * v.D) / 4e6)} m². Kinetic power before: ½(${g((Math.PI * v.D * v.D) / 4e6)})[${g(r.a)}(${v.V1})³ + ${g(1 - r.a)}(${v.V2})³] = ${g((r.Q / r.V) * (r.a * v.V1 ** 3 + (1 - r.a) * v.V2 ** 3) / 2)} kW. After: Q(Δp + ½V²) = ${g(r.Q)}(${g(r.dp)} + ${g(r.V ** 2 / 2)}) = ${g(r.Q * (r.dp + r.V ** 2 / 2))} kW, with the pressure in kPa. Lost: ${say(r.W)} kW. Jet pumps waste much power, but they have no moving parts that sand could damage.`,
  ],

  refs: ['Hydrodynamics: momentum equation, jet pumps'],

  // Hand-solved: 8; 48; 3.02.
  reference_instance: { vars: { D: 100, d: 50, V1: 20, V2: 4 }, answers: ['8.00', '48.0', '3.02'] },

  status: 'verified',
  bank_version: null,
};
