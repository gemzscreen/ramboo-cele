// HGE-WS-LOOP-001 — pipe loop: head loss left over, Hardy Cross correction, corrected flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { pipeLoop } from '../../../js/models/pipeLoop.js';
import { figPipeLoop } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-LOOP-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.distribution',
  archetype: 'Pipe loop: head loss left over, Hardy Cross correction, corrected flow',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Qin: { min: 80, max: 200, step: 10, unit: 'L/s' },
    Qa: { min: 30, max: 130, step: 5, unit: 'L/s' },
    K1: { min: 200, max: 1200, step: 50, unit: 's²/m⁵' },
    K2: { min: 200, max: 1200, step: 50, unit: 's²/m⁵' },
  },
  constraints: [
    { rule: 'both paths carry at least 30% of the flow', test: (v) => v.Qa >= 0.3 * v.Qin && v.Qa <= 0.7 * v.Qin },
    { rule: 'correction from 3 to 15 L/s', test: (v) => { if (v.Qa >= v.Qin) return false; const d = pipeLoop(v).dQ; return d >= 3 && d <= 15; } },
    { rule: 'the two K values differ', test: (v) => Math.abs(v.K1 - v.K2) >= 100 },
  ],

  stem: 'Water enters a pipe loop ABCD at A at {Qin} L/s and leaves it at C. It has two paths: by way of B, or by way of D. The head lost along each path follows h = KQ², with h in meters and Q in m³/s. K is {K1} s²/m⁵ for the path ABC and {K2} s²/m⁵ for the path ADC. As a first trial, take {Qa} L/s through B and the rest through D.',

  figure: figPipeLoop,
  model: pipeLoop,
  live: null,

  items: [
    {
      ask: 'Determine the size of the head loss that is left over around the loop with the trial flows.',
      pick: 'net', unit: 'm', sig: 3,
      distractors: [
        { name: 'addedTheLosses', value: (v, r) => r.h1 + r.h2 },
        { name: 'gaveLossThroughB', value: (v, r) => r.h1 },
        { name: 'gaveLossThroughD', value: (v, r) => r.h2 },
        { name: 'usedFirstPower', value: (v, r) => Math.abs((v.K1 * v.Qa - v.K2 * (v.Qin - v.Qa)) / 1000) },
        { name: 'usedHalf', value: (v, r) => r.net / 2 },
      ],
    },
    {
      ask: 'Determine the size of the first Hardy Cross correction to the flows.',
      pick: 'dQ', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.dQ },
        { name: 'usedOnePath', value: (v, r) => (1000 * r.net) / (2 * v.K1 * (v.Qa / 1000)) },
        { name: 'usedOtherPath', value: (v, r) => (1000 * r.net) / (2 * v.K2 * ((v.Qin - v.Qa) / 1000)) },
        { name: 'usedFour', value: (v, r) => r.dQ / 2 },
        { name: 'usedLossesAsSlope', value: (v, r) => (v.Qin * r.net) / (r.h1 + r.h2) },
      ],
    },
    {
      ask: 'Determine the flow through B after this correction.',
      pick: 'Qb', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'correctedTheWrongWay', value: (v, r) => 2 * v.Qa - r.Qb },
        { name: 'leftOutCorrection', value: (v, r) => v.Qa },
        { name: 'gaveFlowThroughD', value: (v, r) => v.Qin - r.Qb },
        { name: 'splitEqually', value: (v, r) => v.Qin / 2 },
        { name: 'leftOutTwoInCorrection', value: (v, r) => 2 * r.Qb - v.Qa },
      ],
    },
  ],

  solution: (v, r) => [
    `Trial flows: ${v.Qa / 1000} m³/s through B and ${g((v.Qin - v.Qa) / 1000)} m³/s through D.`,
    `Head losses: ABC, ${v.K1}(${v.Qa / 1000})² = ${g(r.h1)} m. ADC, ${v.K2}(${g((v.Qin - v.Qa) / 1000)})² = ${g(r.h2)} m. Left over: ${g(Math.max(r.h1, r.h2))} − ${g(Math.min(r.h1, r.h2))} = ${say(r.net)} m.`,
    `Correction: ΔQ = Σh/(2ΣKQ) = ${g(r.net)}/{2[${v.K1}(${v.Qa / 1000}) + ${v.K2}(${g((v.Qin - v.Qa) / 1000)})]} = ${g(r.net)}/${g(r.slope)} = ${g(r.dQ / 1000)} m³/s, or ${formatSig(r.dQ, 3)} L/s.`,
    `Path ${r.h1 > r.h2 ? 'ABC' : 'ADC'} loses more head, so it should carry less. Through B: ${v.Qa} ${r.h1 > r.h2 ? '−' : '+'} ${g(r.dQ)} = ${say(r.Qb)} L/s.`,
  ],

  refs: ['Hardy Cross method for a pipe network'],

  // Hand-solved: 500(0.06)² = 1.8; 800(0.04)² = 1.28; 0.52; 0.52/[2(30 + 32)] = 0.004194; 60 - 4.19 = 55.8.
  reference_instance: { vars: { Qin: 100, Qa: 60, K1: 500, K2: 800 }, answers: ['0.520', '4.19', '55.8'] },

  status: 'verified',
  bank_version: null,
};
