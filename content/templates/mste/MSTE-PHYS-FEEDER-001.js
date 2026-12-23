// MSTE-PHYS-FEEDER-001 — voltage drop in the wires to a pump.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { feederDrop } from '../../../js/models/feederDrop.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-FEEDER-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Voltage drop in the wires to a pump',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V: { min: 220, max: 240, step: 10, unit: 'V' },
    I: { min: 8, max: 40, step: 2, unit: 'A' },
    L: { min: 25, max: 120, step: 5, unit: 'm' },
    A: { min: 5.5, max: 14, step: 0.5, unit: 'mm²' },
    rho: { min: 1.72, max: 1.8, step: 0.04, unit: '' },
  },
  constraints: [
    { rule: 'the wire is 5.5, 8 or 14 mm² and carries at most 5 A/mm²', test: (v) => [5.5, 8, 14].includes(v.A) && v.I <= 5 * v.A },
    { rule: 'the drop is 1 to 8% of the supply', test: (v) => { let r; try { r = feederDrop(v); } catch { return false; } return r.dV >= 0.01 * v.V && r.dV <= 0.08 * v.V; } },
  ],

  stem: 'A pump at a construction site takes a current of {I} A from a {V} V supply through two copper wires, one to the pump and one back. The pump is {L} m from the supply. Each wire has an area of {A} mm², and copper has a resistivity of {rho} × 10⁻⁸ Ω·m. Treat the circuit as one with resistance only.',

  figure: null,
  model: feederDrop,
  live: null,

  items: [
    {
      ask: 'Determine the voltage lost in the wires.',
      pick: 'dV', unit: 'V', sig: 3,
      distractors: [
        { name: 'usedOneWire', value: (v, r) => r.dV / 2 },
        { name: 'gavePercentage', value: (v, r) => (100 * r.dV) / v.V },
        { name: 'gaveResistance', value: (v, r) => r.R },
        { name: 'usedFourLengths', value: (v, r) => 2 * r.dV },
        { name: 'usedOneWireOfTwiceTheArea', value: (v, r) => r.dV / 4 },
        { name: 'usedThreeWires', value: (v, r) => 1.5 * r.dV },
      ],
    },
  ],

  solution: (v, r) => [
    `The current goes through both wires, so their length is 2(${v.L}) = ${2 * v.L} m.`,
    `Resistance: ${v.rho}(10⁻⁸)(${2 * v.L})/[${v.A}(10⁻⁶)] = ${g(r.R)} Ω.`,
    `Voltage lost: ${v.I}(${g(r.R)}) = ${say(r.dV)} V, or ${g((100 * r.dV) / v.V)}% of the supply. The pump gets ${g(r.Vl)} V.`,
  ],

  refs: ['Physics: resistance of a wire, Ohm’s law'],

  // Hand-solved: R = 1.72(10⁻⁸)(120)/8(10⁻⁶) = 0.258; 20(0.258) = 5.16.
  reference_instance: { vars: { V: 230, I: 20, L: 60, A: 8, rho: 1.72 }, answers: ['5.16'] },

  status: 'verified',
  bank_version: null,
};
