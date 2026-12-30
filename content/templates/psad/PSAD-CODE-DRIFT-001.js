// PSAD-CODE-DRIFT-001 — storey in an earthquake: ratio of the secondary moment, inelastic drift, least stiffness.
// Situation. Original scenario and wording (ROADMAP §3).
import { secondDrift } from '../../../js/models/secondDrift.js';
import { figStoreyDrift } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-DRIFT-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Storey in an earthquake: ratio of the secondary moment, inelastic drift, least stiffness',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 4000, max: 24000, step: 200, unit: 'kN' },
    V: { min: 300, max: 2400, step: 20, unit: 'kN' },
    h: { min: 3, max: 4.5, step: 0.1, unit: 'm' },
    ds: { min: 5, max: 20, step: 0.5, unit: 'mm' },
    R: { min: 8, max: 8.5, step: 0.5, unit: '' },
    T: { min: 0.4, max: 1.3, step: 0.1, unit: 's' },
  },
  constraints: [
    { rule: 'the shear fits the load', test: (v) => v.V >= 0.06 * v.P && v.V <= 0.2 * v.P },
    { rule: 'a special moment frame', test: (v) => v.R === 8.5 },
    { rule: 'the period is not the limit', test: (v) => Math.abs(v.T - 0.7) >= 0.05 },
    { rule: 'the drift is near the limit', test: (v) => { let r; try { r = secondDrift(v); } catch { return false; } return r.dm >= 0.6 * r.lim && r.dm <= 1.5 * r.lim && Math.abs(r.dm - r.lim) >= 0.05 * r.lim; } },
  ],

  stem: 'In the analysis of a concrete frame building for earthquake, a storey {h} m high carries a shear of {V} kN. The floors above it bring down a gravity load of {P} kN, dead and live. Under the design seismic forces the storey sways by Δ<sub>S</sub> = {ds} mm. R = {R}, and the period of the building is {T} s. Use the rules of NSCP 2015, Section 208.',

  figure: figStoreyDrift,
  model: secondDrift,
  live: null,

  items: [
    {
      ask: 'The ratio of the secondary moment PΔ<sub>S</sub> to the primary moment decides whether the P-delta effect may be neglected. Determine this ratio.',
      pick: 'th', unit: '', sig: 3,
      distractors: [
        { name: 'inelasticDrift', value: (v, r) => (v.P * r.dm) / (v.V * 1000 * v.h) },
        { name: 'driftRatio', value: (v, r) => v.ds / (1000 * v.h) },
        { name: 'halfHeight', value: (v, r) => 2 * r.th },
        { name: 'inelasticNoSeven', value: (v, r) => v.R * r.th },
        { name: 'halfDrift', value: (v, r) => r.th / 2 },
        { name: 'reducedDrift', value: (v, r) => 0.7 * r.th },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.th) >= 0.03 * r.th,
    },
    {
      ask: 'Determine the largest inelastic drift Δ<sub>M</sub> of the storey.',
      pick: 'dm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noSeven', value: (v, r) => v.R * v.ds },
        { name: 'elastic', value: (v, r) => v.ds },
        { name: 'leftOutR', value: (v, r) => 0.7 * v.ds },
        { name: 'halfR', value: (v, r) => 0.5 * v.R * v.ds },
        { name: 'threeEighths', value: (v, r) => 0.375 * v.R * v.ds },
        { name: 'limit', value: (v, r) => r.lim },
        { name: 'eightTenths', value: (v, r) => 0.8 * v.R * v.ds },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dm) >= 0.03 * r.dm,
    },
    {
      ask: 'What least stiffness must the storey have to stay within the drift limit under the same shear?',
      pick: 'k', unit: 'kN/mm', sig: 3,
      distractors: [
        { name: 'presentOne', value: (v, r) => r.k0 },
        { name: 'otherLimit', value: (v, r) => (r.k * r.f) / (r.f === 0.02 ? 0.025 : 0.02) },
        { name: 'elasticLimit', value: (v, r) => v.V / r.lim },
        { name: 'noSeven', value: (v, r) => r.k / 0.7 },
        { name: 'tighterLimit', value: (v, r) => (r.k * r.f) / 0.015 },
        { name: 'halfR', value: (v, r) => (0.5 * r.k) / 0.7 },
        { name: 'squareRoot', value: (v, r) => r.k0 * Math.sqrt(r.dm / r.lim) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
  ],

  solution: (v, r) => [
    `Secondary moment: PΔ<sub>S</sub> = ${v.P}(${v.ds / 1000}) = ${g((v.P * v.ds) / 1000)} kN·m. Primary moment: Vh = ${v.V}(${v.h}) = ${g(v.V * v.h)} kN·m. The ratio is ${say(r.th)}. It is ${r.th <= 0.1 ? 'not more than 0.10, so the P-delta effect may be neglected in this storey' : 'more than 0.10, so the P-delta effect must be considered'}.`,
    `Δ<sub>M</sub> = 0.7RΔ<sub>S</sub> = 0.7(${v.R})(${v.ds}) = ${say(r.dm)} mm. The frame yields in a strong earthquake and sways much farther than the elastic analysis shows.`,
    `The period is ${v.T < 0.7 ? 'less than 0.7 s, so the limit is 0.025h' : '0.7 s or more, so the limit is 0.020h'} = ${g(r.lim)} mm. The elastic drift may then be ${g(r.lim)}/[0.7(${v.R})] = ${g(r.dmax)} mm. The stiffness must be at least ${v.V}/${g(r.dmax)} = ${say(r.k)} kN/mm. Now it is ${v.V}/${v.ds} = ${g(r.k0)} kN/mm, so the storey ${r.dm > r.lim ? 'must be made stiffer' : 'is stiff enough'}.`,
  ],

  refs: ['NSCP 2015, Section 208: storey drift and P-delta effects'],

  // Hand-solved: 12 000(10)/(900 x 3500) = 0.038095; 0.7(8.5)(10) = 59.5; 70/5.95 = 11.7647; 900/11.7647 = 76.5.
  reference_instance: { vars: { P: 12000, V: 900, h: 3.5, ds: 10, R: 8.5, T: 0.9 }, answers: ['0.0381', '59.5', '76.5'] },

  status: 'verified',
  bank_version: null,
};
