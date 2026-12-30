// PSAD-TOS-SEMIRIGID-001 — beam with elastic end connections: end moment, moment in the middle, deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { semiRigidBeam } from '../../../js/models/semiRigidBeam.js';
import { figSemiRigid } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-SEMIRIGID-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Beam with elastic end connections: end moment, moment in the middle, deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 6, max: 12, step: 0.5, unit: 'm' },
    w: { min: 10, max: 50, step: 1, unit: 'kN/m' },
    I: { min: 150, max: 900, step: 10, unit: '× 10⁶ mm⁴' },
    k: { min: 10, max: 100, step: 5, unit: 'MN·m/rad' },
  },
  constraints: [
    { rule: 'the connections are neither stiff nor soft', test: (v) => { let r; try { r = semiRigidBeam(v); } catch { return false; } return r.q >= 0.2 && r.q <= 1.2 && Math.abs(r.q - 0.5) >= 0.05 && Math.abs(r.q - 1) >= 0.05; } },
    { rule: 'the deflection is common', test: (v) => { let r; try { r = semiRigidBeam(v); } catch { return false; } return r.y >= 1.2 * v.L && r.y <= 3 * v.L; } },
  ],

  stem: 'A steel beam spans {L} m between two columns so stiff that they do not turn and carries a uniform load of {w} kN/m. I = {I} × 10⁶ mm⁴ and E = 200 GPa. The bolted end connections are neither pinned nor fixed. Tests show that each one turns in proportion to its moment, with a stiffness of {k} MN·m per radian.',

  figure: figSemiRigid,
  model: semiRigidBeam,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at the ends of the beam.',
      pick: 'Me', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'fixed', value: (v, r) => r.F },
        { name: 'simple', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'halfStiffness', value: (v, r) => r.F / (1 + 2 * r.q) },
        { name: 'leftOutTwo', value: (v, r) => r.F / (1 + r.q / 2) },
        { name: 'difference', value: (v, r) => r.F * r.q },
        { name: 'threeTimes', value: (v, r) => r.F / (1 + 3 * r.q) },
        { name: 'fixedMiddle', value: (v, r) => (v.w * v.L ** 2) / 24 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Me) >= 0.03 * r.Me,
    },
    {
      ask: 'Determine the bending moment in the middle of the beam.',
      pick: 'Mm', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simple', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'fixed', value: (v, r) => (v.w * v.L ** 2) / 24 },
        { name: 'halfEnd', value: (v, r) => (v.w * v.L ** 2) / 8 - r.Me / 2 },
        { name: 'bothEnds', value: (v, r) => (v.w * v.L ** 2) / 8 - 2 * r.Me },
        { name: 'endMoment', value: (v, r) => r.Me },
        { name: 'leftOutTwo', value: (v, r) => (v.w * v.L ** 2) / 8 - r.F / (1 + r.q / 2) },
        { name: 'halfStiffness', value: (v, r) => (v.w * v.L ** 2) / 8 - r.F / (1 + 2 * r.q) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mm) >= 0.03 * r.Mm,
    },
    {
      ask: 'Determine the deflection in the middle of the beam.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'simple', value: (v, r) => r.y0 },
        { name: 'fixed', value: (v, r) => r.y0 / 5 },
        { name: 'oneEnd', value: (v, r) => r.y0 - r.y1 / 2 },
        { name: 'halfStiffness', value: (v, r) => r.y0 - (r.y1 * (1 + r.q)) / (1 + 2 * r.q) },
        { name: 'average', value: (v, r) => 0.6 * r.y0 },
        { name: 'partOnly', value: (v, r) => r.y1 },
        { name: 'leftOutTwo', value: (v, r) => r.y0 - (r.y1 * (1 + r.q)) / (1 + r.q / 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `With pinned ends, the end of the beam would turn by wL³/(24EI), and the end moments turn it back by ML/(2EI). What is left is the turn of the connection, M/k. So M = (wL²/12)/[1 + 2EI/(kL)]. EI = ${g(r.EI)} kN·m², 2EI/(kL) = ${g(r.q)} and wL²/12 = ${g(r.F)} kN·m. M = ${say(r.Me)} kN·m.`,
    `The end moment and the middle moment always add up to wL²/8 = ${g((v.w * v.L ** 2) / 8)} kN·m. In the middle, M = ${g((v.w * v.L ** 2) / 8)} − ${g(r.Me)} = ${say(r.Mm)} kN·m.`,
    `y = 5wL⁴/(384EI) − ML²/(8EI) = ${g(r.y0)} − ${g(r.y1)} = ${say(r.y)} mm. Fixed ends would allow only ${g(r.y0 / 5)} mm.`,
  ],

  refs: ['Theory of structures: beams with elastic restraint'],

  // Hand-solved: EI = 80 000; 160 000/(30 000 x 9) = 0.59259; 24(81)/12 = 162; 101.721; 243 - 101.721 = 141.279; 25.629 - 12.874 mm.
  reference_instance: { vars: { L: 9, w: 24, I: 400, k: 30 }, answers: ['102', '141', '12.8'] },

  status: 'verified',
  bank_version: null,
};
