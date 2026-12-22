// MSTE-QS-TIES-001 — mass of column ties for a building storey.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tieMass } from '../../../js/models/tieMass.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => tieMass({ ...v, rho: 7850 });

export default {
  id: 'MSTE-QS-TIES-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Quantity of reinforcing steel: total mass of column ties for a storey',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 6, max: 20, step: 1, unit: 'columns' },
    H: { min: 2.4, max: 3.6, step: 0.3, unit: 'm' },
    s: { min: 100, max: 150, step: 50, unit: 'mm' },
    Lc: { min: 1.2, max: 2, step: 0.1, unit: 'm' },
    db: { min: 10, max: 12, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: 'spacing divides the height evenly', test: (v) => Number.isInteger(Math.round(v.H * 1000) / v.s) },
  ],

  stem: 'The ground floor of a school building has {N} identical columns. In each one, {db} mm diameter ties are placed at {s} mm on centres over a length of {H} m, with '
    + 'a tie at each end of that length. The cut length of one tie, hooks included, is {Lc} m. Steel has a density of 7850 kg/m³.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the total mass of ties for the columns, without allowance for waste.',
      pick: 'mass', unit: 'kg', sig: 3,
      distractors: [
        { name: 'forgotTheExtraTie', value: (v, r) => (r.mass * (r.perColumn - 1)) / r.perColumn },
        { name: 'forgotPiOverFour', value: (v, r) => (r.mass * 4) / Math.PI },
        { name: 'countedOneColumnOnly', value: (v, r) => r.mass / v.N },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.mass },
        { name: 'countedTwoExtraTies', value: (v, r) => (r.mass * (r.perColumn + 1)) / r.perColumn },
      ],
    },
  ],

  solution: (v, r) => [
    `Ties in one column: ${v.H}/${v.s / 1000} + 1 = ${r.perColumn}. The spaces number one less than the ties.`,
    `Total length: ${v.N}(${r.perColumn})(${v.Lc}) = ${g(r.length)} m.`,
    `Mass per metre of ${v.db} mm bar: (π/4)(${v.db / 1000})²(7850) = ${g(r.unitMass)} kg/m.`,
    `Total mass = ${g(r.length)}(${g(r.unitMass)}) = ${f(r.mass)} kg.`,
  ],

  refs: ['Quantity surveying: bars at spacing s over a length H number H/s + 1', 'Mass of a round bar: (π/4)d² × 7850 kg/m³'],

  // Hand-solved: 3.0/0.15 + 1 = 21; 10(21)(1.4) = 294 m; 0.616538 kg/m; 181.26 kg.
  reference_instance: { vars: { N: 10, H: 3, s: 150, Lc: 1.4, db: 10 }, answers: ['181'] },

  status: 'verified',
  bank_version: null,
};
