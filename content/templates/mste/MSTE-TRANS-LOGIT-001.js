// MSTE-TRANS-LOGIT-001 — logit model: share of travellers who take the bus.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { busShare } from '../../../js/models/busShare.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-LOGIT-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Logit model: share of travellers who take the bus',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    tb: { min: 40, max: 80, step: 5, unit: 'min' },
    cb: { min: 15, max: 45, step: 5, unit: 'pesos' },
    tc: { min: 25, max: 50, step: 5, unit: 'min' },
    cc: { min: 60, max: 160, step: 10, unit: 'pesos' },
  },
  constraints: [
    { rule: 'the bus is at least 10 minutes slower', test: (v) => v.tb >= v.tc + 10 },
    { rule: 'the share of the bus is 15 to 85% and not near one half', test: (v) => { let r; try { r = busShare(v); } catch { return false; } return r.bus >= 15 && r.bus <= 85 && Math.abs(r.bus - 50) >= 2; } },
  ],

  stem: 'Commuters between two towns can go by bus in {tb} minutes for ₱{cb} or by car in {tc} minutes at a cost of ₱{cc}. The utility of each mode is U = −0.05t − 0.02c, with the time t in minutes and the cost c in pesos. The choice between the two follows the logit model.',

  figure: null,
  model: busShare,
  live: null,

  items: [
    {
      ask: 'What percent of the commuters take the bus?',
      pick: 'bus', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveCarShare', value: (v, r) => 100 - r.bus },
        { name: 'comparedUtilities', value: (v, r) => (100 * r.Uc) / (r.Ub + r.Uc) },
        { name: 'leftOutCost', value: (v, r) => 100 / (1 + Math.exp(0.05 * (v.tb - v.tc))) },
        { name: 'leftOutTime', value: (v, r) => 100 / (1 + Math.exp(0.02 * (v.cb - v.cc))) },
        { name: 'splitByTime', value: (v, r) => (100 * v.tc) / (v.tb + v.tc) },
      ],
    },
  ],

  solution: (v, r) => [
    `Bus: U = −0.05(${v.tb}) − 0.02(${v.cb}) = ${g(r.Ub)}. Car: U = −0.05(${v.tc}) − 0.02(${v.cc}) = ${g(r.Uc)}.`,
    `Share of the bus: e<sup>U<sub>bus</sub></sup>/(e<sup>U<sub>bus</sub></sup> + e<sup>U<sub>car</sub></sup>) = 1/(1 + e<sup>U<sub>car</sub> − U<sub>bus</sub></sup>).`,
    `U<sub>car</sub> − U<sub>bus</sub> = ${g(r.Uc - r.Ub)}, so the share is 1/(1 + ${g(Math.exp(r.Uc - r.Ub))}) = ${g(r.bus / 100)}, or ${formatSig(r.bus, 3)}%.`,
  ],

  refs: ['Transportation planning: binary logit model of mode choice'],

  // Hand-solved: −2.9 and −3.1; 1/(1 + e^−0.2) = 0.5498.
  reference_instance: { vars: { tb: 50, cb: 20, tc: 30, cc: 80 }, answers: ['55.0'] },

  status: 'verified',
  bank_version: null,
};
