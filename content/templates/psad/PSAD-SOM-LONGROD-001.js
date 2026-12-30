// PSAD-SOM-LONGROD-001 — long steel rod in a shaft: stress at the top with its own weight, stretch, length for a given stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { longRod } from '../../../js/models/longRod.js';
import { figLongRod } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-LONGROD-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Long steel rod in a shaft: stress at the top with its own weight, stretch, length for a given stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 20, max: 40, step: 2, unit: 'mm' },
    L: { min: 150, max: 400, step: 10, unit: 'm' },
    P: { min: 10, max: 60, step: 2, unit: 'kN' },
    sa: { min: 110, max: 150, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the rod is safe and its own weight counts', test: (v) => { let r; try { r = longRod(v); } catch { return false; } return r.s <= 0.9 * v.sa && r.w >= 0.2 * r.s && r.p >= 20; } },
  ],

  stem: 'A round steel rod with a diameter of {d} mm hangs from the top of a dry vertical shaft and is {L} m long. A piece of equipment that weighs {P} kN hangs at its lower end. Steel weighs 77 kN/m³ and has E = 200 GPa.',

  figure: figLongRod,
  model: longRod,
  live: null,

  items: [
    {
      ask: 'Determine the largest tensile stress in the rod.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => r.p },
        { name: 'usedHalfWeight', value: (v, r) => r.p + r.w / 2 },
        { name: 'gaveOwnWeightOnly', value: (v, r) => r.w },
        { name: 'subtractedWeight', value: (v, r) => Math.abs(r.p - r.w) },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.p / 4 + r.w },
        { name: 'usedSquareSection', value: (v, r) => (1000 * v.P) / (v.d * v.d) + r.w },
        { name: 'doubledWeight', value: (v, r) => r.p + 2 * r.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
    {
      ask: 'Determine the total stretch of the rod.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => (r.p * v.L) / 200 },
        { name: 'usedLargestStress', value: (v, r) => (r.s * v.L) / 200 },
        { name: 'gaveWeightOnly', value: (v, r) => (r.w * v.L) / 400 },
        { name: 'usedThird', value: (v, r) => ((r.p + r.w / 3) * v.L) / 200 },
        { name: 'halfOfAll', value: (v, r) => (r.s * v.L) / 400 },
        { name: 'doubledWeight', value: (v, r) => ((r.p + 2 * r.w) * v.L) / 200 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'At what length of such a rod, with the same equipment, would the largest stress reach {sa} MPa?',
      pick: 'Lm', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutPump', value: (v, r) => v.sa / 0.077 },
        { name: 'usedMeanStress', value: (v, r) => 2 * r.Lm },
        { name: 'usedRatio', value: (v, r) => (v.L * v.sa) / r.s },
        { name: 'addedPump', value: (v, r) => (v.sa + r.p) / 0.077 },
        { name: 'subtractedTopStress', value: (v, r) => (v.sa - r.s) / 0.077 },
        { name: 'usedSpecificGravity', value: (v, r) => (v.sa - r.p) / 0.0981 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Lm) >= 0.04 * r.Lm,
    },
  ],

  solution: (v, r) => [
    `Area: ${g(r.A)} mm². The top carries the equipment and the whole rod. Equipment: ${v.P * 1000}/${g(r.A)} = ${g(r.p)} MPa. Rod: γL = 77(${v.L}) = ${77 * v.L} kPa = ${g(r.w)} MPa. Together ${say(r.s)} MPa.`,
    `The stress from the equipment is the same everywhere. That of the rod falls evenly from ${g(r.w)} MPa to zero, so its mean is one half. Stretch: (${g(r.p)} + ${g(r.w / 2)})(${v.L * 1000})/200 000 = ${say(r.y)} mm.`,
    `${v.sa} = ${g(r.p)} + 0.077L, so L = ${say(r.Lm)} m.`,
  ],

  refs: ['Strength of materials: axial load, own weight'],

  // Hand-solved: 56.1; 48.4; 1029.
  reference_instance: { vars: { d: 25, L: 200, P: 20, sa: 120 }, answers: ['56.1', '48.4', '1030'] },

  status: 'verified',
  bank_version: null,
};
