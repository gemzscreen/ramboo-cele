// PSAD-EM-HAMMER-001 — drop hammer on a pile: speed at the blow, common speed, settlement of the pile.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileHammer } from '../../../js/models/pileHammer.js';
import { figDropHammer } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-HAMMER-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Drop hammer on a pile: speed at the blow, common speed, settlement of the pile',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m1: { min: 500, max: 2000, step: 50, unit: 'kg' },
    m2: { min: 300, max: 1400, step: 50, unit: 'kg' },
    h: { min: 1, max: 2.5, step: 0.1, unit: 'm' },
    R: { min: 80, max: 350, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the hammer is 1.1 to 2.5 times as heavy as the pile', test: (v) => v.m1 >= 1.1 * v.m2 && v.m1 <= 2.5 * v.m2 },
    { rule: 'the pile goes down 25 to 120 mm', test: (v) => { let r; try { r = pileHammer(v); } catch { return false; } return r.s >= 25 && r.s <= 120; } },
  ],

  stem: 'A hammer with a mass of {m1} kg falls freely through {h} m onto the head of a pile with a mass of {m2} kg. The hammer does not bounce: the two move down together after the blow. The soil resists the pile with a constant force of {R} kN. Use g = 9.81 m/s², and count the weights of the hammer and the pile while they move down.',

  figure: figDropHammer,
  model: pileHammer,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the hammer just before it reaches the pile.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt(9.81 * v.h) },
        { name: 'leftOutRoot', value: (v, r) => 9.81 * v.h },
        { name: 'gaveCommonSpeed', value: (v, r) => r.u },
        { name: 'usedFourInRoot', value: (v, r) => Math.sqrt(4 * 9.81 * v.h) },
        { name: 'usedMassRatio', value: (v, r) => r.v * Math.sqrt(v.m1 / (v.m1 + v.m2)) },
        { name: 'gaveMeanSpeed', value: (v, r) => r.v / 2 },
      ],
    },
    {
      ask: 'Determine the common speed just after the blow.',
      pick: 'u', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'keptEnergy', value: (v, r) => r.v * Math.sqrt(v.m1 / (v.m1 + v.m2)) },
        { name: 'tookHalf', value: (v, r) => r.v / 2 },
        { name: 'usedPileMass', value: (v, r) => (r.v * v.m2) / (v.m1 + v.m2) },
        { name: 'usedRatioOfMasses', value: (v, r) => (r.v * v.m2) / v.m1 },
        { name: 'gaveSpeedOfHammer', value: (v, r) => r.v },
        { name: 'gaveElasticSpeedOfPile', value: (v, r) => 2 * r.u },
      ],
    },
    {
      ask: 'How far does the pile go down in one blow?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutWeights', value: (v, r) => (500 * (v.m1 + v.m2) * r.u ** 2) / (1000 * v.R) },
        { name: 'leftOutBlow', value: (v, r) => (500 * v.m1 * r.v ** 2) / (1000 * v.R - 9.81 * (v.m1 + v.m2)) },
        { name: 'usedHammerMassOnly', value: (v, r) => (500 * v.m1 * r.u ** 2) / (1000 * v.R - 9.81 * v.m1) },
        { name: 'addedWeightsToSoil', value: (v, r) => (500 * (v.m1 + v.m2) * r.u ** 2) / (1000 * v.R + 9.81 * (v.m1 + v.m2)) },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.s },
        { name: 'usedPileMassOnly', value: (v, r) => (500 * v.m2 * r.u ** 2) / (1000 * v.R - 9.81 * v.m2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Free fall: v = √[2(9.81)(${v.h})] = ${say(r.v)} m/s.`,
    `Momentum is kept in the blow: ${v.m1}(${g(r.v)}) = (${v.m1} + ${v.m2})u, so u = ${say(r.u)} m/s. The blow loses ${g(r.lost)}% of the energy.`,
    `Energy after the blow: ½(${v.m1 + v.m2})(${g(r.u)})² = ${g(0.5 * (v.m1 + v.m2) * r.u ** 2)} J.`,
    `Net force that stops the two: ${v.R} − ${g((9.81 * (v.m1 + v.m2)) / 1000)} = ${g(v.R - (9.81 * (v.m1 + v.m2)) / 1000)} kN. Distance: ${g((0.5 * (v.m1 + v.m2) * r.u ** 2) / 1000)}/${g(v.R - (9.81 * (v.m1 + v.m2)) / 1000)} = ${g(r.s / 1000)} m = ${say(r.s)} mm.`,
  ],

  refs: ['Engineering mechanics: impulse and momentum, work and energy'],

  // Hand-solved: √27.47 = 5.24; 0.6(5.241) = 3.14; 4944/90190 = 54.8 mm.
  reference_instance: { vars: { m1: 600, m2: 400, h: 1.4, R: 100 }, answers: ['5.24', '3.14', '54.8'] },

  status: 'verified',
  bank_version: null,
};
