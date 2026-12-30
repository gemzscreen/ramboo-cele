// PSAD-TOS-PROPOVER-001 — beam fixed at one end with an overhang past the roller: fixed-end moment, reaction, largest sagging moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { proppedOverhang } from '../../../js/models/proppedOverhang.js';
import { figPropOverhang } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-PROPOVER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Beam fixed at one end with an overhang past the roller: fixed-end moment, reaction, largest sagging moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 5, max: 8, step: 0.5, unit: 'm' },
    c: { min: 1, max: 2, step: 0.25, unit: 'm' },
    w: { min: 12, max: 30, step: 2, unit: 'kN/m' },
    P: { min: 10, max: 40, step: 2, unit: 'kN' },
  },
  constraints: [
    { rule: 'a guess from midspan is not close to the answer', test: (v) => { let r; try { r = proppedOverhang(v); } catch { return false; } return Math.abs((v.w * v.L ** 2) / 8 - (r.MA + r.MB) / 2 - r.Mp) >= 0.04 * r.Mp; } },
    { rule: 'the moment at B is 20 to 70% of the moment at A', test: (v) => { let r; try { r = proppedOverhang(v); } catch { return false; } return r.MB >= 0.2 * r.MA && r.MB <= 0.7 * r.MA; } },
    { rule: 'the span has a sagging part', test: (v) => { let r; try { r = proppedOverhang(v); } catch { return false; } return r.Mp >= 10; } },
  ],

  stem: 'Beam ABC is fixed at A, rests on a roller at B and is free at C. Span AB is {L} m long and carries a uniform load of {w} kN/m. The overhang BC is {c} m long and carries only a load of {P} kN at C. The beam has the same section throughout, and its weight is included in the uniform load on AB and neglected on BC.',

  figure: figPropOverhang,
  model: proppedOverhang,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at the fixed end A.',
      pick: 'MA', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutOverhang', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'leftOutCarryOver', value: (v, r) => (v.w * v.L ** 2) / 8 - r.MB },
        { name: 'addedCarryOver', value: (v, r) => (v.w * v.L ** 2) / 8 + r.MB / 2 },
        { name: 'usedBothEndsFixed', value: (v, r) => (v.w * v.L ** 2) / 12 },
        { name: 'gaveMomentAtB', value: (v, r) => r.MB },
      ],
    },
    {
      ask: 'Determine the reaction of the roller at B.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutMoments', value: (v, r) => (v.w * v.L) / 2 + v.P },
        { name: 'leftOutOverhangLoad', value: (v, r) => r.RB - v.P },
        { name: 'leftOutOverhangMoment', value: (v, r) => (3 * v.w * v.L) / 8 + v.P },
        { name: 'switchedMoments', value: (v, r) => (v.w * v.L) / 2 + (r.MA - r.MB) / v.L + v.P },
        { name: 'gaveReactionAtA', value: (v, r) => r.RA },
      ],
    },
    {
      ask: 'Determine the largest positive bending moment in span AB.',
      pick: 'Mp', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'tookMidspan', value: (v, r) => (v.w * v.L ** 2) / 8 - (r.MA + r.MB) / 2 },
        { name: 'leftOutOverhang', value: (v, r) => (9 * v.w * v.L ** 2) / 128 },
        { name: 'leftOutEndMoment', value: (v, r) => r.Mp + r.MA },
        { name: 'tookFixedBeam', value: (v, r) => (v.w * v.L ** 2) / 24 },
        { name: 'usedMomentAtB', value: (v, r) => r.Mp + r.MA - r.MB },
      ],
    },
  ],

  solution: (v, r) => [
    `At B the overhang gives a hogging moment M<sub>B</sub> = ${v.P}(${v.c}) = ${g(r.MB)} kN·m.`,
    `With B on a plain roller, the load on AB gives wL²/8 = ${g((v.w * v.L ** 2) / 8)} kN·m at A. Half of M<sub>B</sub> is carried over to A with the opposite sense.`,
    `M<sub>A</sub> = ${g((v.w * v.L ** 2) / 8)} − ${g(r.MB)}/2 = ${say(r.MA)} kN·m, hogging.`,
    `Moments about A: R<sub>B</sub> = [${v.w}(${v.L})²/2 + ${v.P}(${v.L + v.c}) − ${g(r.MA)}]/${v.L} = ${say(r.RB)} kN.`,
    `R<sub>A</sub> = ${v.w}(${v.L}) + ${v.P} − ${g(r.RB)} = ${g(r.RA)} kN. The shear is zero at ${g(r.RA)}/${v.w} = ${g(r.RA / v.w)} m from A.`,
    `There M = ${g(r.RA)}²/[2(${v.w})] − ${g(r.MA)} = ${say(r.Mp)} kN·m.`,
  ],

  refs: ['Indeterminate beams: superposition and carry-over of end moments'],

  // Hand-solved: 90 − 12 = 78; (360 + 120 − 78)/6 = 67; 69²/40 − 78 = 41.0.
  reference_instance: { vars: { L: 6, c: 1.5, w: 20, P: 16 }, answers: ['78.0', '67.0', '41.0'] },

  status: 'verified',
  bank_version: null,
};
