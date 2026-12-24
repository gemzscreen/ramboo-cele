// MSTE-CM-PAVER-001 — asphalt paver and plant: speed at which the paver never waits.
// Single item. Original scenario and wording (ROADMAP §3).
import { paverSpeed } from '../../../js/models/paverSpeed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-PAVER-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Asphalt paver and plant: speed at which the paver never waits',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Q: { min: 60, max: 180, step: 10, unit: 't/h' },
    w: { min: 3, max: 5, step: 0.5, unit: 'm' },
    t: { min: 40, max: 80, step: 5, unit: 'mm' },
    r: { min: 2.3, max: 2.45, step: 0.05, unit: 't/m³' },
  },
  constraints: [
    { rule: 'the speed is 1.5 to 7 m/min', test: (v) => { let r; try { r = paverSpeed(v); } catch { return false; } return r.v >= 1.5 && r.v <= 7; } },
  ],

  stem: 'An asphalt plant makes {Q} t of asphalt an hour, and enough trucks bring all of it to one paver. The paver lays a strip {w} m wide. After rolling, the layer is {t} mm thick and has a density of {r} t/m³.',

  figure: null,
  model: paverSpeed,
  live: null,

  items: [
    {
      ask: 'At what steady speed should the paver move, so that it uses the asphalt as fast as it comes?',
      pick: 'v', unit: 'm/min', sig: 3,
      distractors: [
        { name: 'leftOutDensity', value: (v, r) => r.v * v.r },
        { name: 'densityTwice', value: (v, r) => r.v / v.r },
        { name: 'widthTwice', value: (v, r) => r.v / v.w },
        { name: 'halfOnly', value: (v, r) => r.v / 2 },
        { name: 'leftOutWidth', value: (v, r) => r.v * v.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
  ],

  solution: (v, r) => [
    `The plant makes ${v.Q}/60 = ${g(v.Q / 60)} t a minute.`,
    `One meter of the strip takes ${v.w}(${v.t / 1000})(${v.r}) = ${g((v.w * v.t * v.r) / 1000)} t.`,
    `${g(v.Q / 60)}/${g((v.w * v.t * v.r) / 1000)} = ${say(r.v)} m/min. If the paver moves faster, it must stop and wait, and each stop leaves a bump in the road.`,
  ],

  refs: ['Construction methods: asphalt paving production'],

  // Hand-solved: 2/(4 x 0.05 x 2.4) = 4.17 m/min.
  reference_instance: { vars: { Q: 120, w: 4, t: 50, r: 2.4 }, answers: ['4.17'] },

  status: 'verified',
  bank_version: null,
};
