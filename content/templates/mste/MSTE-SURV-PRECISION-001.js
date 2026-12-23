// MSTE-SURV-PRECISION-001 — closed traverse: relative precision from its errors in latitude and departure.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { closurePrecision } from '../../../js/models/closurePrecision.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-PRECISION-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Closed traverse: relative precision from its errors in latitude and departure',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    lat: { min: 0.04, max: 0.3, step: 0.01, unit: 'm' },
    dep: { min: 0.04, max: 0.3, step: 0.01, unit: 'm' },
    P: { min: 400, max: 1800, step: 20, unit: 'm' },
  },
  constraints: [
    { rule: 'the precision is 1 in 2,000 to 1 in 12,000', test: (v) => { let r; try { r = closurePrecision(v); } catch { return false; } return r.N >= 2000 && r.N <= 12000; } },
    { rule: 'the two errors differ', test: (v) => Math.abs(v.lat - v.dep) >= 0.02 },
  ],

  stem: 'A closed traverse around a subdivision has a perimeter of {P:comma} m. The latitudes of its sides add up to {lat} m instead of zero, and the departures add up to {dep} m.',

  figure: null,
  model: closurePrecision,
  live: null,

  items: [
    {
      ask: 'The relative precision of the traverse is 1 in N. Determine N.',
      pick: 'N', unit: '', sig: 3,
      distractors: [
        { name: 'addedErrors', value: (v, r) => v.P / (v.lat + v.dep) },
        { name: 'usedLatitudeOnly', value: (v, r) => v.P / v.lat },
        { name: 'usedDepartureOnly', value: (v, r) => v.P / v.dep },
        { name: 'tookMeanOfErrors', value: (v, r) => (2 * v.P) / (v.lat + v.dep) },
        { name: 'leftOutRoot', value: (v, r) => v.P / (v.lat ** 2 + v.dep ** 2) },
        { name: 'usedDifferenceOfErrors', value: (v, r) => v.P / Math.abs(v.lat - v.dep) },
        { name: 'subtractedSquares', value: (v, r) => v.P / Math.sqrt(Math.abs(v.lat ** 2 - v.dep ** 2)) },
      ],
      valid: (x) => x > 500 && x < 40000,
    },
  ],

  solution: (v, r) => [
    `Linear error of closure: √(${v.lat}² + ${v.dep}²) = ${g(r.e)} m.`,
    `Relative precision: ${g(r.e)}/${v.P} = 1/${g(r.N)}, say 1 in ${formatSig(r.N, 3)}.`,
  ],

  refs: ['Surveying: error of closure and relative precision of a traverse'],

  // Hand-solved: √(0.0144 + 0.0256) = 0.2; 800/0.2 = 4000.
  reference_instance: { vars: { lat: 0.12, dep: 0.16, P: 800 }, answers: ['4000'] },

  status: 'verified',
  bank_version: null,
};
