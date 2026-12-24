// MSTE-MAT-MATURITY-001 — maturity of concrete: days until the forms may be removed.
// Single item. Original scenario and wording (ROADMAP §3).
import { concreteMaturity } from '../../../js/models/concreteMaturity.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-MATURITY-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Maturity of concrete: days until the forms may be removed',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 5, max: 14, step: 1, unit: 'days' },
    t1: { min: 2, max: 4, step: 1, unit: 'days' },
    T1: { min: 18, max: 30, step: 1, unit: '°C' },
    T2: { min: 16, max: 34, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'the two temperatures differ by 4 °C or more', test: (v) => Math.abs(v.T1 - v.T2) >= 4 },
    { rule: '2 to 14 more days', test: (v) => { let r; try { r = concreteMaturity(v); } catch { return false; } return r.x >= 2 && r.x <= 14 && Math.abs(v.T2 - 23) >= 3; } },
  ],

  stem: 'In the laboratory, a concrete cured at 23 °C reaches the strength for removing the forms after {d} days. On the site, the same concrete was at {T1} °C during the first {t1} days, and after that it stays at {T2} °C. Use the maturity M = Σ(T + 10)Δt, with T in °C and Δt in days. Equal maturity means equal strength.',

  figure: null,
  model: concreteMaturity,
  live: null,

  items: [
    {
      ask: 'How many more days, after the first {t1}, must the concrete cure before the forms are removed?',
      pick: 'x', unit: 'days', sig: 3,
      distractors: [
        { name: 'leftOutDatum', value: (v, r) => (23 * v.d - v.T1 * v.t1) / v.T2 },
        { name: 'gaveTotalAge', value: (v, r) => r.x + v.t1 },
        { name: 'gaveCalendarDays', value: (v, r) => v.d - v.t1 },
        { name: 'leftOutFirstDays', value: (v, r) => r.M / (v.T2 + 10) },
        { name: 'usedFirstTemperature', value: (v, r) => (r.M - r.M1) / (v.T1 + 10) },
        { name: 'usedLaboratoryTemperature', value: (v, r) => (r.M - r.M1) / 33 },
        { name: 'usedMeanTemperature', value: (v, r) => (r.M - r.M1) / ((v.T1 + v.T2) / 2 + 10) },
        { name: 'subtractedDatum', value: (v, r) => (13 * v.d - (v.T1 - 10) * v.t1) / (v.T2 - 10) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.04 * r.x,
    },
  ],

  solution: (v, r) => [
    `Maturity wanted: (23 + 10)(${v.d}) = ${r.M} °C·days.`,
    `So far: (${v.T1} + 10)(${v.t1}) = ${r.M1} °C·days.`,
    `Still needed: ${r.M} − ${r.M1} = ${r.M - r.M1} °C·days at ${v.T2} + 10 = ${v.T2 + 10} °C·days per day: ${r.M - r.M1}/${v.T2 + 10} = ${say(r.x)} days.`,
  ],

  refs: ['Concrete technology: maturity method (Nurse-Saul)'],

  // Hand-solved: 117/42 = 2.79.
  reference_instance: { vars: { d: 7, t1: 3, T1: 28, T2: 32 }, answers: ['2.79'] },

  status: 'verified',
  bank_version: null,
};
