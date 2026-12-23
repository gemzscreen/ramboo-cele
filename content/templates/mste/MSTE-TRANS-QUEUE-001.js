// MSTE-TRANS-QUEUE-001 — single gate with random arrivals and service: mean waiting time in line.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gateQueue } from '../../../js/models/gateQueue.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-TRANS-QUEUE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-flow',
  archetype: 'Single gate with random arrivals and service: mean waiting time in line',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    lam: { min: 150, max: 480, step: 10, unit: 'vehicles/h' },
    mu: { min: 240, max: 600, step: 20, unit: 'vehicles/h' },
  },
  constraints: [
    { rule: 'the gate is busy 50% to 90% of the time', test: (v) => v.lam / v.mu >= 0.5 && v.lam / v.mu <= 0.9 },
  ],

  stem: 'Vehicles arrive at the single gate of a parking building at a mean rate of {lam} an hour. The gate can serve {mu} vehicles an hour on average. Arrivals are Poisson and service times are exponential (M/M/1 queue).',

  figure: null,
  model: gateQueue,
  live: null,

  items: [
    {
      ask: 'On average, how long does a vehicle wait in line before its service starts?',
      pick: 'Wq', unit: 's', sig: 3,
      distractors: [
        { name: 'includedService', value: (v, r) => r.W },
        { name: 'gaveServiceTime', value: (v, r) => r.service },
        { name: 'usedConstantService', value: (v, r) => r.Wq / 2 },
        { name: 'leftOutUseOfTheGate', value: (v, r) => 3600 / v.lam },
        { name: 'usedDifferenceOfTimes', value: (v, r) => r.W + r.service },
      ],
    },
  ],

  solution: (v, r) => [
    `Share of time the gate is busy: ρ = ${v.lam}/${v.mu} = ${g(r.rho)}.`,
    `Mean wait in line: W<sub>q</sub> = ρ/(μ − λ) = ${g(r.rho)}/(${v.mu} − ${v.lam}) h = ${f(r.Wq)} s.`,
    `The service itself takes ${g(r.service)} s more, so the mean time at the gate is ${g(r.W)} s.`,
  ],

  refs: ['M/M/1 queue: Wq = λ/[μ(μ − λ)]'],

  // Hand-solved: 0.75(3600)/100 = 27.0.
  reference_instance: { vars: { lam: 300, mu: 400 }, answers: ['27.0'] },

  status: 'verified',
  bank_version: null,
};
