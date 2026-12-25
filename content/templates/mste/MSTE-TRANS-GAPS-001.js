// MSTE-TRANS-GAPS-001 — cars that arrive at random: gaps in an hour that are long enough for a truck.
// Single item. Original scenario and wording (ROADMAP §3).
import { longGaps } from '../../../js/models/longGaps.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-GAPS-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-flow',
  archetype: 'Cars that arrive at random: gaps in an hour that are long enough for a truck',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 200, max: 900, step: 20, unit: 'veh/h' },
    T: { min: 7, max: 11, step: 0.5, unit: 's' },
  },
  constraints: [
    { rule: 'a truck does get out', test: (v) => { let r; try { r = longGaps(v); } catch { return false; } return r.N >= 40 && r.N <= 0.75 * v.q; } },
  ],

  stem: 'Trucks leave a site by a side road and turn into the near lane of a highway. Cars pass in this lane at random, {q} in an hour on average. A truck can enter only when the time between two cars is at least {T} s.',

  figure: null,
  model: longGaps,
  live: null,

  items: [
    {
      ask: 'How many such gaps are there in an hour, on average?',
      pick: 'N', unit: 'gaps', sig: 3,
      distractors: [
        { name: 'allGaps', value: (v, r) => v.q },
        { name: 'shortGaps', value: (v, r) => v.q - r.N },
        { name: 'gapsThatFit', value: (v, r) => (3600 / v.T) * r.p },
        { name: 'hourOverGap', value: (v, r) => 3600 / v.T },
        { name: 'twoGaps', value: (v, r) => v.q * r.p * r.p },
        { name: 'halfExponent', value: (v, r) => v.q * Math.sqrt(r.p) },
        { name: 'commonLogarithm', value: (v, r) => v.q * 10 ** (-(v.q * v.T) / 3600) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `In ${v.T} s, ${v.q}(${v.T})/3600 = ${g((v.q * v.T) / 3600)} cars arrive on average. When cars arrive at random, the chance that none comes in this time is e<sup>−${g((v.q * v.T) / 3600)}</sup> = ${g(r.p)}.`,
    `An hour has about ${v.q} gaps, one behind each car. Long enough: ${v.q}(${g(r.p)}) = ${say(r.N)}. A long gap may let several trucks enter, so the side road can carry more trucks than this number.`,
  ],

  refs: ['Traffic flow: random arrivals and gap acceptance'],

  // Hand-solved: 450(8)/3600 = 1; 450/e = 165.546.
  reference_instance: { vars: { q: 450, T: 8 }, answers: ['166'] },

  status: 'verified',
  bank_version: null,
};
