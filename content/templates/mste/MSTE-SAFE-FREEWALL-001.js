// MSTE-SAFE-FREEWALL-001 — new masonry wall without props in the wind: greatest height.
// Single item. Original scenario and wording (ROADMAP §3).
import { freeWall } from '../../../js/models/freeWall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-FREEWALL-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'New masonry wall without props in the wind: greatest height',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g: { min: 18, max: 23, step: 0.5, unit: 'kN/m³' },
    t: { min: 0.15, max: 0.3, step: 0.05, unit: 'm' },
    p: { min: 0.2, max: 0.8, step: 0.05, unit: 'kPa' },
    F: { min: 1.5, max: 2, step: 0.25, unit: '' },
  },
  constraints: [
    { rule: 'a height that is built in one go', test: (v) => { let r; try { r = freeWall(v); } catch { return false; } return r.H >= 0.6 && r.H <= 3.5; } },
  ],

  stem: 'Masons build a long, straight wall that has no props yet and no cross walls. It is {t} m thick and weighs {g} kN/m³. The fresh mortar takes no tension, so the wall stands by its weight alone. The wind may press on one side with {p} kPa. The factor of safety against tipping about the lower edge shall be {F}.',

  figure: null,
  model: freeWall,
  live: null,

  items: [
    {
      ask: 'How high may the wall be before it needs props?',
      pick: 'H', unit: 'm', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => v.F * r.H },
        { name: 'safetySquared', value: (v, r) => r.H / v.F },
        { name: 'noHalfWeight', value: (v, r) => 2 * r.H },
        { name: 'noHalfWind', value: (v, r) => r.H / 2 },
        { name: 'middleThird', value: (v, r) => (v.g * v.t * v.t) / (3 * v.p) },
        { name: 'squareRoot', value: (v, r) => Math.sqrt(r.H) },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.04 * r.H,
    },
  ],

  solution: (v, r) => [
    `For 1 m of wall: the weight ${v.g}(${v.t})H acts at half the thickness and holds the wall with a moment of ${v.g}(${v.t})²H/2 = ${g((v.g * v.t * v.t) / 2)}H.`,
    `The wind ${v.p}H acts at half the height and tips it with ${v.p}H²/2.`,
    `${g((v.g * v.t * v.t) / 2)}H = ${v.F}(${v.p})H²/2 gives H = ${say(r.H)} m. This is not much. New walls need props on both sides until the mortar is hard and the floor or the cross walls hold them, and nobody may stay in the zone where a wall could fall.`,
  ],

  refs: ['Construction safety: temporary stability of walls'],

  // Hand-solved: 21 kN/m3, 0.2 m, 0.4 kPa, 1.5: 0.84/0.6 = 1.4.
  reference_instance: { vars: { g: 21, t: 0.2, p: 0.4, F: 1.5 }, answers: ['1.40'] },

  status: 'verified',
  bank_version: null,
};
