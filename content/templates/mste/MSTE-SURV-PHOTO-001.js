// MSTE-SURV-PHOTO-001 — leaning image of a tower on an air photo: its height.
// Single item. Original scenario and wording (ROADMAP §3).
import { leaningImage } from '../../../js/models/leaningImage.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-PHOTO-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Leaning image of a tower on an air photo: its height',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 700, max: 1300, step: 50, unit: 'm' },
    R: { min: 50, max: 110, step: 1, unit: 'mm' },
    d: { min: 2, max: 9, step: 0.1, unit: 'mm' },
    f: { min: 152, max: 153, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the tower is 25 to 60 m high', test: (v) => { let r; try { r = leaningImage(v); } catch { return false; } return r.h >= 25 && r.h <= 60; } },
    { rule: 'the image is long enough', test: (v) => v.d >= 0.04 * v.R },
  ],

  stem: 'A vertical air photo was taken with a lens of {f} mm focal length from {H} m above flat ground. On the photo, the image of a water tower leans away from the center. The top of the tower is {R} mm from the photo center, and the image is {d} mm long from the foot to the top, measured straight away from the center.',

  figure: null,
  model: leaningImage,
  live: null,

  items: [
    {
      ask: 'How high is the tower?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'fromTheFoot', value: (v, r) => (v.d * v.H) / (v.R - v.d) },
        { name: 'byScale', value: (v, r) => (v.d * v.H) / v.f },
        { name: 'addedLength', value: (v, r) => (v.d * v.H) / (v.R + v.d) },
        { name: 'focalForHeight', value: (v, r) => (v.H * v.R) / v.f / 10 },
        { name: 'halfOnly', value: (v, r) => r.h / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.04 * r.h,
    },
  ],

  solution: (v, r) => [
    `Let H be the height of the camera, h that of the tower, R the photo distance from the center to the top and d the length of the image. The top appears at R = fX/(H − h) and the foot at R − d = fX/H, where X is the distance on the ground.`,
    `From these two, d/R = h/H. The focal length drops out.`,
    `h = ${v.d}(${v.H})/${v.R} = ${say(r.h)} m.`,
  ],

  refs: ['Surveying: photogrammetry, relief displacement'],

  // Hand-solved: 5(1000)/100.
  reference_instance: { vars: { H: 1000, R: 100, d: 5, f: 152 }, answers: ['50.0'] },

  status: 'verified',
  bank_version: null,
};
