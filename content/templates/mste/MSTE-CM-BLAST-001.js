// MSTE-CM-BLAST-001 — rock excavation: explosive for each cubic metre of a bench.
// Single item. Original scenario and wording (ROADMAP §3).
import { blastCharge } from '../../../js/models/blastCharge.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-BLAST-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Rock excavation: explosive for each cubic metre of a bench',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 2, max: 3.5, step: 0.1, unit: 'm' },
    S: { min: 2.5, max: 4.5, step: 0.1, unit: 'm' },
    H: { min: 6, max: 12, step: 0.5, unit: 'm' },
    J: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    T: { min: 1.8, max: 3.2, step: 0.1, unit: 'm' },
    d: { min: 75, max: 115, step: 5, unit: 'mm' },
    p: { min: 800, max: 1200, step: 50, unit: 'kg/m³' },
  },
  constraints: [
    { rule: 'a usual pattern and charge', test: (v) => { let r; try { r = blastCharge(v); } catch { return false; } return v.S >= v.B && v.S <= 1.5 * v.B && v.T >= 0.7 * v.B && r.F >= 0.25 && r.F <= 0.9; } },
  ],

  stem: 'A licensed blaster opens a road cut in rock with one bench {H} m high. The upright holes have a diameter of {d} mm. They stand {S} m apart along rows that are {B} m from each other. Each hole goes {J} m below the floor of the bench. Its top {T} m is filled with stone chips and the rest with explosive of {p} kg/m³.',

  figure: null,
  model: blastCharge,
  live: null,

  items: [
    {
      ask: 'How much explosive is used for each cubic metre of rock above the floor?',
      pick: 'F', unit: 'kg/m³', sig: 3,
      distractors: [
        { name: 'leftOutBelowFloor', value: (v, r) => (r.q * (v.H - v.T)) / r.V },
        { name: 'leftOutChips', value: (v, r) => (r.q * (v.H + v.J)) / r.V },
        { name: 'chargedBenchOnly', value: (v, r) => (r.q * v.H) / r.V },
        { name: 'rockBelowFloor', value: (v, r) => r.Q / (v.B * v.S * (v.H + v.J)) },
        { name: 'squareHole', value: (v, r) => (4 * r.F) / Math.PI },
        { name: 'chipsTwice', value: (v, r) => (r.q * (r.c - v.T)) / r.V },
        { name: 'squarePattern', value: (v, r) => r.Q / (v.B * v.B * v.H) },
        { name: 'spacingTwice', value: (v, r) => r.Q / (v.S * v.S * v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `Length of the charge: ${v.H} + ${v.J} − ${v.T} = ${g(r.c)} m. One metre holds π(${v.d / 1000})²/4 × ${v.p} = ${g(r.q)} kg, so a hole holds ${g(r.Q)} kg.`,
    `Each hole breaks ${v.B}(${v.S})(${v.H}) = ${g(r.V)} m³ of rock above the floor.`,
    `Explosive: ${g(r.Q)}/${g(r.V)} = ${say(r.F)} kg/m³. Blasters call this the powder factor.`,
  ],

  refs: ['Construction methods: rock excavation, powder factor'],

  // Hand-solved: 62.83/120 = 0.524.
  reference_instance: { vars: { B: 3, S: 4, H: 10, J: 1, T: 3, d: 100, p: 1000 }, answers: ['0.524'] },

  status: 'verified',
  bank_version: null,
};
