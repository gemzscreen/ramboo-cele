// PSAD-TOS-SPRINGPROP-001 — beam with an elastic prop at midspan: sag with no prop, force in the prop, moment at midspan.
// Situation. Original scenario and wording (ROADMAP §3).
import { springProp } from '../../../js/models/springProp.js';
import { figSpringProp } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-SPRINGPROP-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Beam with an elastic prop at midspan: sag with no prop, force in the prop, moment at midspan',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 6, max: 11, step: 0.5, unit: 'm' },
    w: { min: 10, max: 35, step: 1, unit: 'kN/m' },
    I: { min: 120, max: 500, step: 10, unit: '×10⁶ mm⁴' },
    k: { min: 2, max: 15, step: 0.5, unit: 'kN/mm' },
  },
  constraints: [
    { rule: 'the sag with no prop is 12 to 45 mm', test: (v) => { let r; try { r = springProp(v); } catch { return false; } return r.d0 >= 12 && r.d0 <= 45; } },
    { rule: 'the beam still sags at midspan', test: (v) => { let r; try { r = springProp(v); } catch { return false; } return r.M >= 0.12 * v.w * v.L * v.L / 8 && r.M <= 0.6 * v.w * v.L * v.L / 8; } },
  ],

  stem: 'A steel beam has a simple span of {L} m, I = {I} × 10⁶ mm⁴ and E = 200 GPa. A light post on soft ground stands under midspan and just touches the beam. Post and ground together give way by 1 mm for every {k} kN. Then a uniform load of {w} kN/m is put on the whole beam. Neglect the weight of the beam.',

  figure: figSpringProp,
  model: springProp,
  live: null,

  items: [
    {
      ask: 'How far would midspan sag if the post were not there?',
      pick: 'd0', unit: 'mm', sig: 3,
      distractors: [
        { name: 'loadAtMiddle', value: (v, r) => (1000 * v.w * v.L ** 4) / (48 * 200 * v.I) },
        { name: 'fixedEnds', value: (v, r) => r.d0 / 5 },
        { name: 'halfLoadAtMiddle', value: (v, r) => (500 * v.w * v.L ** 4) / (48 * 200 * v.I) },
        { name: 'withPost', value: (v, r) => r.d },
        { name: 'halfOnly', value: (v, r) => r.d0 / 2 },
        { name: 'cantilever', value: (v, r) => (1000 * v.w * v.L ** 4) / (8 * 200 * v.I) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d0) >= 0.03 * r.d0,
    },
    {
      ask: 'Determine the force in the post under the load.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'stiffPost', value: (v, r) => 0.625 * v.w * v.L },
        { name: 'halfLoad', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'postOnly', value: (v, r) => r.d0 * v.k },
        { name: 'tributary', value: (v, r) => (v.w * v.L) / 3 },
        { name: 'halfForce', value: (v, r) => r.R / 2 },
        { name: 'subtracted', value: (v, r) => r.d0 / Math.abs(r.f - 1 / v.k) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'Determine the bending moment of the beam at midspan.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noPost', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'stiffPost', value: (v, r) => (v.w * v.L * v.L) / 32 },
        { name: 'postOnly', value: (v, r) => (r.R * v.L) / 4 },
        { name: 'halfPost', value: (v, r) => (v.w * v.L * v.L) / 8 - (r.R * v.L) / 8 },
        { name: 'halfSpanEach', value: (v, r) => (v.w * v.L * v.L) / 24 },
        { name: 'halfOnly', value: (v, r) => r.M / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `EI = 200(${v.I}) = ${200 * v.I} kN·m². δ = 5wL⁴/(384EI) = 5(${v.w})(${v.L})⁴/[384(${200 * v.I})] = ${g(r.d0 / 1000)} m = ${say(r.d0)} mm.`,
    `Each kN of the post lifts midspan by L³/(48EI) = ${g(r.f)} mm, and the post itself gives way by 1/${v.k} = ${g(1 / v.k)} mm for each kN. The beam and the post must end at the same place: ${g(r.d0)} − ${g(r.f)}R = ${g(1 / v.k)}R, so R = ${say(r.R)} kN. A post that did not give way would take ${g(0.625 * v.w * v.L)} kN.`,
    `M = wL²/8 − RL/4 = ${g((v.w * v.L * v.L) / 8)} − ${g((r.R * v.L) / 4)} = ${say(r.M)} kN·m. It is still a sagging moment. A stiff post would turn it into a hogging moment of wL²/32.`,
  ],

  refs: ['Theory of structures: beams on elastic supports, consistent deformation'],

  // Hand-solved: 26.7; 57.1; 45.7.
  reference_instance: { vars: { L: 8, w: 20, I: 200, k: 5 }, answers: ['26.7', '57.1', '45.7'] },

  status: 'verified',
  bank_version: null,
};
