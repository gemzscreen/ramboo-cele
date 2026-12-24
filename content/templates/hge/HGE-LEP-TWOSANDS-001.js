// HGE-LEP-TWOSANDS-001 — wall with two layers of sand: pressure below the boundary, active push, height of the push.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoSands } from '../../../js/models/twoSands.js';
import { figTwoSands } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-TWOSANDS-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.rankine',
  archetype: 'Wall with two layers of sand: pressure below the boundary, active push, height of the push',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H1: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    H2: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    g1: { min: 15, max: 17.5, step: 0.5, unit: 'kN/m³' },
    g2: { min: 17, max: 20, step: 0.5, unit: 'kN/m³' },
    q1: { min: 26, max: 31, step: 1, unit: '°' },
    q2: { min: 33, max: 39, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'two different layers', test: (v) => v.H1 !== v.H2 && v.g2 >= v.g1 + 1 },
  ],

  stem: 'A smooth vertical wall holds level, dry backfill in two layers. The upper {H1} m is loose sand with γ = {g1} kN/m³ and φ = {q1}°. The lower {H2} m is dense sand with γ = {g2} kN/m³ and φ = {q2}°. The wall moves enough for the active state. Use the theory of Rankine.',

  figure: figTwoSands,
  model: twoSands,
  live: null,

  items: [
    {
      ask: 'How large is the pressure on the wall just below the boundary of the two layers?',
      pick: 'p2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'above', value: (v, r) => r.p1 },
        { name: 'vertical', value: (v, r) => r.s },
        { name: 'lowerWeight', value: (v, r) => r.K2 * v.g2 * v.H1 },
        { name: 'passive', value: (v, r) => r.s / r.K2 },
        { name: 'atRest', value: (v, r) => r.s * (1 - Math.sin((v.q2 * Math.PI) / 180)) },
        { name: 'mean', value: (v, r) => (r.p1 + r.p2) / 2 },
        { name: 'jumpOnly', value: (v, r) => r.p1 - r.p2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p2) >= 0.03 * r.p2,
    },
    {
      ask: 'Determine the total active push on 1 m of wall.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'allUpper', value: (v, r) => (r.K1 * (r.s + v.g2 * v.H2) * (v.H1 + v.H2)) / 2 },
        { name: 'allLower', value: (v, r) => (r.K2 * (r.s + v.g2 * v.H2) * (v.H1 + v.H2)) / 2 },
        { name: 'leftOutWeightAbove', value: (v, r) => r.A + r.C },
        { name: 'upperPressure', value: (v, r) => r.A + r.p1 * v.H2 + r.C },
        { name: 'lowerOnly', value: (v, r) => r.B + r.C },
        { name: 'noHalf', value: (v, r) => 2 * r.A + r.B + 2 * r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.02 * r.P,
    },
    {
      ask: 'How high above the base of the wall does this push act?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'third', value: (v, r) => (v.H1 + v.H2) / 3 },
        { name: 'middle', value: (v, r) => (v.H1 + v.H2) / 2 },
        { name: 'leftOutWeightAbove', value: (v, r) => (r.A * (v.H2 + v.H1 / 3) + (r.C * v.H2) / 3) / (r.A + r.C) },
        { name: 'fromTop', value: (v, r) => v.H1 + v.H2 - r.x },
        { name: 'boundary', value: (v, r) => v.H2 },
        { name: 'lowerOnly', value: (v, r) => ((r.B * v.H2) / 2 + (r.C * v.H2) / 3) / (r.B + r.C) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.02 * r.x,
    },
  ],

  solution: (v, r) => [
    `For the lower sand K<sub>a</sub> = tan²(45° − ${v.q2 / 2}°) = ${g(r.K2)}. The vertical stress at the boundary comes from the upper sand: ${v.g1}(${v.H1}) = ${g(r.s)} kPa. p = ${g(r.K2)}(${g(r.s)}) = ${say(r.p2)} kPa. For the upper sand K<sub>a</sub> = tan²(45° − ${v.q1 / 2}°) = ${g(r.K1)}, so just above the boundary it is ${g(r.K1)}(${g(r.s)}) = ${g(r.p1)} kPa. The pressure drops there.`,
    `At the base p = ${g(r.K2)}[${g(r.s)} + ${v.g2}(${v.H2})] = ${g(r.p3)} kPa. The push is ½(${g(r.p1)})(${v.H1}) + ${g(r.p2)}(${v.H2}) + ½(${g(r.p3)} − ${g(r.p2)})(${v.H2}) = ${g(r.A)} + ${g(r.B)} + ${g(r.C)} = ${say(r.P)} kN.`,
    `The three parts act ${g(v.H2 + v.H1 / 3)}, ${g(v.H2 / 2)} and ${g(v.H2 / 3)} m above the base. x = [${g(r.A)}(${g(v.H2 + v.H1 / 3)}) + ${g(r.B)}(${g(v.H2 / 2)}) + ${g(r.C)}(${g(v.H2 / 3)})]/${g(r.P)} = ${say(r.x)} m.`,
  ],

  refs: ['Geotechnical engineering: Rankine pressure in layered soil'],

  // Hand-solved: K1 = tan2(31) = 0.361034, K2 = tan2(27) = 0.259616; s = 48; p1 = 17.33, p2 = 12.46, p3 = 24.92.
  reference_instance: { vars: { H1: 3, H2: 2.5, g1: 16, g2: 19, q1: 28, q2: 36 }, answers: ['12.5', '72.6', '1.97'] },

  status: 'verified',
  bank_version: null,
};
