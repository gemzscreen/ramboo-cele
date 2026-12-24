// MSTE-SURV-SATLEVEL-001 — two points measured by satellite: difference of elevation with the geoid.
// Single item. Original scenario and wording (ROADMAP §3).
import { satelliteLevel } from '../../../js/models/satelliteLevel.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-SATLEVEL-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Two points measured by satellite: difference of elevation with the geoid',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    ha: { min: 55, max: 90, step: 0.01, unit: 'm' },
    hb: { min: 57, max: 99, step: 0.01, unit: 'm' },
    Na: { min: 44, max: 52, step: 0.01, unit: 'm' },
    Nb: { min: 44, max: 52, step: 0.01, unit: 'm' },
  },
  constraints: [
    { rule: 'B is 2 to 9 m higher, and the geoid matters', test: (v) => { let r; try { r = satelliteLevel(v); } catch { return false; } return r.H >= 2 && r.H <= 9 && Math.abs(r.dN) >= 0.12 && Math.abs(r.dN) <= 0.9 && Math.abs(r.dN) >= 0.03 * r.H; } },
  ],

  stem: 'A surveyor measures two points of a long drainage canal with a satellite receiver. The receiver gives heights above the ellipsoid: {ha:cm} m at point A and {hb:cm} m at point B. From a geoid model, the geoid lies {Na:cm} m above the ellipsoid at A and {Nb:cm} m above it at B. The flow of water depends on the elevations above the geoid.',

  figure: null,
  model: satelliteLevel,
  live: null,

  items: [
    {
      ask: 'How much higher is B than A in elevation?',
      pick: 'H', unit: 'm', sig: 3,
      distractors: [
        { name: 'noGeoid', value: (v, r) => r.dh },
        { name: 'addedGeoid', value: (v, r) => r.dh + r.dN },
        { name: 'geoidTwice', value: (v, r) => r.dh - 2 * r.dN },
        { name: 'ellipsoidMean', value: (v, r) => r.dh - r.dN / 2 },
        { name: 'geoidOnly', value: (v, r) => Math.abs(r.dN) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.02 * r.H,
    },
  ],

  solution: (v, r) => [
    `The elevation of a point is H = h − N, its height above the ellipsoid less the height of the geoid.`,
    `A: ${g(v.ha)} − ${g(v.Na)} = ${g(v.ha - v.Na)} m. B: ${g(v.hb)} − ${g(v.Nb)} = ${g(v.hb - v.Nb)} m.`,
    `B is ${g(v.hb - v.Nb)} − ${g(v.ha - v.Na)} = ${say(r.H)} m higher than A. Without the geoid the result would be ${g(r.dh)} m.`,
  ],

  refs: ['Surveying: satellite heights, geoid and ellipsoid'],

  // Hand-solved: 66.80 - 61.20 = 5.60; 48.55 - 48.10 = 0.45; 5.15.
  reference_instance: { vars: { ha: 61.2, hb: 66.8, Na: 48.1, Nb: 48.55 }, answers: ['5.15'] },

  status: 'verified',
  bank_version: null,
};
