// PSAD-TOS-RAMPLOAD-001 — simple beam with a triangular load: reaction, place of the largest moment, largest moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { rampBeam } from '../../../js/models/rampBeam.js';
import { figRampBeam } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-RAMPLOAD-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.determinate-beams',
  archetype: 'Simple beam with a triangular load: reaction, place of the largest moment, largest moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 4, max: 10, step: 0.5, unit: 'm' },
    w: { min: 12, max: 60, step: 2, unit: 'kN/m' },
  },
  constraints: [
  ],

  stem: 'Sand is piled against a wall on a floor beam that rests on a pin at A and on a roller at B, {L} m apart. The load of the sand grows evenly from zero at A to {w} kN/m at B. Neglect the weight of the beam.',

  figure: figRampBeam,
  model: rampBeam,
  live: null,

  items: [
    {
      ask: 'Determine the reaction at the left support A.',
      pick: 'R1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveOther', value: (v, r) => r.R2 },
        { name: 'usedQuarter', value: (v, r) => (v.w * v.L) / 4 },
        { name: 'gaveTotalLoad', value: (v, r) => (v.w * v.L) / 2 },
        { name: 'usedEighth', value: (v, r) => (v.w * v.L) / 8 },
        { name: 'usedTwelfth', value: (v, r) => (v.w * v.L) / 12 },
        { name: 'usedNinth', value: (v, r) => (v.w * v.L) / 9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R1) >= 0.05 * Math.abs(r.R1),
    },
    {
      ask: 'How far from A is the largest bending moment?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedMiddle', value: (v, r) => v.L / 2 },
        { name: 'usedCentroid', value: (v, r) => (2 * v.L) / 3 },
        { name: 'usedQuarterPoint', value: (v, r) => (3 * v.L) / 4 },
        { name: 'measuredFromB', value: (v, r) => v.L - r.x },
        { name: 'usedRootOfTwo', value: (v, r) => v.L / Math.SQRT2 },
        { name: 'usedSixTenths', value: (v, r) => 0.625 * v.L },
      ],
      valid: (x, v, r) => x > 0 && x < v.L && Math.abs(x - r.x) >= 0.05 * r.x,
    },
    {
      ask: 'Determine the largest bending moment.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedUniformLoad', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'usedLoadAtCentroid', value: (v, r) => (r.R1 * 2 * v.L) / 3 },
        { name: 'leftOutLoad', value: (v, r) => r.R1 * r.x },
        { name: 'usedTwelfth', value: (v, r) => (v.w * v.L * v.L) / 12 },
        { name: 'usedCantilever', value: (v, r) => (v.w * v.L * v.L) / 6 },
        { name: 'usedTwentieth', value: (v, r) => (v.w * v.L * v.L) / 20 },
        { name: 'usedTwentyFourth', value: (v, r) => (v.w * v.L * v.L) / 24 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.05 * Math.abs(r.M),
    },
  ],

  solution: (v, r) => [
    `The total load is ½(${v.w})(${v.L}) = ${g((v.w * v.L) / 2)} kN and acts two thirds of the span from A. Moments about B: R<sub>A</sub>(${v.L}) = ${g((v.w * v.L) / 2)}(${g(v.L / 3)}), so R<sub>A</sub> = ${say(r.R1)} kN.`,
    `At a distance x the load is ${v.w}x/${v.L}. The shear is zero at the largest moment: ${g(r.R1)} = ½(${v.w}/${v.L})x², so x = ${v.L}/√3 = ${say(r.x)} m.`,
    `M = R<sub>A</sub>x − (load up to x)(x/3) = ${g(r.R1)}(${g(r.x)}) − ${g(r.R1)}(${g(r.x)}/3) = ${say(r.M)} kN·m.`,
  ],

  refs: ['Theory of structures: shear and moment under a triangular load'],

  // Hand-solved: 30; 3.46; 69.3.
  reference_instance: { vars: { L: 6, w: 30 }, answers: ['30.0', '3.46', '69.3'] },

  status: 'verified',
  bank_version: null,
};
