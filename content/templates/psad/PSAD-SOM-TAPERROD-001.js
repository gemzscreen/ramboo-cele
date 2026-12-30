// PSAD-SOM-TAPERROD-001 — round rod with a uniform taper: largest stress, stretch, rod of constant diameter with the same stretch.
// Situation. Original scenario and wording (ROADMAP §3).
import { taperedRod } from '../../../js/models/taperedRod.js';
import { figTaperedRod } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-TAPERROD-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Round rod with a uniform taper: largest stress, stretch, rod of constant diameter with the same stretch',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d1: { min: 16, max: 32, step: 1, unit: 'mm' },
    d2: { min: 24, max: 60, step: 1, unit: 'mm' },
    L: { min: 1, max: 3, step: 0.1, unit: 'm' },
    P: { min: 20, max: 120, step: 2, unit: 'kN' },
    E: { min: 200, max: 200, step: 1, unit: 'GPa' },
  },
  constraints: [
    { rule: 'a clear taper', test: (v) => v.d2 >= 1.4 * v.d1 && v.d2 <= 2.2 * v.d1 },
    { rule: 'the stress is 60 to 150 MPa', test: (v) => { let r; try { r = taperedRod(v); } catch { return false; } return r.s >= 60 && r.s <= 150; } },
  ],

  stem: 'A round steel rod {L} m long tapers uniformly from a diameter of {d2} mm at one end to {d1} mm at the other. A pull of {P} kN acts along its axis. E = {E} GPa. The taper is so slight that the stress is uniform over each section.',

  figure: figTaperedRod,
  model: taperedRod,
  live: null,

  items: [
    {
      ask: 'Determine the largest tensile stress in the rod.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'thickEnd', value: (v, r) => (4000 * v.P) / (Math.PI * v.d2 ** 2) },
        { name: 'meanDiameter', value: (v, r) => (16000 * v.P) / (Math.PI * (v.d1 + v.d2) ** 2) },
        { name: 'squareSection', value: (v, r) => (1000 * v.P) / v.d1 ** 2 },
        { name: 'usedRadius', value: (v, r) => (1000 * v.P) / (Math.PI * v.d1 ** 2) },
        { name: 'halfArea', value: (v, r) => 2 * r.s },
        { name: 'timesTaper', value: (v, r) => (r.s * v.d2) / v.d1 },
        { name: 'likeShear', value: (v, r) => (4 * r.s) / 3 },
        { name: 'productOfEnds', value: (v, r) => (4000 * v.P) / (Math.PI * v.d1 * v.d2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'By how much does the rod stretch?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'thinEnd', value: (v, r) => (4000 * v.P * v.L) / (Math.PI * v.E * v.d1 ** 2) },
        { name: 'thickEnd', value: (v, r) => (4000 * v.P * v.L) / (Math.PI * v.E * v.d2 ** 2) },
        { name: 'meanDiameter', value: (v, r) => (16000 * v.P * v.L) / (Math.PI * v.E * (v.d1 + v.d2) ** 2) },
        { name: 'meanOfEnds', value: (v, r) => ((4000 * v.P * v.L) / (Math.PI * v.E)) * (1 / v.d1 ** 2 + 1 / v.d2 ** 2) / 2 },
        { name: 'leftOutPi', value: (v, r) => (4000 * v.P * v.L) / (4 * v.E * v.d1 * v.d2) },
        { name: 'halfOnly', value: (v, r) => r.d / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.02 * r.d,
    },
    {
      ask: 'A second rod has the same length and a constant diameter. What diameter gives it the same stretch under this pull?',
      pick: 'du', unit: 'mm', sig: 3,
      distractors: [
        { name: 'mean', value: (v, r) => (v.d1 + v.d2) / 2 },
        { name: 'rootMeanSquare', value: (v, r) => Math.sqrt((v.d1 ** 2 + v.d2 ** 2) / 2) },
        { name: 'thinEnd', value: (v, r) => v.d1 },
        { name: 'harmonic', value: (v, r) => (2 * v.d1 * v.d2) / (v.d1 + v.d2) },
        { name: 'thickEnd', value: (v, r) => v.d2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.du) >= 0.012 * r.du,
    },
  ],

  solution: (v, r) => [
    `The stress is largest where the rod is thinnest: σ = 4P/(πd₁²) = 4(${1000 * v.P})/[π(${v.d1})²] = ${say(r.s)} MPa.`,
    `Adding the stretch of thin slices, δ = ∫P dx/(AE), gives δ = 4PL/(πEd₁d₂) = 4(${1000 * v.P})(${g(1000 * v.L)})/[π(${1000 * v.E})(${v.d1})(${v.d2})] = ${say(r.d)} mm. Working with the mean diameter would give ${g((16000 * v.P * v.L) / (Math.PI * v.E * (v.d1 + v.d2) ** 2))} mm, which is too little.`,
    `For a rod of constant diameter δ = 4PL/(πEd²). The two are equal when d² = d₁d₂, so d = √[${v.d1}(${v.d2})] = ${say(r.du)} mm.`,
  ],

  refs: ['Strength of materials: axial deformation of bars with a varying section'],

  // Hand-solved: 318; 1.41; 30.
  reference_instance: { vars: { d1: 18, d2: 32, L: 2, P: 30, E: 200 }, answers: ['118', '0.663', '24.0'] },

  status: 'verified',
  bank_version: null,
};
