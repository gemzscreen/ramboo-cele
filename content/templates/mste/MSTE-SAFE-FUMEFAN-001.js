// MSTE-SAFE-FUMEFAN-001 — engine that runs in a tunnel: fresh air that keeps carbon monoxide below its limit.
// Single item. Original scenario and wording (ROADMAP §3).
import { fumeFan } from '../../../js/models/fumeFan.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-FUMEFAN-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Engine that runs in a tunnel: fresh air that keeps carbon monoxide below its limit',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 5, max: 60, step: 1, unit: 'g/h' },
    L: { min: 20, max: 35, step: 1, unit: 'mg/m³' },
    K: { min: 3, max: 6, step: 0.5, unit: '' },
  },
  constraints: [
  ],

  stem: 'A compressor engine must run for a whole shift in a short tunnel. Its exhaust holds {E} g of carbon monoxide for each hour. The concentration in the air must not exceed {L} mg/m³. The fresh air holds none of this gas, and no other gas is to be considered. Because the fresh air does not mix well with the exhaust, the fan must give {K} times the flow that perfect mixing would need.',

  figure: null,
  model: fumeFan,
  live: null,

  items: [
    {
      ask: 'Which flow of fresh air must the fan give?',
      pick: 'Q', unit: 'm³/min', sig: 3,
      distractors: [
        { name: 'perfectMixing', value: (v, r) => r.q },
        { name: 'perHour', value: (v, r) => 60 * r.Q },
        { name: 'mixingDivided', value: (v, r) => r.q / v.K },
        { name: 'oneMore', value: (v, r) => (v.K + 1) * r.q },
        { name: 'oneLess', value: (v, r) => (v.K - 1) * r.q },
        { name: 'halfLimit', value: (v, r) => 2 * r.Q },
        { name: 'limitTimes', value: (v, r) => (v.E * v.L * v.K) / 60 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `Gas: ${v.E} g/h = ${g((1000 * v.E) / 60)} mg/min.`,
    `With perfect mixing each cubic meter that leaves may carry ${v.L} mg: ${g((1000 * v.E) / 60)}/${v.L} = ${g(r.q)} m³/min.`,
    `Fan: ${v.K}(${g(r.q)}) = ${say(r.Q)} m³/min. Carbon monoxide has no smell, so a gas meter must stay switched on. An electric compressor outside the tunnel removes the hazard itself.`,
  ],

  refs: ['Construction safety: ventilation, exposure limits'],

  // Hand-solved: 18 g/h, 25 mg/m3, 4: 300/25 = 12; 48.
  reference_instance: { vars: { E: 18, L: 25, K: 4 }, answers: ['48.0'] },

  status: 'verified',
  bank_version: null,
};
