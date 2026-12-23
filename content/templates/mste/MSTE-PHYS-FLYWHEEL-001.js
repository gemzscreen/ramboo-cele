// MSTE-PHYS-FLYWHEEL-001 — flywheel: energy given up while it slows down.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { flywheelEnergy } from '../../../js/models/flywheelEnergy.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-FLYWHEEL-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Flywheel: energy given up while it slows down',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 150, max: 800, step: 50, unit: 'kg' },
    k: { min: 0.3, max: 0.8, step: 0.05, unit: 'm' },
    n1: { min: 240, max: 480, step: 20, unit: 'rpm' },
    n2: { min: 120, max: 400, step: 20, unit: 'rpm' },
  },
  constraints: [
    { rule: 'the wheel loses 10 to 45% of its speed', test: (v) => v.n2 <= 0.9 * v.n1 && v.n2 >= 0.55 * v.n1 },
  ],

  stem: 'The flywheel of a plate-shearing machine has a mass of {m} kg and a radius of gyration of {k} m. During one cut it slows down from {n1} to {n2} revolutions per minute.',

  figure: null,
  model: flywheelEnergy,
  live: null,

  items: [
    {
      ask: 'Determine the energy that the flywheel gives up during the cut.',
      pick: 'E', unit: 'kJ', sig: 3,
      distractors: [
        { name: 'squaredTheDifference', value: (v, r) => (r.I * (r.w1 - r.w2) ** 2) / 2000 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.E },
        { name: 'tookSolidDisk', value: (v, r) => r.E / 2 },
        { name: 'gaveFirstEnergy', value: (v, r) => (r.I * r.w1 ** 2) / 2000 },
        { name: 'gaveLastEnergy', value: (v, r) => (r.I * r.w2 ** 2) / 2000 },
        { name: 'leftOutSquareOfRadius', value: (v, r) => r.E / v.k },
      ],
    },
  ],

  solution: (v, r) => [
    `I = mk² = ${v.m}(${v.k})² = ${g(r.I)} kg·m².`,
    `Speeds: ${v.n1}(2π/60) = ${g(r.w1)} rad/s and ${v.n2}(2π/60) = ${g(r.w2)} rad/s.`,
    `Energy: ½(${g(r.I)})(${g(r.w1)}² − ${g(r.w2)}²)/1000 = ${say(r.E)} kJ.`,
  ],

  refs: ['Dynamics: kinetic energy of rotation'],

  // Hand-solved: 50(986.96 − 631.65) = 17 765 J.
  reference_instance: { vars: { m: 400, k: 0.5, n1: 300, n2: 240 }, answers: ['17.8'] },

  status: 'verified',
  bank_version: null,
};
