// PSAD-PSC-CAMBER-001 — beam with a parabolic tendon: rise from the prestress, camber with its weight, load that makes it level.
// Situation. Original scenario and wording (ROADMAP §3).
import { camberBeam } from '../../../js/models/camberBeam.js';
import { figCamber } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-CAMBER-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Beam with a parabolic tendon: rise from the prestress, camber with its weight, load that makes it level',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 8, max: 16, step: 0.5, unit: 'm' },
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    h: { min: 500, max: 900, step: 50, unit: 'mm' },
    P: { min: 700, max: 2000, step: 50, unit: 'kN' },
    e: { min: 100, max: 250, step: 10, unit: 'mm' },
    E: { min: 24, max: 30, step: 1, unit: 'GPa' },
  },
  constraints: [
    { rule: 'the tendon fits', test: (v) => v.e <= v.h / 2 - 80 && v.e >= 0.2 * v.h },
    { rule: 'the camber is 4 to 40 mm', test: (v) => { let r; try { r = camberBeam(v); } catch { return false; } return r.net >= 4 && r.net <= 40; } },
    { rule: 'the prestress is 3 to 8 MPa', test: (v) => (1000 * v.P) / (v.b * v.h) >= 3 && (1000 * v.P) / (v.b * v.h) <= 8 },
    { rule: 'the beam stays uncracked under its own weight', test: (v) => (6 * (1000 * v.P * v.e - 3 * v.b * v.h * v.L * v.L)) / (v.b * v.h ** 2) - (1000 * v.P) / (v.b * v.h) <= 2.5 && (6 * (1000 * v.P * v.e - 3 * v.b * v.h * v.L * v.L)) / (v.b * v.h ** 2) + (1000 * v.P) / (v.b * v.h) <= 0.6 * (v.E / 4.7) ** 2 },
  ],

  stem: 'A simply supported concrete beam has a span of {L} m and a section {b} mm wide and {h} mm deep. A parabolic tendon carries {P} kN. At the ends it lies at mid-depth, and at midspan it lies {e} mm below mid-depth. E<sub>c</sub> = {E} GPa, and concrete weighs 24 kN/m³. Use the uncracked section, and take the prestress as constant along the beam. Leave out creep and shrinkage.',

  figure: figCamber,
  model: camberBeam,
  live: null,

  items: [
    {
      ask: 'How far would the prestress alone lift the beam at midspan?',
      pick: 'up', unit: 'mm', sig: 3,
      distractors: [
        { name: 'straightTendon', value: (v, r) => 1.2 * r.up },
        { name: 'triangular', value: (v, r) => 0.8 * r.up },
        { name: 'fixedEnds', value: (v, r) => r.up / 5 },
        { name: 'net', value: (v, r) => r.net },
        { name: 'cantilever', value: (v, r) => 2.4 * r.up },
        { name: 'halfOnly', value: (v, r) => r.up / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.up) >= 0.03 * r.up,
    },
    {
      ask: 'Determine the camber at midspan with the weight of the beam.',
      pick: 'net', unit: 'mm', sig: 3,
      distractors: [
        { name: 'prestressOnly', value: (v, r) => r.up },
        { name: 'weightOnly', value: (v, r) => r.up - r.net },
        { name: 'added', value: (v, r) => 2 * r.up - r.net },
        { name: 'halfWeight', value: (v, r) => (r.up + r.net) / 2 },
        { name: 'straightTendon', value: (v, r) => r.net + 0.2 * r.up },
        { name: 'halfOnly', value: (v, r) => r.net / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.net) >= 0.03 * r.net,
    },
    {
      ask: 'What further uniform load would bring the beam back to level?',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'fullBalance', value: (v, r) => r.wp },
        { name: 'added', value: (v, r) => r.wp + r.g },
        { name: 'fixedEndMoment', value: (v, r) => 1.5 * r.wp - r.g },
        { name: 'ownWeight', value: (v, r) => r.g },
        { name: 'halfWeight', value: (v, r) => r.wp - r.g / 2 },
        { name: 'halfOnly', value: (v, r) => r.w / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
  ],

  solution: (v, r) => [
    `A parabolic tendon pushes up evenly with w<sub>p</sub> = 8Pe/L² = 8(${v.P})(${v.e / 1000})/${v.L}² = ${g(r.wp)} kN/m. I = ${v.b}(${v.h})³/12 = ${g(r.I / 1e9)} × 10⁹ mm⁴ and EI = ${g(r.EI)} kN·m². The rise is 5w<sub>p</sub>L⁴/(384EI) = 5(${g(r.wp)})(${v.L})⁴(1000)/[384(${g(r.EI)})] = ${say(r.up)} mm.`,
    `The beam weighs 24(${v.b / 1000})(${v.h / 1000}) = ${g(r.g)} kN/m. This load bends it down in the same shape, so the camber is ${g(r.up)}(${g(r.wp)} − ${g(r.g)})/${g(r.wp)} = ${say(r.net)} mm upward.`,
    `The beam is level when all loads together equal the upward push of the tendon: w = ${g(r.wp)} − ${g(r.g)} = ${say(r.w)} kN/m. At this load the concrete has an even compression of P/A = ${g((1000 * v.P) / (v.b * v.h))} MPa.`,
  ],

  refs: ['Prestressed concrete: camber, load balancing'],

  // Hand-solved: wp = 8(1000)(0.16)/144 = 8.8889; own weight 4.32; 8.8889 - 4.32 = 4.5689.
  reference_instance: { vars: { L: 12, b: 300, h: 600, P: 1000, e: 160, E: 25 }, answers: ['17.8', '9.14', '4.57'] },

  status: 'verified',
  bank_version: null,
};
