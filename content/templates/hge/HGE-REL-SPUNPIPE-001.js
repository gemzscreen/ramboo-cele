// HGE-REL-SPUNPIPE-001 — concrete pipe spun in a steel form: acceleration at the form, pressure of the fresh concrete, stress in the form.
// Situation. Original scenario and wording (ROADMAP §3).
import { spunPipe } from '../../../js/models/spunPipe.js';
import { figSpunPipe } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-SPUNPIPE-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.rotation-vessels',
  archetype: 'Concrete pipe spun in a steel form: acceleration at the form, pressure of the fresh concrete, stress in the form',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 300, max: 1000, step: 50, unit: 'mm' },
    t: { min: 40, max: 100, step: 5, unit: 'mm' },
    n: { min: 250, max: 700, step: 10, unit: 'rpm' },
    s: { min: 5, max: 12, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'a common wall', test: (v) => v.t >= 0.08 * v.D && v.t <= 0.16 * v.D },
    { rule: 'a speed that is used', test: (v) => { let r; try { r = spunPipe(v); } catch { return false; } return r.a >= 30 && r.a <= 130; } },
  ],

  stem: 'A concrete pipe is made in a round steel form that lies level and turns at {n} rpm about its axis. The form has an inside diameter of {D} mm and is {s} mm thick. The fresh concrete spreads in an even layer {t} mm thick on its inside. Treat the concrete as a liquid with a density of 2400 kg/m³, and neglect gravity in parts (b) and (c).',

  figure: figSpunPipe,
  model: spunPipe,
  live: null,

  items: [
    {
      ask: 'How many times the acceleration of gravity is the acceleration at the inside face of the form?',
      pick: 'a', unit: '', sig: 3,
      distractors: [
        { name: 'diameterForRadius', value: (v, r) => 2 * r.a },
        { name: 'atInnerFace', value: (v, r) => (r.w * r.w * (v.D / 2 - v.t)) / 9810 },
        { name: 'gravityLeftOut', value: (v, r) => (r.w * r.w * v.D) / 2000 },
        { name: 'atMiddle', value: (v, r) => (r.w * r.w * (v.D / 2 - v.t / 2)) / 9810 },
        { name: 'half', value: (v, r) => r.a / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'What pressure does the concrete put on the form?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'water', value: (v, r) => r.p / 2.4 },
        { name: 'solidPipe', value: (v, r) => (2.4 * r.w * r.w * (v.D / 2000) ** 2) / 2 },
        { name: 'halfLeftOut', value: (v, r) => 2 * r.p },
        { name: 'accelerationAtForm', value: (v, r) => (2.4 * r.w * r.w * (v.D / 2000) * v.t) / 1000 },
        { name: 'accelerationAtInnerFace', value: (v, r) => (2.4 * r.w * r.w * (v.D / 2000 - v.t / 1000) * v.t) / 1000 },
        { name: 'stillConcrete', value: (v, r) => (23.544 * v.t) / 1000 },
        { name: 'squareOfDifference', value: (v, r) => (2.4 * r.w * r.w * (v.t / 1000) ** 2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'What stress around the form does this pressure cause in the steel?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'diameterForRadius', value: (v, r) => 2 * r.f },
        { name: 'halfRadius', value: (v, r) => r.f / 2 },
        { name: 'innerRadius', value: (v, r) => (r.p * (v.D / 2 - v.t)) / (1000 * v.s) },
        { name: 'wallOfPipe', value: (v, r) => (r.p * v.D) / (2000 * v.t) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.f },
        { name: 'quarter', value: (v, r) => r.f / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `ω = ${v.n}(2π)/60 = ${g(r.w)} rad/s. The acceleration at the form is ω²R = ${g(r.w)}²(${v.D / 2000}) = ${g((r.w * r.w * v.D) / 2000)} m/s², which is ${say(r.a)} times 9.81 m/s².`,
    `The concrete reaches from r = ${v.D / 2 - v.t} mm to R = ${v.D / 2} mm. p = ρω²(R² − r²)/2 = 2.4(${g(r.w)})²(${g((v.D / 2000) ** 2)} − ${g((v.D / 2000 - v.t / 1000) ** 2)})/2 = ${say(r.p)} kPa.`,
    `The form works like a thin ring: f = pR/s = ${g(r.p)}(${v.D / 2})/${v.s} = ${g((r.p * v.D) / (2 * v.s))} kPa = ${say(r.f)} MPa. The turning steel also pulls on itself, and this must be added in a full check. The pressure drives water out toward the inside, so spun concrete becomes dense and strong.`,
  ],

  refs: ['Fluid mechanics: liquids in rotation'],

  // Hand-solved: 52.35988 rad/s: 1096.62/9.81 = 111.786; 1.2(2741.557)(0.0511) = 168.112; x 0.4/8 = 8.40561.
  reference_instance: { vars: { D: 800, t: 70, n: 500, s: 8 }, answers: ['112', '168', '8.41'] },

  status: 'verified',
  bank_version: null,
};
