// PSAD-RC-DUCTILEBEAM-001 — ductility of a beam: neutral axis at nominal strength, curvature at yield, ratio of curvatures.
// Situation. Original scenario and wording (ROADMAP §3).
import { ductileBeam } from '../../../js/models/ductileBeam.js';
import { figDuctileBeam } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-DUCTILEBEAM-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Ductility of a beam: neutral axis at nominal strength, curvature at yield, ratio of curvatures',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 450, step: 50, unit: 'mm' },
    d: { min: 380, max: 720, step: 10, unit: 'mm' },
    q: { min: 3, max: 6, step: 1, unit: '' },
    z: { min: 16, max: 28, step: 4, unit: 'mm' },
    f: { min: 21, max: 27, step: 3, unit: 'MPa' },
    y: { min: 275, max: 415, step: 140, unit: 'MPa' },
  },
  constraints: [
    { rule: 'bars that can be bought', test: (v) => [16, 20, 28].includes(v.z) },
    { rule: 'a usual amount of steel', test: (v) => (v.q * Math.PI * v.z ** 2) / 4 / v.b / v.d >= 1.4 / v.y + 0.0005 && (v.q * Math.PI * v.z ** 2) / 4 / v.b / v.d <= 0.012 },
    { rule: 'the bars fit in one row', test: (v) => v.b >= 110 + (2 * v.q - 1) * v.z },
  ],

  stem: 'A rectangular concrete beam is {b} mm wide with an effective depth of {d} mm. It has {q} bars of {z} mm in tension and no other main bars. f′<sub>c</sub> = {f} MPa and f<sub>y</sub> = {y} MPa. Use NSCP 2015: E<sub>s</sub> = 200 000 MPa, E<sub>c</sub> = 4700√f′<sub>c</sub>, a crushing strain of 0.003 and β₁ = 0.85. When the bars just begin to yield, take the concrete in compression as elastic and neglect the concrete in tension.',

  figure: figDuctileBeam,
  model: ductileBeam,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the neutral axis at the nominal strength of the beam.',
      pick: 'c', unit: 'mm', sig: 3,
      distractors: [
        { name: 'stressBlock', value: (v, r) => r.a },
        { name: 'atYield', value: (v, r) => r.k },
        { name: 'betaTwice', value: (v, r) => r.a * 0.85 },
        { name: 'noBlockFactor', value: (v, r) => (r.A * v.y) / (v.f * v.b) },
        { name: 'noBeta', value: (v, r) => r.a / 0.85 / 0.85 },
        { name: 'strainFormula', value: (v, r) => (600 * v.d) / (600 + v.y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'Determine the curvature of the beam when the bars begin to yield, in radians per kilometer.',
      pick: 'Y', unit: 'rad/km', sig: 3,
      distractors: [
        { name: 'atStrength', value: (v, r) => r.U },
        { name: 'overDepth', value: (v, r) => (v.y / 200000 / v.d) * 1e6 },
        { name: 'strengthAxis', value: (v, r) => (v.y / 200000 / (v.d - r.c)) * 1e6 },
        { name: 'overAxis', value: (v, r) => (v.y / 200000 / r.k) * 1e6 },
        { name: 'crushing', value: (v, r) => (0.003 / r.k) * 1e6 },
        { name: 'withCrushing', value: (v, r) => ((v.y / 200000 + 0.003) / v.d) * 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
    {
      ask: 'Determine the ratio of the curvature at the nominal strength to the curvature at first yield.',
      pick: 'D', unit: '', sig: 3,
      distractors: [
        { name: 'overDepth', value: (v, r) => r.U / ((v.y / 200000 / v.d) * 1e6) },
        { name: 'stressBlock', value: (v, r) => (3000 / r.a) / r.Y },
        { name: 'steelStrains', value: (v, r) => (0.003 * (v.d - r.c)) / r.c / (v.y / 200000) },
        { name: 'axes', value: (v, r) => r.k / r.c },
        { name: 'strainRatio', value: (v, r) => 0.003 / (v.y / 200000) },
        { name: 'elasticAxis', value: (v, r) => ((3000 / r.k)) / r.Y },
        { name: 'half', value: (v, r) => r.D / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `A<sub>s</sub> = ${v.q}(π/4)(${v.z})² = ${g(r.A)} mm². a = ${g(r.A)}(${v.y})/[0.85(${v.f})(${v.b})] = ${g(r.a)} mm. c = a/0.85 = ${say(r.c)} mm.`,
    `n = 200 000/(4700√${v.f}) = ${g(r.n)}. Cracked section: ${v.b}(kd)²/2 = ${g(r.n)}(${g(r.A)})(${v.d} − kd) gives kd = ${g(r.k)} mm. The strain of the steel is ${v.y}/200 000 = ${g(v.y / 200000)}. Curvature: ${g(v.y / 200000)}/(${v.d} − ${g(r.k)}) = ${g(r.Y / 1e6)} per mm = ${say(r.Y)} rad/km.`,
    `At the nominal strength: 0.003/${g(r.c)} = ${g(r.U / 1e6)} per mm = ${g(r.U)} rad/km. Ratio: ${g(r.U)}/${g(r.Y)} = ${say(r.D)}. The beam bends this much more after its bars yield, so people see it sag before it fails. More steel makes this ratio smaller.`,
  ],

  refs: ['NSCP 2015 Section 422.2: strains and curvature of a beam'],

  // Hand-solved: 300 x 500, 4-20 mm, 27 and 415 MPa.
  reference_instance: { vars: { b: 300, d: 500, q: 4, z: 20, f: 27, y: 415 }, answers: ['89.1', '6.00', '5.61'] },

  status: 'verified',
  bank_version: null,
};
