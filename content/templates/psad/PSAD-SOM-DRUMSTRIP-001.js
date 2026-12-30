// PSAD-SOM-DRUMSTRIP-001 — steel strip wound on a drum: bending stress, moment, least drum.
// Situation. Original scenario and wording (ROADMAP §3).
import { drumStrip } from '../../../js/models/drumStrip.js';
import { figDrumStrip } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-DRUMSTRIP-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Steel strip wound on a drum: bending stress, moment, least drum',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 0.5, max: 3, step: 0.1, unit: 'mm' },
    b: { min: 20, max: 80, step: 5, unit: 'mm' },
    D: { min: 400, max: 2400, step: 50, unit: 'mm' },
    Y: { min: 300, max: 700, step: 10, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the strip stays elastic, with a clear margin', test: (v) => { let r; try { r = drumStrip(v); } catch { return false; } return r.s >= 0.4 * v.Y && r.s <= 0.85 * v.Y; } },
  ],

  stem: 'A straight strip of steel for strapping is {b} mm wide and {t} mm thick. One layer of it is wound on a drum with a diameter of {D} mm. The strip lies flat on the drum. The modulus of elasticity is 200 GPa and the yield stress is {Y} MPa. Neglect the pull in the strip.',

  figure: figDrumStrip,
  model: drumStrip,
  live: null,

  items: [
    {
      ask: 'Determine the largest bending stress in the strip.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'halfThickness', value: (v, r) => r.s / 2 },
        { name: 'radius', value: (v, r) => 2 * r.s },
        { name: 'quarter', value: (v, r) => r.s / 4 },
        { name: 'fifth', value: (v, r) => 0.8 * r.s },
        { name: 'third', value: (v, r) => r.s / 3 },
        { name: 'more', value: (v, r) => 1.25 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'Determine the bending moment in the strip on the drum.',
      pick: 'M', unit: 'N·m', sig: 3,
      distractors: [
        { name: 'plastic', value: (v, r) => 1.5 * r.M },
        { name: 'noSix', value: (v, r) => (r.s * v.b * v.t * v.t) / 12000 },
        { name: 'diameter', value: (v, r) => 2 * r.M },
        { name: 'flat', value: (v, r) => (r.s * v.t * v.b * v.b) / 6000 },
        { name: 'third', value: (v, r) => (r.s * v.b * v.t * v.t) / 3000 * 1.5 },
        { name: 'atYield', value: (v, r) => (v.Y * v.b * v.t * v.t) / 6000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'What is the smallest diameter of a drum on which the strip does not yield?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => r.d / 2 },
        { name: 'twice', value: (v, r) => 2 * r.d },
        { name: 'allowable', value: (v, r) => 1.67 * r.d },
        { name: 'proportionWrong', value: (v, r) => (v.D * v.Y) / r.s },
        { name: 'sixtyPercent', value: (v, r) => r.d / 0.6 * 0.75 },
        { name: 'less', value: (v, r) => 0.66 * r.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `The middle of the strip is bent to the radius ρ = (${v.D} + ${v.t})/2 = ${g((v.D + v.t) / 2)} mm. The outer face is t/2 from the middle: σ = E(t/2)/ρ = 200 000(${g(v.t / 2)})/${g((v.D + v.t) / 2)} = ${say(r.s)} MPa. The width does not count.`,
    `M = σbt²/6 = ${g(r.s)}(${v.b})(${v.t})²/6 = ${g(1000 * r.M)} N·mm = ${say(r.M)} N·m.`,
    `At yield: D + t = Et/F<sub>y</sub> = 200 000(${v.t})/${v.Y} = ${g((200000 * v.t) / v.Y)} mm, so D = ${say(r.d)} mm. Taking the radius as D/2 changes these results by less than 1%. On a smaller drum the strip keeps a permanent bend when it is unwound. A wire rope is made of thin wires for the same reason.`,
  ],

  refs: ['Strength of materials: bending stress and curvature'],

  // Hand-solved: 1.5 mm, 40 mm, 1200 mm, 400 MPa: 249.7; 3.745; 748.5.
  reference_instance: { vars: { t: 1.5, b: 40, D: 1200, Y: 420 }, answers: ['250', '3.75', '713'] },

  status: 'verified',
  bank_version: null,
};
