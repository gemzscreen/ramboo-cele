// PSAD-EM-ELEVATOR-001 — elevator with a counterweight: rope force, torque on the drive wheel, motor power.
// Situation. Original scenario and wording (ROADMAP §3).
import { elevatorDrive } from '../../../js/models/elevatorDrive.js';
import { figElevator } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-ELEVATOR-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Elevator with a counterweight: rope force, torque on the drive wheel, motor power',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m1: { min: 1400, max: 2800, step: 50, unit: 'kg' },
    m2: { min: 900, max: 2000, step: 50, unit: 'kg' },
    a: { min: 0.6, max: 1.4, step: 0.1, unit: 'm/s²' },
    D: { min: 0.5, max: 1, step: 0.1, unit: 'm' },
    v: { min: 1, max: 3, step: 0.25, unit: 'm/s' },
    n: { min: 65, max: 85, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the counterweight is 60 to 80% of the car', test: (v) => v.m2 >= 0.6 * v.m1 && v.m2 <= 0.8 * v.m1 },
    { rule: 'the speed is not 1 m/s', test: (v) => v.v !== 1 },
  ],

  stem: 'An elevator car with its passengers has a mass of {m1} kg. A rope runs from the car over a drive wheel with a diameter of {D} m to a counterweight of {m2} kg. The car starts to move up with an acceleration of {a} m/s². The rope does not slip, and the masses of the rope and the wheel are neglected.',

  figure: figElevator,
  model: elevatorDrive,
  live: null,

  items: [
    {
      ask: 'Determine the force in the rope above the car during the start.',
      pick: 'T1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'weightOnly', value: (v, r) => 0.00981 * v.m1 },
        { name: 'movesDown', value: (v, r) => (v.m1 * (9.81 - v.a)) / 1000 },
        { name: 'counterweight', value: (v, r) => (v.m2 * (9.81 + v.a)) / 1000 },
        { name: 'accelerationTwice', value: (v, r) => (v.m1 * (9.81 + 2 * v.a)) / 1000 },
        { name: 'bothMasses', value: (v, r) => (0.00981 * v.m1 + ((v.m1 + v.m2) * v.a) / 1000) },
        { name: 'difference', value: (v, r) => ((v.m1 - v.m2) * 9.81) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T1) >= 0.025 * r.T1,
    },
    {
      ask: 'What torque must the motor put on the wheel during the start?',
      pick: 'Q', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedDiameter', value: (v, r) => 2 * r.Q },
        { name: 'steady', value: (v, r) => ((v.m1 - v.m2) * 0.00981 * v.D) / 2 },
        { name: 'carOnly', value: (v, r) => (r.T1 * v.D) / 2 },
        { name: 'sameSign', value: (v, r) => ((r.T1 - (v.m2 * (9.81 + v.a)) / 1000) * v.D) / 2 },
        { name: 'added', value: (v, r) => ((r.T1 + r.T2) * v.D) / 2 },
        { name: 'halfOnly', value: (v, r) => r.Q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'Later the car moves up at a steady {v} m/s. What power does the motor take in if the drive has an efficiency of {n}%?',
      pick: 'N', unit: 'kW', sig: 3,
      distractors: [
        { name: 'leftOutEfficiency', value: (v, r) => (r.N * v.n) / 100 },
        { name: 'timesTwice', value: (v, r) => (r.N * v.n * v.n) / 10000 },
        { name: 'noCounterweight', value: (v, r) => (v.m1 * 9.81 * v.v) / (10 * v.n) },
        { name: 'fromStart', value: (v, r) => ((r.T1 - r.T2) * v.v * 100) / v.n },
        { name: 'halfOnly', value: (v, r) => r.N / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `The rope must carry the weight of the car and speed it up: T₁ = m₁(g + a) = ${v.m1}(9.81 + ${v.a})/1000 = ${say(r.T1)} kN.`,
    `The counterweight moves down, so its rope force is smaller than its weight: T₂ = ${v.m2}(9.81 − ${v.a})/1000 = ${g(r.T2)} kN. The torque is (T₁ − T₂)D/2 = (${g(r.T1)} − ${g(r.T2)})(${g(v.D / 2)}) = ${say(r.Q)} kN·m.`,
    `At a steady speed only the difference of the weights counts: (${v.m1} − ${v.m2})(9.81)(${v.v})/1000 = ${g((r.N * v.n) / 100)} kW. The motor takes in ${g((r.N * v.n) / 100)}/${v.n / 100} = ${say(r.N)} kW. Without the counterweight it would need ${g((v.m1 * 9.81 * v.v) / (10 * v.n))} kW.`,
  ],

  refs: ['Engineering mechanics: connected bodies, power'],

  // Hand-solved: 2000(10.81)/1000 = 21.62; (21.62 - 1400 x 8.81/1000)(0.4) = 3.7144; 600(9.81)(2)/750 = 15.696.
  reference_instance: { vars: { m1: 2000, m2: 1400, a: 1, D: 0.8, v: 2, n: 75 }, answers: ['21.6', '3.71', '15.7'] },

  status: 'verified',
  bank_version: null,
};
