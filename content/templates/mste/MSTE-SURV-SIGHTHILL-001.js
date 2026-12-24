// MSTE-SURV-SIGHTHILL-001 — line of sight between two peaks: height over a hill between them.
// Single item. Original scenario and wording (ROADMAP §3).
import { sightHill } from '../../../js/models/sightHill.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-SIGHTHILL-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Line of sight between two peaks: height over a hill between them',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 200, max: 700, step: 5, unit: 'm' },
    b: { min: 200, max: 700, step: 5, unit: 'm' },
    h: { min: 180, max: 700, step: 5, unit: 'm' },
    d1: { min: 5, max: 18, step: 0.5, unit: 'km' },
    d2: { min: 5, max: 18, step: 0.5, unit: 'km' },
  },
  constraints: [
    { rule: 'the hill is not in the middle', test: (v) => Math.abs(v.d1 - v.d2) >= 3 && Math.abs(v.b - v.a) >= 40 && Math.abs(v.b - v.a) <= 200 },
    { rule: 'the sight passes over the hill', test: (v) => { let r; try { r = sightHill(v); } catch { return false; } return r.c >= 4 && r.c <= 40 && r.u >= 0.12 * r.c; } },
  ],

  stem: 'An instrument on one mountain is at an elevation of {a} m. It must see a target on another mountain at an elevation of {b} m. A hill with its top at {h} m lies on the line between them, {d1} km from the instrument and {d2} km from the target. At a point between two stations, the curvature of the earth and the refraction of the air together lower the line of sight by 0.0675d<sub>1</sub>d<sub>2</sub>, in meters, with the distances to the two stations in kilometers.',

  figure: null,
  model: sightHill,
  live: null,

  items: [
    {
      ask: 'How high does the line of sight pass above the top of the hill?',
      pick: 'c', unit: 'm', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => r.z - v.h },
        { name: 'dropAdded', value: (v, r) => r.z + r.u - v.h },
        { name: 'distancesSwapped', value: (v, r) => v.a + ((v.b - v.a) * v.d2) / (v.d1 + v.d2) - r.u - v.h },
        { name: 'squareOfFirst', value: (v, r) => r.z - 0.0675 * v.d1 ** 2 - v.h },
        { name: 'squareOfSecond', value: (v, r) => r.z - 0.0675 * v.d2 ** 2 - v.h },
        { name: 'meanElevation', value: (v, r) => (v.a + v.b) / 2 - r.u - v.h },
        { name: 'halfDrop', value: (v, r) => r.z - r.u / 2 - v.h },
        { name: 'twiceDrop', value: (v, r) => r.z - 2 * r.u - v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
  ],

  solution: (v, r) => [
    `The straight line has an elevation of ${v.a} + (${v.b} − ${v.a})(${v.d1})/(${v.d1} + ${v.d2}) = ${g(r.z)} m at the hill. The earth and the air take 0.0675(${v.d1})(${v.d2}) = ${g(r.u)} m from it. The line of sight passes at ${g(r.z - r.u)} m, which is ${say(r.c)} m above the top of the hill. Trees on the hill may still be in the way, so a surveyor looks at the place first.`,
  ],

  refs: ['Surveying: intervisibility of stations'],

  // Hand-solved: 300 and 390 m, 8 and 12 km: 336; 6.48; over 318: 11.52.
  reference_instance: { vars: { a: 300, b: 390, h: 318, d1: 8, d2: 12 }, answers: ['11.5'] },

  status: 'verified',
  bank_version: null,
};
