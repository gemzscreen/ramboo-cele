// PSAD-RC-STAIR-001 — concrete stair: dead load on the horizontal area, factored moment, steel for one meter of width.
// Situation. Original scenario and wording (ROADMAP §3).
import { stairSlab } from '../../../js/models/stairSlab.js';
import { figStairSlab } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-STAIR-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Concrete stair: dead load on the horizontal area, factored moment, steel for one meter of width',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 150, max: 180, step: 5, unit: 'mm' },
    T: { min: 260, max: 300, step: 10, unit: 'mm' },
    t: { min: 130, max: 200, step: 10, unit: 'mm' },
    d: { min: 104, max: 174, step: 10, unit: 'mm' },
    L: { min: 2.6, max: 4, step: 0.1, unit: 'm' },
    f: { min: 0.8, max: 1.4, step: 0.1, unit: 'kN/m²' },
    q: { min: 1.9, max: 4.8, step: 2.9, unit: 'kN/m²' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
    fy: { min: 420, max: 420, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the bars have a clear cover of 20 mm', test: (v) => v.d === v.t - 26 },
    { rule: 'a common step', test: (v) => 2 * v.R + v.T >= 580 && 2 * v.R + v.T <= 640 },
    { rule: 'the slab is as thick as the code asks for this span', test: (v) => v.t >= 50 * v.L && v.t <= 50 * v.L + 15 },
    { rule: 'the strength governs the steel', test: (v) => { let r; try { r = stairSlab(v); } catch { return false; } return r.As >= 1.05 * r.Am && r.rho <= 0.012; } },
  ],

  stem: 'A concrete stair has a horizontal span of {L} m and acts as a simple beam between two landing beams. The steps run over the whole span. Its risers are {R} mm and its treads {T} mm. The sloping slab under the steps is {t} mm thick, measured square to the slope, with d = {d} mm. The finish weighs {f} kN and the live load is {q} kN per square meter of horizontal area. Concrete weighs 24 kN/m³, f′<sub>c</sub> = {fc} MPa and f<sub>y</sub> = {fy} MPa. Use U = 1.2D + 1.6L and φ = 0.90.',

  figure: figStairSlab,
  model: stairSlab,
  live: null,

  items: [
    {
      ask: 'Determine the total dead load per square meter of horizontal area.',
      pick: 'D', unit: 'kN/m²', sig: 3,
      distractors: [
        { name: 'leftOutSlope', value: (v, r) => r.D - (24 * v.t * (r.c - 1)) / 1000 },
        { name: 'leftOutSteps', value: (v, r) => r.D - 0.012 * v.R },
        { name: 'fullRisers', value: (v, r) => r.D + 0.012 * v.R },
        { name: 'leftOutFinish', value: (v, r) => r.D - v.f },
        { name: 'slabOnly', value: (v, r) => (24 * v.t * r.c) / 1000 },
        { name: 'slopeOnAll', value: (v, r) => r.D * r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
    {
      ask: 'Determine the factored moment at midspan for a strip 1 m wide.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'service', value: (v, r) => ((r.D + v.q) * v.L * v.L) / 8 },
        { name: 'fixedEnds', value: (v, r) => (r.wu * v.L * v.L) / 12 },
        { name: 'alongSlope', value: (v, r) => (r.wu * (v.L * r.c) ** 2) / 8 },
        { name: 'tenth', value: (v, r) => (r.wu * v.L * v.L) / 10 },
        { name: 'deadOnly', value: (v, r) => (1.2 * r.D * v.L * v.L) / 8 },
        { name: 'swapped', value: (v, r) => ((1.6 * r.D + 1.2 * v.q) * v.L * v.L) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mu) >= 0.03 * r.Mu,
    },
    {
      ask: 'Determine the steel area needed at midspan for this strip.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => 0.9 * r.As },
        { name: 'fullDepthArm', value: (v, r) => (1e6 * r.Mu) / (0.9 * v.fy * v.d) },
        { name: 'leastSteel', value: (v, r) => r.Am },
        { name: 'wholeThickness', value: (v, r) => (1e6 * r.Mu) / (0.9 * v.fy * 0.95 * v.t) },
        { name: 'service', value: (v, r) => (r.As * (r.D + v.q)) / r.wu },
        { name: 'smallArm', value: (v, r) => (1e6 * r.Mu) / (0.9 * v.fy * 0.8 * v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
  ],

  solution: (v, r) => [
    `Along the slope the slab is longer than its horizontal length by a factor of √(${v.R}² + ${v.T}²)/${v.T} = ${g(r.c)}. Slab: 24(${v.t / 1000})(${g(r.c)}) = ${g(0.024 * v.t * r.c)}. The steps are triangles, so on average they are half a riser high: 24(${v.R / 1000})/2 = ${g(0.012 * v.R)}. Finish: ${v.f}. Together ${say(r.D)} kN/m².`,
    `w<sub>u</sub> = 1.2(${g(r.D)}) + 1.6(${v.q}) = ${g(r.wu)} kN/m. The loads are vertical and given per horizontal area, so the horizontal span counts: M<sub>u</sub> = ${g(r.wu)}(${v.L})²/8 = ${say(r.Mu)} kN·m.`,
    `R<sub>n</sub> = M<sub>u</sub>/(φbd²) = ${g((1e6 * r.Mu) / (900 * v.d * v.d))} MPa. ρ = (0.85f′<sub>c</sub>/f<sub>y</sub>)[1 − √(1 − 2R<sub>n</sub>/(0.85f′<sub>c</sub>))] = ${g(r.rho)}. A<sub>s</sub> = ${g(r.rho)}(1000)(${v.d}) = ${say(r.As)} mm², more than the least steel of 0.0018(1000)(${v.t}) = ${g(r.Am)} mm². The slab is at least L/20 = ${g(50 * v.L)} mm thick, as the code asks when the deflection is not computed.`,
  ],

  refs: ['NSCP 2015, Section 405.3 (load combinations)', 'NSCP 2015, Section 422 (flexural strength), Section 421.2 (φ)', 'NSCP 2015, Section 407.3.1 (least thickness of one-way slabs)', 'NSCP 2015, Section 407.6 (least reinforcement)'],

  // Hand-solved: 6; 24; 1112.
  reference_instance: { vars: { R: 170, T: 280, t: 160, d: 134, L: 3.2, f: 1, q: 4.8, fc: 21, fy: 420 }, answers: ['7.53', '21.4', '439'] },

  status: 'verified',
  bank_version: null,
};
