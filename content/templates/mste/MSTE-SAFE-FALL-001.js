// MSTE-SAFE-FALL-001 — clearance below a platform for a fall arrest system.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { fallClearance } from '../../../js/models/fallClearance.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-SAFE-FALL-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Fall protection: clearance needed below the platform',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Ll: { min: 1.2, max: 1.8, step: 0.1, unit: 'm' },
    dd: { min: 0.6, max: 1, step: 0.1, unit: 'm' },
    hd: { min: 1.4, max: 1.6, step: 0.1, unit: 'm' },
    sm: { min: 0.6, max: 1, step: 0.1, unit: 'm' },
    ha: { min: 1, max: 2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the lanyard is long enough to reach the anchor from the ring', test: (v) => v.Ll >= Math.abs(v.hd - v.ha) },
    { rule: 'free fall of the ring between 0.6 m and the usual limit of 1.8 m', test: (v) => v.Ll + v.hd - v.ha >= 0.6 && v.Ll + v.hd - v.ha <= 1.8 + 1e-9 },
  ],

  stem: 'A steel erector ties a {Ll} m lanyard to an anchor {ha} m above the working platform. In a fall the shock absorber can lengthen the lanyard by up to {dd} m. The ring at the back of the harness is {hd} m above the feet of the worker, and the feet must stop at least {sm} m above the nearest object below. Neglect the stretch of the harness.',

  figure: null,
  model: fallClearance,
  live: null,

  items: [
    {
      ask: 'Determine the clear height needed below the platform.',
      pick: 'clear', unit: 'm', sig: 3,
      distractors: [
        { name: 'ignoredHeightOfTheAnchor', value: (v, r) => r.clear + v.ha },
        { name: 'forgotTheMargin', value: (v, r) => r.clear - v.sm },
        { name: 'forgotTheShockAbsorber', value: (v, r) => r.clear - v.dd },
        { name: 'forgotHeightOfTheRing', value: (v, r) => r.clear - v.hd },
        { name: 'countedTheLanyardOnly', value: (v, r) => v.Ll + v.dd },
        { name: 'addedHeightOfTheAnchor', value: (v, r) => r.clear + 2 * v.ha },
      ],
    },
  ],

  solution: (v, r) => [
    `When the fall stops, the lanyard hangs straight down from the anchor and the ring is ${v.Ll} + ${v.dd} = ${g(v.Ll + v.dd)} m below it.`,
    `The feet are ${v.hd} m lower and need ${v.sm} m of margin: ${g(v.Ll + v.dd)} + ${v.hd} + ${v.sm} = ${g(r.below)} m below the anchor.`,
    `The anchor is ${v.ha} m above the platform, so the height needed below the platform is ${g(r.below)} − ${v.ha} = ${f(r.clear)} m.`,
  ],

  refs: ['Fall arrest: total fall distance measured from the anchor'],

  // Hand-solved: 1.6 + 1.0 + 1.5 + 0.9 = 5.0; 5.0 - 1.4 = 3.6.
  reference_instance: { vars: { Ll: 1.6, dd: 1, hd: 1.5, sm: 0.9, ha: 1.4 }, answers: ['3.60'] },

  status: 'verified',
  bank_version: null,
};
