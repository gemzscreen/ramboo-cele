// PSAD-RC-WEBOPENING-001 — concrete beam with a long opening for a duct: chord force, chord moment, steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { webOpening } from '../../../js/models/webOpening.js';
import { figWebOpening } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-WEBOPENING-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Concrete beam with a long opening for a duct: chord force, chord moment, steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    M: { min: 90, max: 360, step: 5, unit: 'kN·m' },
    V: { min: 50, max: 180, step: 5, unit: 'kN' },
    z: { min: 0.36, max: 0.6, step: 0.02, unit: 'm' },
    L: { min: 0.6, max: 1.2, step: 0.05, unit: 'm' },
    fy: { min: 275, max: 415, step: 140, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a common ratio of moment and shear', test: (v) => v.M >= 1.2 * v.V && v.M <= 3 * v.V && v.L >= 1.2 * v.z },
  ],

  stem: 'A duct passes through a reinforced concrete beam in an opening {L} m long. Above and below the opening the beam is only a pair of shallow chords, with {z} m between their centers. At the middle of the opening the factored moment is {M} kN·m, positive, and the factored shear is {V} kN. Take the point of zero moment of each chord at the middle of the opening. The bottom chord is cracked by tension, so assume that the top chord takes 60% of the shear.',

  figure: figWebOpening,
  model: webOpening,
  live: null,

  items: [
    {
      ask: 'Determine the axial force in each chord.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'halfMoment', value: (v, r) => r.N / 2 },
        { name: 'shearAdded', value: (v, r) => r.N + v.V },
        { name: 'endOfOpening', value: (v, r) => (v.M + (v.V * v.L) / 2) / v.z },
        { name: 'byLength', value: (v, r) => v.M / v.L },
        { name: 'multiplied', value: (v, r) => v.M * v.z },
        { name: 'otherEnd', value: (v, r) => (v.M - (v.V * v.L) / 2) / v.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'Determine the bending moment at the ends of the top chord.',
      pick: 'Mt', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'equalShare', value: (v, r) => (v.V * v.L) / 4 },
        { name: 'wholeLength', value: (v, r) => 2 * r.Mt },
        { name: 'wholeShear', value: (v, r) => (v.V * v.L) / 2 },
        { name: 'bottomChord', value: (v, r) => (0.4 * v.V * v.L) / 2 },
        { name: 'likeUniform', value: (v, r) => (0.6 * v.V * v.L) / 8 },
        { name: 'fixedPointLoad', value: (v, r) => (0.6 * v.V * v.L) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mt) >= 0.03 * r.Mt,
    },
    {
      ask: 'Determine the area of the bars that the pull in the bottom chord needs, with φ = 0.90 and f<sub>y</sub> = {fy} MPa. Leave out the bending of this chord.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.As * 0.9 },
        { name: 'phiMultiplied', value: (v, r) => r.As * 0.81 },
        { name: 'shearPhi', value: (v, r) => (r.As * 0.9) / 0.75 },
        { name: 'halfForce', value: (v, r) => r.As / 2 },
        { name: 'leverArm', value: (v, r) => r.As / 0.9 },
        { name: 'compressionPhi', value: (v, r) => (r.As * 0.9) / 0.65 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
  ],

  solution: (v, r) => [
    `The two chords form a couple: N = M/z = ${v.M}/${v.z} = ${say(r.N)} kN, compression at the top and tension at the bottom. The chords have no moment at the middle of the opening, so the couple carries all of M there. N is the same along the whole opening.`,
    `The top chord carries 0.6(${v.V}) = ${g(r.Vt)} kN of shear. From the point of zero moment to the end of the opening there are ${v.L}/2 = ${g(v.L / 2)} m. So the moment is ${g(r.Vt)}(${g(v.L / 2)}) = ${say(r.Mt)} kN·m, with opposite signs at the two ends.`,
    `A<sub>s</sub> = N/(φf<sub>y</sub>) = ${g(1000 * r.N)}/[0.9(${v.fy})] = ${say(r.As)} mm². The bottom chord also bends, so it needs more bars than this. Closed stirrups in both chords and strong stirrups beside the opening are needed as well.`,
  ],

  refs: ['Reinforced concrete: beams with large web openings (frame action of the chords)'],

  // Hand-solved: 200/0.4 = 500; 0.6(110)(0.45) = 29.7; 500 000/373.5 = 1338.69.
  reference_instance: { vars: { M: 200, V: 110, z: 0.4, L: 0.9, fy: 415 }, answers: ['500', '29.7', '1340'] },

  status: 'verified',
  bank_version: null,
};
