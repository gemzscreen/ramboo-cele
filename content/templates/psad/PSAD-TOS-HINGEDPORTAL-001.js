// PSAD-TOS-HINGEDPORTAL-001 — rigid frame on two hinges with a loaded beam: thrust, moment in the middle, point of zero moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { hingedPortal } from '../../../js/models/hingedPortal.js';
import { figPinnedFrame } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-HINGEDPORTAL-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Rigid frame on two hinges with a loaded beam: thrust, moment in the middle, point of zero moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 6, max: 15, step: 0.5, unit: 'm' },
    h: { min: 3, max: 6, step: 0.5, unit: 'm' },
    q: { min: 1, max: 3, step: 0.5, unit: '' },
    w: { min: 10, max: 40, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'a wide frame', test: (v) => v.h <= 0.65 * v.L && v.h >= 0.3 * v.L },
    { rule: 'the relative stiffness is not 1', test: (v) => { let r; try { r = hingedPortal(v); } catch { return false; } return Math.abs(r.k - 1) >= 0.08; } },
  ],

  stem: 'A rigid steel frame stands on two hinges. The beam is {L} m long, and the columns are {h} m high. The moment of inertia of the beam is {q} times that of a column, and E is the same. The beam carries a uniform load of {w} kN/m on its whole length. Neglect the shortening of the members. Use k = (I<sub>beam</sub>/I<sub>column</sub>)(h/L).',

  figure: figPinnedFrame,
  model: hingedPortal,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal reaction at each hinge.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fixedFeet', value: (v, r) => (v.w * v.L ** 2) / (4 * v.h * (r.k + 2)) },
        { name: 'fixedBeam', value: (v, r) => (v.w * v.L ** 2) / (12 * v.h) },
        { name: 'threeHinges', value: (v, r) => (v.w * v.L ** 2) / (8 * v.h) },
        { name: 'invertedRatio', value: (v, r) => (v.w * v.L ** 2) / (4 * v.h * (2 / r.k + 3)) },
        { name: 'ignoredI', value: (v, r) => (v.w * v.L ** 2) / (4 * v.h * ((2 * v.h) / v.L + 3)) },
        { name: 'noSymmetry', value: (v, r) => (v.w * v.L ** 2) / (4 * v.h * (4 * r.k + 3)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the bending moment in the middle of the beam.',
      pick: 'Mm', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simpleBeam', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'knee', value: (v, r) => r.Mk },
        { name: 'fixedBeam', value: (v, r) => (v.w * v.L ** 2) / 24 },
        { name: 'bothKnees', value: (v, r) => (v.w * v.L ** 2) / 8 - 2 * r.Mk },
        { name: 'halfKnee', value: (v, r) => (v.w * v.L ** 2) / 8 - r.Mk / 2 },
        { name: 'fixedFeet', value: (v, r) => (v.w * v.L ** 2) / 8 - (v.w * v.L ** 2) / (6 * (r.k + 2)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mm) >= 0.03 * r.Mm,
    },
    {
      ask: 'A splice in the beam should lie where the bending moment is zero. How far from the center line of the column is this point?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'tenthOfSpan', value: (v, r) => 0.1 * v.L },
        { name: 'fixedBeam', value: (v, r) => 0.21132 * v.L },
        { name: 'fromMiddle', value: (v, r) => v.L / 2 - r.x },
        { name: 'quarter', value: (v, r) => v.L / 4 },
        { name: 'leftOutTwo', value: (v, r) => v.L / 2 - Math.sqrt(r.Mm / v.w) },
        { name: 'straightLine', value: (v, r) => (2 * r.Mk) / (v.w * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `k = ${v.q}(${v.h}/${v.L}) = ${g(r.k)}. The beam and the column turn by the same angle at the knee: wL³/24 − ML/2 = (I<sub>beam</sub>/I<sub>column</sub>)Mh/3. This gives M = wL²/[4(2k + 3)] = ${v.w}(${v.L})²/[4(${g(2 * r.k + 3)})] = ${g(r.Mk)} kN·m, and H = M/h = ${g(r.Mk)}/${v.h} = ${say(r.H)} kN.`,
    `M = wL²/8 − ${g(r.Mk)} = ${g((v.w * v.L ** 2) / 8)} − ${g(r.Mk)} = ${say(r.Mm)} kN·m.`,
    `Measured from the middle of the beam, the moment is ${g(r.Mm)} − ${v.w}s²/2. It is zero at s = √[2(${g(r.Mm)})/${v.w}] = ${g(v.L / 2 - r.x)} m, so x = ${v.L / 2} − ${g(v.L / 2 - r.x)} = ${say(r.x)} m.`,
  ],

  refs: ['Theory of structures: slope and deflection of rigid frames'],

  // Hand-solved: k = 0.83333: wL^2 = 2880; knee 2880/18.6667 = 154.286; H = 38.571; 360 - 154.286 = 205.714; 6 - sqrt(20.5714).
  reference_instance: { vars: { L: 12, h: 4, q: 2.5, w: 20 }, answers: ['38.6', '206', '1.46'] },

  status: 'verified',
  bank_version: null,
};
