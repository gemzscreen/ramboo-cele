// PSAD-SOM-OVERHANGTIP-001 — beam with a loaded overhang: rise of the span, drop of the free end, load that brings it back.
// Situation. Original scenario and wording (ROADMAP §3).
import { overhangTip } from '../../../js/models/overhangTip.js';
import { figOverhangTip } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-OVERHANGTIP-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'Beam with a loaded overhang: rise of the span, drop of the free end, load that brings it back',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 4, max: 9, step: 0.5, unit: 'm' },
    a: { min: 1.2, max: 3, step: 0.1, unit: 'm' },
    P: { min: 15, max: 80, step: 5, unit: 'kN' },
    I: { min: 60, max: 400, step: 10, unit: '× 10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'the overhang is shorter than half the span', test: (v) => v.a >= 0.2 * v.L && v.a <= 0.45 * v.L },
    { rule: 'deflections that can be seen', test: (v) => { let r; try { r = overhangTip(v); } catch { return false; } return r.t >= 5 && r.t <= 40 && r.u >= 2; } },
  ],

  stem: 'A steel beam of constant section rests on supports A and B, {L} m apart, and overhangs B by {a} m. The supports can also hold the beam down. A load of {P} kN hangs at the free end C. E = 200 GPa and I = {I} × 10⁶ mm⁴. Neglect the weight of the beam.',

  figure: figOverhangTip,
  model: overhangTip,
  live: null,

  items: [
    {
      ask: 'How far does the beam rise at most between A and B?',
      pick: 'u', unit: 'mm', sig: 3,
      distractors: [
        { name: 'atMiddle', value: (v, r) => (r.u * 9 * Math.sqrt(3)) / 16 },
        { name: 'fixedEnd', value: (v, r) => r.u / 2 },
        { name: 'overhangAsCantilever', value: (v, r) => (1000 * v.P * v.a ** 3) / (600 * v.I) },
        { name: 'sixteenthTwice', value: (v, r) => (r.u * 9 * Math.sqrt(3)) / 8 },
        { name: 'eighth', value: (v, r) => (r.u * 9 * Math.sqrt(3)) / 12 },
        { name: 'freeEnd', value: (v, r) => r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.03 * r.u,
    },
    {
      ask: 'How far does the free end C go down?',
      pick: 't', unit: 'mm', sig: 3,
      distractors: [
        { name: 'cantilever', value: (v, r) => (r.t * v.a) / (v.L + v.a) },
        { name: 'slopeOnly', value: (v, r) => (r.t * v.L) / (v.L + v.a) },
        { name: 'half', value: (v, r) => r.t / 2 },
        { name: 'wholeAsCantilever', value: (v, r) => (r.t * 1.5 * v.a) / (v.L + v.a) + (r.t * v.L) / (v.L + v.a) },
        { name: 'spanAlone', value: (v, r) => (1000 * v.P * v.a * v.a * v.L) / (6 * 200 * v.I) },
        { name: 'double', value: (v, r) => 2 * r.t },
        { name: 'rise', value: (v, r) => r.u },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'A second load is placed at the middle of the span AB. How large must it be to bring C back to its original level?',
      pick: 'Q', unit: 'kN', sig: 3,
      distractors: [
        { name: 'slopeOnly', value: (v, r) => (16 * v.P * v.a) / (3 * v.L) },
        { name: 'equalMoments', value: (v, r) => (4 * v.P * v.a) / v.L },
        { name: 'sameLoad', value: (v, r) => v.P },
        { name: 'cantileverOnly', value: (v, r) => (16 * v.P * v.a * v.a) / (3 * v.L * v.L) },
        { name: 'equalMomentAtMiddle', value: (v, r) => (2 * v.P * v.a) / v.L },
        { name: 'half', value: (v, r) => r.Q / 2 },
        { name: 'uniformSlope', value: (v, r) => 1.5 * r.Q },
        { name: 'halfSlope', value: (v, r) => 2 * r.Q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `EI = 200(10⁶)(${v.I})(10⁻⁶) = ${200 * v.I} kN·m². The load bends the span with a moment of ${v.P}(${v.a}) = ${g(v.P * v.a)} kN·m at B and zero at A. The span rises, most at L/√3 = ${g(r.xu)} m from A: ML²/(9√3 EI) = ${g(v.P * v.a)}(${v.L})²/[9√3(${200 * v.I})] = ${g(r.u / 1000)} m = ${say(r.u)} mm.`,
    `At B the beam has turned by θ = ML/(3EI) = ${g((v.P * v.a * v.L) / (3 * 200 * v.I))} rad. C goes down by θa and by the bending of the overhang itself, Pa³/(3EI). Together Pa²(L + a)/(3EI) = ${v.P}(${v.a})²(${g(v.L + v.a)})/[3(${200 * v.I})] = ${g(r.t / 1000)} m = ${say(r.t)} mm.`,
    `A load Q at midspan turns the beam at B by QL²/(16EI) the other way, and the free end rises by a times this. QL²a/16 = Pa²(L + a)/3 gives Q = 16Pa(L + a)/(3L²) = ${say(r.Q)} kN. Balconies are therefore checked with live load on the overhang and none on the span.`,
  ],

  refs: ['Strength of materials: beam deflections by superposition'],

  // Hand-solved: 6 m, 2 m, 30 kN, 80: 8.6603; 20; 71.111.
  reference_instance: { vars: { L: 6, a: 2, P: 30, I: 80 }, answers: ['8.66', '20.0', '71.1'] },

  status: 'verified',
  bank_version: null,
};
