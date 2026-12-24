// HGE-HYDRO-SLOPINGTUBE-001 — sloping tube on a wide well: small air pressure, part from the well, slope for a scale.
// Situation. Original scenario and wording (ROADMAP §3).
import { inclinedTube } from '../../../js/models/inclinedTube.js';
import { figSlopingTube } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-SLOPINGTUBE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Sloping tube on a wide well: small air pressure, part from the well, slope for a scale',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 8, max: 25, step: 1, unit: '°' },
    L: { min: 80, max: 280, step: 5, unit: 'mm' },
    d: { min: 5, max: 9, step: 1, unit: 'mm' },
    D: { min: 30, max: 60, step: 5, unit: 'mm' },
    s: { min: 0.78, max: 0.92, step: 0.01, unit: '' },
    u: { min: 1.5, max: 3, step: 0.5, unit: 'Pa' },
  },
  constraints: [
    { rule: 'the well matters, but not much', test: (v) => { let r; try { r = inclinedTube(v); } catch { return false; } return r.er >= 4 && r.er <= 15; } },
    { rule: 'the new slope differs', test: (v) => { let r; try { r = inclinedTube(v); } catch { return false; } return r.qn >= 6 && r.qn <= 25 && Math.abs(r.qn - v.q) >= 0.1 * v.q; } },
  ],

  stem: 'A pressure gauge for the air duct of a tunnel has a well {D} mm in diameter. A tube {d} mm in inside diameter leaves it at a slope of {q}° from the horizontal. The gauge holds oil with a specific gravity of {s}. Use γ = 9.81 kN/m³ for water. The air of the duct presses on the oil in the well, and the tube is open to the atmosphere. The oil then moves {L} mm up along the tube from its zero mark.',

  figure: figSlopingTube,
  model: inclinedTube,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure of the air in the duct. Include the fall of the oil in the well.',
      pick: 'p', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'noWell', value: (v, r) => r.g * v.L * r.S },
        { name: 'vertical', value: (v, r) => r.g * v.L },
        { name: 'water', value: (v, r) => 9.81 * v.L * (r.S + r.a) },
        { name: 'cosine', value: (v, r) => r.g * v.L * Math.cos((v.q * Math.PI) / 180) },
        { name: 'subtracted', value: (v, r) => r.g * v.L * (r.S - r.a) },
        { name: 'diameterRatio', value: (v, r) => r.g * v.L * (r.S + v.d / v.D) },
        { name: 'tangent', value: (v, r) => r.g * v.L * (Math.tan((v.q * Math.PI) / 180) + 2 * r.a) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'The fall of the oil in the well is left out. By what percentage of the true pressure is the result too low?',
      pick: 'er', unit: '%', sig: 3,
      distractors: [
        { name: 'areaRatio', value: (v, r) => 100 * r.a },
        { name: 'ofSmaller', value: (v, r) => (100 * r.a) / (r.S - r.a) },
        { name: 'diameterRatio', value: (v, r) => (100 * v.d) / v.D },
        { name: 'twice', value: (v, r) => 2 * r.er },
        { name: 'halfOfIt', value: (v, r) => r.er / 2 },
        { name: 'notInclined', value: (v, r) => (100 * r.a) / (1 + r.a) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.er) >= 0.08 * r.er,
    },
    {
      ask: 'The slope of the tube can be changed. At what slope does each millimeter along the tube mean {u} Pa? Include the fall of the oil in the well.',
      pick: 'qn', unit: '°', sig: 3,
      distractors: [
        { name: 'noWell', value: (v, r) => (Math.asin(v.u / r.g) * 180) / Math.PI },
        { name: 'water', value: (v, r) => (Math.asin(v.u / 9.81) * 180) / Math.PI },
        { name: 'added', value: (v, r) => (Math.asin(v.u / r.g + r.a) * 180) / Math.PI },
        { name: 'proportion', value: (v, r) => (v.q * v.u * v.L) / r.p },
        { name: 'complement', value: (v, r) => 90 - r.qn },
        { name: 'present', value: (v, r) => v.q },
        { name: 'multipliedGravity', value: (v, r) => (Math.asin((v.u * v.s) / 9.81) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.qn) >= 0.03 * r.qn,
    },
  ],

  solution: (v, r) => [
    `The oil that enters the tube leaves the well, so the level in the well falls by L(d/D)² = ${v.L}(${v.d}/${v.D})² = ${g(v.L * r.a)} mm. The oil in the tube rises by L sin ${v.q}° = ${g(v.L * r.S)} mm. p = 9.81(${v.s})(${g(v.L * r.S)} + ${g(v.L * r.a)}) = ${say(r.p)} Pa. One millimeter of water is 9.81 Pa.`,
    `The fall in the well is ${g(v.L * r.a)} mm of the whole ${g(v.L * (r.S + r.a))} mm: ${say(r.er)}%. The flatter the tube, the more it matters.`,
    `For L = 1 mm: 9.81(${v.s})(sin θ + ${r.a.toFixed(4)}) = ${v.u}. sin θ = ${r.xn.toFixed(4)} and θ = ${say(r.qn)}°.`,
  ],

  refs: ['Hydraulics: manometers'],

  // Hand-solved: 0.83: 8.1423 Pa per mm; 0.0144 + sin 15 = 0.273219; 180 mm: 400.43; 5.2705%; 2/8.1423 - 0.0144 = 0.231231: 13.370.
  reference_instance: { vars: { q: 15, L: 180, d: 6, D: 50, s: 0.83, u: 2 }, answers: ['400', '5.27', '13.4'] },

  status: 'verified',
  bank_version: null,
};
