// MSTE-TRANS-GRAVITY-001 — trips to a zone by the gravity model.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gravityTrips } from '../../../js/models/gravityTrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-TRANS-GRAVITY-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Gravity model of trip distribution with two destination zones',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 1000, max: 5000, step: 100, unit: 'trips' },
    A1: { min: 200, max: 1000, step: 50, unit: '' },
    t1: { min: 5, max: 20, step: 1, unit: 'min' },
    A2: { min: 200, max: 1000, step: 50, unit: '' },
    t2: { min: 5, max: 20, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'zone 1 gets 25% to 80% of the trips, not close to one half', test: (v) => { const s = gravityTrips(v).share; return s >= 0.25 && s <= 0.8 && Math.abs(s - 0.5) >= 0.04; } },
    { rule: 'travel times differ by at least 3 min', test: (v) => Math.abs(v.t1 - v.t2) >= 3 },
  ],

  stem: 'A housing district produces {P} shopping trips a day, all of which go to one of two commercial zones. Zone 1 has an attraction index of {A1} and is {t1} minutes away. Zone 2 has an attraction index of {A2} and is {t2} minutes away. The trips are shared by the gravity model, with a friction factor equal to 1/t².',

  figure: null,
  model: gravityTrips,
  live: null,

  items: [
    {
      ask: 'About how many trips a day go to Zone 1?',
      pick: 'T1', unit: 'trips', sig: 3,
      distractors: [
        { name: 'gaveZone2', value: (v, r) => r.T2 },
        { name: 'forgotToSquareTime', value: (v, r) => (v.P * v.A1 / v.t1) / (v.A1 / v.t1 + v.A2 / v.t2) },
        { name: 'ignoredTravelTime', value: (v, r) => (v.P * v.A1) / (v.A1 + v.A2) },
        { name: 'ignoredAttraction', value: (v, r) => (v.P / v.t1 ** 2) / (1 / v.t1 ** 2 + 1 / v.t2 ** 2) },
        { name: 'splitEqually', value: (v, r) => v.P / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Weight of each zone, A/t²: Zone 1 ${v.A1}/${v.t1}² = ${g(r.w1)}; Zone 2 ${v.A2}/${v.t2}² = ${g(r.w2)}.`,
    `Share of Zone 1: ${g(r.w1)}/(${g(r.w1)} + ${g(r.w2)}) = ${g(r.share)}.`,
    `Trips to Zone 1: ${v.P}(${g(r.share)}) = ${say(r.T1)} a day. The rest, about ${f(r.T2)}, go to Zone 2.`,
  ],

  refs: ['Transportation planning: gravity model, Tij = Pi AjFij/Σ(AjFij)'],

  // Hand-solved: 400/25 = 16; 900/100 = 9; 2000(16/25) = 1280.
  reference_instance: { vars: { P: 2000, A1: 400, t1: 5, A2: 900, t2: 10 }, answers: ['1280'] },

  status: 'verified',
  bank_version: null,
};
