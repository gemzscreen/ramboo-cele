// MSTE-PHYS-CIRCUIT-001 — current in one branch of a series-parallel circuit.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { branchCurrent } from '../../../js/models/branchCurrent.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-PHYS-CIRCUIT-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Series-parallel resistors: current in one parallel branch',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 12, max: 48, step: 6, unit: 'V' },
    R1: { min: 2, max: 10, step: 1, unit: 'Ω' },
    R2: { min: 4, max: 20, step: 1, unit: 'Ω' },
    R3: { min: 4, max: 20, step: 1, unit: 'Ω' },
  },
  constraints: [
    { rule: 'the two branch resistances differ by at least 20%', test: (v) => Math.abs(v.R2 / v.R3 - 1) >= 0.2 && Math.abs(v.R3 / v.R2 - 1) >= 0.2 },
  ],

  stem: 'The warning lights of a road barricade run on a {V} V battery of negligible internal resistance. A {R1} Ω resistor is in series with two lamps, A and B, that are connected in parallel with each other. Lamp A has a resistance of {R2} Ω and lamp B {R3} Ω.',

  figure: null,
  model: branchCurrent,
  live: null,

  items: [
    {
      ask: 'Determine the current through lamp A.',
      pick: 'I2', unit: 'A', sig: 3,
      distractors: [
        { name: 'gaveTotalCurrent', value: (v, r) => r.I },
        { name: 'gaveOtherLamp', value: (v, r) => r.I3 },
        { name: 'splitCurrentEqually', value: (v, r) => r.I / 2 },
        { name: 'ignoredSeriesResistor', value: (v, r) => v.V / v.R2 },
        { name: 'treatedAllAsSeries', value: (v, r) => v.V / (v.R1 + v.R2 + v.R3) },
      ],
    },
  ],

  solution: (v, r) => [
    `Lamps in parallel: R = ${v.R2}(${v.R3})/(${v.R2} + ${v.R3}) = ${g(r.Rp)} Ω. With the series resistor: ${v.R1} + ${g(r.Rp)} = ${g(r.Rt)} Ω.`,
    `Battery current: ${v.V}/${g(r.Rt)} = ${g(r.I)} A.`,
    `Voltage across the lamps: ${g(r.I)}(${g(r.Rp)}) = ${g(r.Vp)} V, the same for both.`,
    `Current in lamp A: ${g(r.Vp)}/${v.R2} = ${f(r.I2)} A.`,
  ],

  refs: ['Physics: Ohm’s law, resistors in series and in parallel'],

  // Hand-solved: Rp = 6(12)/18 = 4; total 8; 24/8 = 3 A; 12 V across the lamps; 12/6 = 2.00 A.
  reference_instance: { vars: { V: 24, R1: 4, R2: 6, R3: 12 }, answers: ['2.00'] },

  status: 'verified',
  bank_version: null,
};
