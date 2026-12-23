// MSTE-SURV-TRIGLEVEL-001 — trigonometric leveling over a long sight, with earth curvature and refraction.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { trigLevel } from '../../../js/models/trigLevel.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-TRIGLEVEL-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Trigonometric leveling over a long sight, with earth curvature and refraction',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 20, max: 250, step: 1, unit: 'm' },
    hi: { min: 1.35, max: 1.65, step: 0.05, unit: 'm' },
    hs: { min: 2.5, max: 8, step: 0.5, unit: 'm' },
    D: { min: 2, max: 6, step: 0.2, unit: 'km' },
    q: { min: 0.5, max: 2.5, step: 0.1, unit: '°' },
  },
  constraints: [
    { rule: 'the elevation is 250 m or less', test: (v) => { let r; try { r = trigLevel(v); } catch { return false; } return r.B <= 250; } },
    { rule: 'the correction shows in three digits', test: (v) => { let r; try { r = trigLevel(v); } catch { return false; } return r.B.toPrecision(3) !== (r.B - r.c).toPrecision(3); } },
  ],

  stem: 'A theodolite stands {hi} m above station A, which is at elevation {E} m. It sights the top of a signal {hs} m high on station B, {D} km away measured level, at a vertical angle of +{q}°. The effect of the curve of the earth and of refraction together is 0.0675D² m, with D in kilometers.',

  figure: null,
  model: trigLevel,
  live: null,

  items: [
    {
      ask: 'Determine the elevation of station B.',
      pick: 'B', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveTopOfSignal', value: (v, r) => r.B + v.hs },
        { name: 'addedSignal', value: (v, r) => r.B + 2 * v.hs },
        { name: 'subtractedRise', value: (v, r) => v.E + v.hi + r.c - v.hs - r.rise },
        { name: 'gaveDifference', value: (v, r) => r.B - v.E },
        { name: 'leftOutSignalAndInstrument', value: (v, r) => v.E + r.rise + r.c },
        { name: 'tookAngleAsPercent', value: (v, r) => v.E + v.hi - v.hs + r.c + 10 * v.D * v.q },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `Line of sight: 1000(${v.D}) tan ${v.q}° = ${g(r.rise)} m above the instrument.`,
    `Over ${v.D} km the ground falls away from the level line. The correction 0.0675(${v.D})² = ${g(r.c)} m is added.`,
    `Elevation of B: ${v.E} + ${v.hi} + ${g(r.rise)} + ${g(r.c)} − ${v.hs} = ${say(r.B)} m.`,
  ],

  refs: ['Surveying: trigonometric leveling, curvature and refraction'],

  // Hand-solved: 4000 tan 1° = 69.82; 0.0675(16) = 1.08; 100 + 1.5 + 69.82 + 1.08 − 2.5 = 170.
  reference_instance: { vars: { E: 100, hi: 1.5, hs: 2.5, D: 4, q: 1 }, answers: ['170'] },

  status: 'verified',
  bank_version: null,
};
