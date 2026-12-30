// PSAD-PSC-TOPPING-001 — precast plank with a topping: bottom stress before and after the topping, live load for zero stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { toppedPlank } from '../../../js/models/toppedPlank.js';
import { figToppedPlank } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-TOPPING-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Precast plank with a topping: bottom stress before and after the topping, live load for zero stress',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 600, max: 1400, step: 50, unit: 'kN' },
    e: { min: 20, max: 45, step: 5, unit: 'mm' },
    b: { min: 1200, max: 1200, step: 1, unit: 'mm' },
    h: { min: 150, max: 220, step: 10, unit: 'mm' },
    t: { min: 50, max: 80, step: 5, unit: 'mm' },
    L: { min: 6, max: 10, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the stresses are 2 to 16 MPa and the live load 2 to 10 kPa', test: (v) => { let r; try { r = toppedPlank(v); } catch { return false; } return r.s1 >= 4 && r.s1 <= 16 && r.s2 >= 2 && r.q >= 2 && r.q <= 10; } },
    { rule: 'the tendons stay in the plank', test: (v) => v.e <= 0.5 * v.h - 40 },
    { rule: 'the top of the plank alone stays below 1 MPa of tension', test: (v) => { let r; try { r = toppedPlank(v); } catch { return false; } return (1000 * v.P) / (v.b * v.h) - (1000 * v.P * v.e) / r.Z + (1e6 * r.M1) / r.Z >= -1; } },
  ],

  stem: 'A precast prestressed plank is {b} mm wide and {h} mm deep and spans {L} m as a simple beam. Straight tendons lie {e} mm below its center and keep a force of {P} kN after all losses. A topping of {t} mm is cast on it without shores. After it hardens, the plank and the topping work as one section. Both have the same concrete, with a unit weight of 24 kN/m³. Give compression as positive.',

  figure: figToppedPlank,
  model: toppedPlank,
  live: null,

  items: [
    {
      ask: 'Determine the stress at the bottom at midspan before the topping is cast.',
      pick: 's1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => r.p },
        { name: 'leftOutEccentricity', value: (v, r) => Math.abs((1000 * v.P) / (v.b * v.h) - (1e6 * r.M1) / r.Z) },
        { name: 'addedWeight', value: (v, r) => r.p + (1e6 * r.M1) / r.Z },
        { name: 'withTopping', value: (v, r) => r.s2 },
        { name: 'stressAtTop', value: (v, r) => Math.abs((1000 * v.P) / (v.b * v.h) - (1000 * v.P * v.e) / r.Z + (1e6 * r.M1) / r.Z) },
        { name: 'onlyBendingPart', value: (v, r) => (1000 * v.P * v.e) / r.Z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.03 * r.s1,
    },
    {
      ask: 'Determine this stress just after the topping is cast, while it is still wet.',
      pick: 's2', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedWholeSection', value: (v, r) => r.s1 - (1e6 * r.M2) / r.S },
        { name: 'noChange', value: (v, r) => r.s1 },
        { name: 'addedTopping', value: (v, r) => r.s1 + (1e6 * r.M2) / r.Z },
        { name: 'leftOutPlank', value: (v, r) => r.p - (1e6 * r.M2) / r.Z },
        { name: 'toppingTwice', value: (v, r) => Math.abs(r.s1 - (2e6 * r.M2) / r.Z) },
        { name: 'onlyTopping', value: (v, r) => (1e6 * r.M2) / r.Z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s2) >= 0.03 * r.s2,
    },
    {
      ask: 'Determine the live load that brings the stress at the bottom to zero.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedPlankAlone', value: (v, r) => (r.q * r.Z) / r.S },
        { name: 'gaveLoadPerMetre', value: (v, r) => (r.q * v.b) / 1000 },
        { name: 'usedStressBeforeTopping', value: (v, r) => (r.q * r.s1) / r.s2 },
        { name: 'usedCantilever', value: (v, r) => r.q / 4 },
        { name: 'leftOutBothWeights', value: (v, r) => (r.q * r.p) / r.s2 },
        { name: 'usedTwelve', value: (v, r) => 1.5 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `Prestress at the bottom: ${1000 * v.P}/(${v.b} × ${v.h}) + ${1000 * v.P}(${v.e})/${g(r.Z / 1e6)}×10⁶ = ${g(r.p)} MPa. The plank weighs ${g((24 * v.b * v.h) / 1e6)} kN/m, a moment of ${g(r.M1)} kN·m, which takes away ${g((1e6 * r.M1) / r.Z)} MPa. Left: ${say(r.s1)} MPa.`,
    `Wet topping has no strength, so the plank alone carries it: ${g(r.M2)} kN·m or ${g((1e6 * r.M2) / r.Z)} MPa. Left: ${say(r.s2)} MPa.`,
    `Now the section is ${v.h + v.t} mm deep with S = ${g(r.S / 1e6)}×10⁶ mm³. The live load may add a moment of ${g(r.s2)}(${g(r.S / 1e6)}) = ${g(r.Ml)} kN·m. w = 8(${g(r.Ml)})/${v.L}² = ${g((8 * r.Ml) / v.L / v.L)} kN/m, or ${say(r.q)} kPa on ${v.b / 1000} m.`,
  ],

  refs: ['Prestressed concrete: composite sections, unshored construction'],

  // Hand-solved: 6.12; 3.18; 4.38.
  reference_instance: { vars: { P: 900, e: 35, b: 1200, h: 150, t: 75, L: 7 }, answers: ['6.12', '3.18', '4.38'] },

  status: 'verified',
  bank_version: null,
};
