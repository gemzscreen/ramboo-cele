// MSTE-PHYS-CAPACITOR-001 — power factor of a site supply: capacitors that raise it.
// Single item. Original scenario and wording (ROADMAP §3).
import { capacitorBank } from '../../../js/models/capacitorBank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-CAPACITOR-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Power factor of a site supply: capacitors that raise it',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 60, max: 240, step: 10, unit: 'kW' },
    c1: { min: 0.65, max: 0.8, step: 0.05, unit: '' },
    c2: { min: 0.9, max: 0.98, step: 0.01, unit: '' },
  },
  constraints: [
  ],

  stem: 'The motors of a precast plant draw {P} kW at a power factor of {c1} lagging. The power company asks for a power factor of {c2} lagging, and capacitors will be put in parallel with the motors.',

  figure: null,
  model: capacitorBank,
  live: null,

  items: [
    {
      ask: 'Determine the reactive power that the capacitors must supply.',
      pick: 'Qc', unit: 'kVAr', sig: 3,
      distractors: [
        { name: 'gaveReactivePower', value: (v, r) => r.Q1 },
        { name: 'subtractedApparent', value: (v, r) => r.S1 - r.S2 },
        { name: 'gaveRemaining', value: (v, r) => r.Q2 },
        { name: 'subtractedFactors', value: (v, r) => v.P * (v.c2 - v.c1) },
        { name: 'usedSines', value: (v, r) => v.P * (Math.sin(Math.acos(v.c1)) - Math.sin(Math.acos(v.c2))) },
        { name: 'addedThem', value: (v, r) => r.Q1 + r.Q2 },
        { name: 'usedSameApparent', value: (v, r) => r.S1 * (Math.sin(Math.acos(v.c1)) - Math.sin(Math.acos(v.c2))) },
        { name: 'gaveApparent', value: (v, r) => r.S1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qc) >= 0.05 * Math.abs(r.Qc),
    },
  ],

  solution: (v, r) => [
    `Before: cos φ = ${v.c1}, tan φ = ${g(r.Q1 / v.P)}, so Q<sub>1</sub> = ${v.P}(${g(r.Q1 / v.P)}) = ${g(r.Q1)} kVAr.`,
    `After: cos φ = ${v.c2}, tan φ = ${g(r.Q2 / v.P)}, so Q<sub>2</sub> = ${v.P}(${g(r.Q2 / v.P)}) = ${g(r.Q2)} kVAr. The real power stays ${v.P} kW.`,
    `The capacitors supply the difference: ${g(r.Q1)} − ${g(r.Q2)} = ${say(r.Qc)} kVAr.`,
  ],

  refs: ['Physics: alternating current, power triangle'],

  // Hand-solved: 105.83 - 39.44 = 66.4.
  reference_instance: { vars: { P: 120, c1: 0.75, c2: 0.95 }, answers: ['66.4'] },

  status: 'verified',
  bank_version: null,
};
