// MSTE-SURV-LASTSIDE-001 — lot with one side that was not measured: its length from the other three.
// Single item. Original scenario and wording (ROADMAP §3).
import { lastSide } from '../../../js/models/lastSide.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-LASTSIDE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Lot with one side that was not measured: its length from the other three',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 60, max: 160, step: 5, unit: 'm' },
    b: { min: 60, max: 160, step: 5, unit: 'm' },
    c: { min: 60, max: 160, step: 5, unit: 'm' },
    A: { min: 5, max: 40, step: 1, unit: '°' },
    B: { min: 85, max: 125, step: 1, unit: '°' },
    C: { min: 175, max: 215, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'a clear last side', test: (v) => { let r; try { r = lastSide(v); } catch { return false; } return r.L >= 50 && r.L <= 220 && Math.abs(r.N) >= 10 && Math.abs(r.E) >= 10; } },
    { rule: 'no side runs exactly east or south', test: (v) => v.B !== 90 && v.C !== 180 },
  ],

  stem: 'A lot has four corners A, B, C and D. The side AB is {a} m long with an azimuth of {A}°, BC is {b} m long with {B}°, and CD is {c} m long with {C}°. All azimuths are measured clockwise from north. A pond made it impossible to measure the side DA.',

  figure: null,
  model: lastSide,
  live: null,

  items: [
    {
      ask: 'How long is the side DA?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'northOnly', value: (v, r) => Math.abs(r.N) },
        { name: 'eastOnly', value: (v, r) => Math.abs(r.E) },
        { name: 'sumOfParts', value: (v, r) => Math.abs(r.N) + Math.abs(r.E) },
        { name: 'leftOutLast', value: (v, r) => lastSide({ ...v, c: 1e-9 }).L },
        { name: 'signsLost', value: (v, r) => ((q) => Math.hypot(v.a * Math.cos(v.A * q) + v.b * Math.abs(Math.cos(v.B * q)) + v.c * Math.abs(Math.cos(v.C * q)), v.a * Math.sin(v.A * q) + v.b * Math.sin(v.B * q) + v.c * Math.abs(Math.sin(v.C * q))))(Math.PI / 180) },
        { name: 'leftOutFirst', value: (v, r) => lastSide({ ...v, a: 1e-9 }).L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Northings, L cos α: ${g(v.a * Math.cos((v.A * Math.PI) / 180))} + (${g(v.b * Math.cos((v.B * Math.PI) / 180))}) + (${g(v.c * Math.cos((v.C * Math.PI) / 180))}) = ${g(r.N)} m.`,
    `Eastings, L sin α: ${g(v.a * Math.sin((v.A * Math.PI) / 180))} + ${g(v.b * Math.sin((v.B * Math.PI) / 180))} + (${g(v.c * Math.sin((v.C * Math.PI) / 180))}) = ${g(r.E)} m.`,
    `The last side must bring both sums back to zero: DA = √[(${g(r.N)})² + (${g(r.E)})²] = ${say(r.L)} m. Its azimuth is ${r.z.toFixed(1)}°. Errors of the other sides stay hidden, because there is no closure left to check them.`,
  ],

  refs: ['Surveying: omitted measurements in a closed traverse'],

  // Hand-solved: N: 100 cos 10 + 120 cos 100 + 90 cos 190 = -10.9897; E: 17.3648 + 118.1769 - 15.6283 = 119.9134; 120.416.
  reference_instance: { vars: { a: 100, b: 120, c: 90, A: 10, B: 100, C: 190 }, answers: ['120'] },

  status: 'verified',
  bank_version: null,
};
