// MSTE-SAFE-VIBRATION-001 — worker with a drill and a breaker: time left before the vibration limit.
// Single item. Original scenario and wording (ROADMAP §3).
import { vibrationDose } from '../../../js/models/vibrationDose.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-VIBRATION-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Worker with a drill and a breaker: time left before the vibration limit',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a1: { min: 5, max: 12, step: 1, unit: 'm/s²' },
    a2: { min: 10, max: 20, step: 1, unit: 'm/s²' },
    t1: { min: 0.5, max: 2.5, step: 0.25, unit: 'h' },
    A: { min: 5, max: 5, step: 1, unit: 'm/s²' },
  },
  constraints: [
    { rule: 'the breaker shakes harder', test: (v) => v.a2 >= v.a1 + 2 },
    { rule: 'the drill uses 20 to 75% of the day', test: (v) => { let r; try { r = vibrationDose(v); } catch { return false; } return r.used >= 0.2 && r.used <= 0.75; } },
    { rule: 'some useful time is left', test: (v) => { let r; try { r = vibrationDose(v); } catch { return false; } return r.t2 >= 0.25; } },
  ],

  stem: 'Tools that shake can harm the blood vessels and nerves of the hands. A site rule limits the daily vibration value to A = {A} m/s², where A = √[(a₁²t₁ + a₂²t₂)/8], and t₁ and t₂ are the hours of use of the two tools. A worker has used a drill with a₁ = {a1} m/s² for {t1} h. For the rest of the job a breaker with a₂ = {a2} m/s² is needed.',

  figure: null,
  model: vibrationDose,
  live: null,

  items: [
    {
      ask: 'For how many hours may this worker use the breaker today?',
      pick: 't2', unit: 'h', sig: 3,
      distractors: [
        { name: 'breakerAlone', value: (v, r) => r.alone },
        { name: 'notSquared', value: (v, r) => (8 * v.A - v.a1 * v.t1) / v.a2 },
        { name: 'timeSubtracted', value: (v, r) => Math.abs(r.alone - v.t1) },
        { name: 'restOfDay', value: (v, r) => 8 - v.t1 },
        { name: 'halfOnly', value: (v, r) => r.t2 / 2 },
        { name: 'byShare', value: (v, r) => ((1 - v.t1 / 8) * 8 * v.A * v.A) / (v.a2 * v.a2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t2) >= 0.03 * r.t2,
    },
  ],

  solution: (v, r) => [
    `The whole day allows A²(8) = ${v.A}²(8) = ${8 * v.A * v.A}.`,
    `The drill has used ${v.a1}²(${v.t1}) = ${g(v.a1 ** 2 * v.t1)} of it, which is ${g(100 * r.used)}%.`,
    `t₂ = (${8 * v.A * v.A} − ${g(v.a1 ** 2 * v.t1)})/${v.a2}² = ${say(r.t2)} h, or about ${Math.floor(60 * r.t2)} minutes. The squares make a tool that shakes twice as hard use up the day four times as fast.`,
  ],

  refs: ['Occupational safety and health: hand-arm vibration'],

  // Hand-solved: (200 - 64)/144 = 0.944 h.
  reference_instance: { vars: { a1: 8, a2: 12, t1: 1, A: 5 }, answers: ['0.944'] },

  status: 'verified',
  bank_version: null,
};
