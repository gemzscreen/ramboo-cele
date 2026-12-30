// PSAD-SOM-RUBBERPAD-001 — rubber pad below a bridge girder that warms up: movement, force on the pier, thickness for a smaller force.
// Situation. Original scenario and wording (ROADMAP §3).
import { rubberPad } from '../../../js/models/rubberPad.js';
import { figRubberPad } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-RUBBERPAD-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Rubber pad below a bridge girder that warms up: movement, force on the pier, thickness for a smaller force',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 12, max: 50, step: 1, unit: 'm' },
    T: { min: 15, max: 35, step: 1, unit: '°C' },
    a: { min: 200, max: 400, step: 25, unit: 'mm' },
    b: { min: 300, max: 600, step: 50, unit: 'mm' },
    t: { min: 24, max: 60, step: 4, unit: 'mm' },
    G: { min: 0.7, max: 1.2, step: 0.05, unit: 'MPa' },
    F: { min: 8, max: 50, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the pad is not slanted by more than half of its thickness', test: (v) => { let r; try { r = rubberPad(v); } catch { return false; } return r.e <= 0.5 * v.t && r.e >= 0.12 * v.t; } },
    { rule: 'the wanted force is smaller', test: (v) => { let r; try { r = rubberPad(v); } catch { return false; } return v.F >= 0.5 * r.H && v.F <= 0.88 * r.H; } },
  ],

  stem: 'A steel bridge girder is {L} m long. Its left end is held in place. Its right end rests on a pad of rubber on a stiff pier, and the pad is glued to both. The pad is {a} mm long in the direction of the girder, {b} mm wide and {t} mm thick, with a shear modulus of {G} MPa. The girder becomes {T} °C warmer. The coefficient of thermal expansion of steel is 11.7 × 10⁻⁶ per °C. The pad is so soft that it hardly holds the girder back.',

  figure: figRubberPad,
  model: rubberPad,
  live: null,

  items: [
    {
      ask: 'By how much does the right end of the girder move?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'concrete', value: (v, r) => r.e * (9.9 / 11.7) },
        { name: 'halfLength', value: (v, r) => r.e / 2 },
        { name: 'bothWays', value: (v, r) => 2 * r.e },
        { name: 'tenfold', value: (v, r) => 10 * r.e },
        { name: 'quarter', value: (v, r) => 1.25 * r.e },
        { name: 'less', value: (v, r) => 0.75 * r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'What level force does the pad put on the pier?',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullShear', value: (v, r) => (v.G * v.a * v.b) / 1000 },
        { name: 'halfMove', value: (v, r) => r.H / 2 },
        { name: 'byLength', value: (v, r) => (v.G * v.b * v.t * r.e) / v.a / 1000 },
        { name: 'twice', value: (v, r) => 2 * r.H },
        { name: 'bending', value: (v, r) => (4 * r.H) / 3 },
        { name: 'stiffer', value: (v, r) => 3 * r.H },
        { name: 'thirds', value: (v, r) => (2 * r.H) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'How thick must the pad be if this force shall be only {F} kN?',
      pick: 'k', unit: 'mm', sig: 3,
      distractors: [
        { name: 'inverse', value: (v, r) => (v.t * v.F) / r.H },
        { name: 'difference', value: (v, r) => v.t * (2 - v.F / r.H) },
        { name: 'squareRoot', value: (v, r) => v.t * Math.sqrt(r.H / v.F) },
        { name: 'cubeRoot', value: (v, r) => v.t * Math.cbrt(r.H / v.F) },
        { name: 'extraOnly', value: (v, r) => r.k - v.t },
        { name: 'square', value: (v, r) => v.t * (r.H / v.F) ** 2 },
        { name: 'sameThickness', value: (v, r) => v.t + r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
  ],

  solution: (v, r) => [
    `Δ = αLΔT = 11.7 × 10⁻⁶(${v.L} × 1000)(${v.T}) = ${say(r.e)} mm.`,
    `The top of the pad moves by this amount and the bottom stays: shear strain ${g(r.e)}/${v.t} = ${g(r.e / v.t)}. Shear stress ${v.G}(${g(r.e / v.t)}) = ${g((v.G * r.e) / v.t)} MPa. H = ${g((v.G * r.e) / v.t)}(${v.a})(${v.b})/1000 = ${say(r.H)} kN.`,
    `For the same movement the force varies as 1/t: t = ${v.t}(${g(r.H)}/${v.F}) = ${say(r.k)} mm. If the girder were held at both ends instead, the force would be many times as large.`,
  ],

  refs: ['Strength of materials: shear strain, thermal movement'],

  // Hand-solved: 30 m, 30 deg, 300 x 400 x 40, 0.9 MPa, 20 kN: 10.53; 28.43; 56.86.
  reference_instance: { vars: { L: 30, T: 30, a: 300, b: 400, t: 40, G: 0.9, F: 20 }, answers: ['10.5', '28.4', '56.9'] },

  status: 'verified',
  bank_version: null,
};
