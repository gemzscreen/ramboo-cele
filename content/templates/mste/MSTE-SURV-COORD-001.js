// MSTE-SURV-COORD-001 — area of a four-sided lot from the coordinates of its corners.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { lotArea } from '../../../js/models/lotArea.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SURV-COORD-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Area of a four-sided lot from the coordinates of its corners',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    x2: { min: 60, max: 100, step: 5, unit: 'm' },
    y2: { min: 5, max: 20, step: 5, unit: 'm' },
    x3: { min: 70, max: 120, step: 5, unit: 'm' },
    y3: { min: 50, max: 90, step: 5, unit: 'm' },
    x4: { min: 10, max: 30, step: 5, unit: 'm' },
    y4: { min: 40, max: 80, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'corners are in order and the lot has no dent', test: (v) => v.x3 >= v.x2 - 10 && v.x3 !== v.x4 && (v.x3 - v.x2) * (v.y4 - v.y3) - (v.y3 - v.y2) * (v.x4 - v.x3) > 500 },
    { rule: 'corners 3 and 4 differ in north', test: (v) => v.y3 !== v.y4 },
  ],

  stem: 'A four-sided lot has corner 1 at the origin of a site grid. Going around the lot, the other corners are 2 ({x2} m E, {y2} m N), 3 ({x3} m E, {y3} m N) and 4 ({x4} m E, {y4} m N).',

  figure: null,
  model: lotArea,
  live: null,

  items: [
    {
      ask: 'Determine the area of the lot.',
      pick: 'area', unit: 'm²', sig: 3,
      distractors: [
        { name: 'leftOutOneHalf', value: (v, r) => 2 * r.area },
        { name: 'addedTheSums', value: (v, r) => (r.down + r.up) / 2 },
        { name: 'usedBoundingBox', value: (v, r) => Math.max(v.x2, v.x3) * Math.max(v.y3, v.y4) },
        { name: 'leftOutCornerFour', value: (v, r) => (v.x2 * v.y3 - v.y2 * v.x3) / 2 },
        { name: 'leftOutCornerTwo', value: (v, r) => (v.x3 * v.y4 - v.y3 * v.x4) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Twice the area is the sum of x<sub>i</sub>y<sub>i+1</sub> less the sum of y<sub>i</sub>x<sub>i+1</sub> around the lot. The products with corner 1 are zero.`,
    `First sum: ${v.x2}(${v.y3}) + ${v.x3}(${v.y4}) = ${r.down} m². Second sum: ${v.y2}(${v.x3}) + ${v.y3}(${v.x4}) = ${r.up} m².`,
    `Area = (${r.down} − ${r.up})/2 = ${say(r.area)} m².`,
  ],

  refs: ['Area by coordinates'],

  // Hand-solved: (80 × 70 + 95 × 60 - 15 × 95 - 70 × 20)/2 = 4237.5.
  reference_instance: { vars: { x2: 80, y2: 15, x3: 95, y3: 70, x4: 20, y4: 60 }, answers: ['4240'] },

  status: 'verified',
  bank_version: null,
};
