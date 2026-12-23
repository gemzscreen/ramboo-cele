// HGE-DYN-SUCTION-001 — pump above a sump: pressure at the inlet, suction head available, greatest height.
// Situation. Original scenario and wording (ROADMAP §3).
import { pumpSuction } from '../../../js/models/pumpSuction.js';
import { figPumpSuction } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-SUCTION-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.pumps-turbines',
  archetype: 'Pump above a sump: pressure at the inlet, suction head available, greatest height',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    z: { min: 2, max: 4.5, step: 0.25, unit: 'm' },
    hf: { min: 0.4, max: 1.5, step: 0.1, unit: 'm' },
    V: { min: 1.4, max: 2.6, step: 0.2, unit: 'm/s' },
    pv: { min: 2.8, max: 5.6, step: 0.2, unit: 'kPa' },
    N: { min: 2, max: 4.5, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the pump works without cavitation, with 0.3 to 3 m to spare', test: (v) => { let r; try { r = pumpSuction(v); } catch { return false; } return r.Na - v.N >= 0.3 && r.Na - v.N <= 3; } },
  ],

  stem: 'A pump draws water from a sump that is open to the air. The inlet of the pump is {z} m above the water in the sump. The losses in the suction pipe amount to {hf} m, and the water in it moves at {V} m/s. The pressure of the atmosphere is 101.3 kPa, and the vapor pressure of the water is {pv} kPa absolute. The maker states that the pump requires a net positive suction head of {N} m. Water weighs 9.81 kN/m³.',

  figure: figPumpSuction,
  model: pumpSuction,
  live: null,

  items: [
    {
      ask: 'Determine the size of the vacuum at the inlet of the pump, as a gauge pressure below that of the atmosphere.',
      pick: 'vac', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutVelocityHead', value: (v, r) => 9.81 * (v.z + v.hf) },
        { name: 'leftOutLosses', value: (v, r) => 9.81 * (v.z + r.hv) },
        { name: 'gaveLiftOnly', value: (v, r) => 9.81 * v.z },
        { name: 'subtractedVelocityHead', value: (v, r) => 9.81 * (v.z + v.hf - r.hv) },
        { name: 'gaveAbsolute', value: (v, r) => 101.3 + r.p },
        { name: 'addedVaporPressure', value: (v, r) => -r.p + v.pv },
      ],
    },
    {
      ask: 'Determine the net positive suction head that is available.',
      pick: 'Na', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutVapor', value: (v, r) => 101.3 / 9.81 - v.z - v.hf },
        { name: 'subtractedVelocityHead', value: (v, r) => r.Na - r.hv },
        { name: 'leftOutLosses', value: (v, r) => r.Na + v.hf },
        { name: 'addedVapor', value: (v, r) => (101.3 + v.pv) / 9.81 - v.z - v.hf },
        { name: 'leftOutLift', value: (v, r) => r.top - v.hf },
        { name: 'gaveMargin', value: (v, r) => r.Na - v.N },
      ],
    },
    {
      ask: 'With the same flow and losses, what is the greatest height of the inlet above the water?',
      pick: 'zmax', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutRequired', value: (v, r) => r.top - v.hf },
        { name: 'leftOutVapor', value: (v, r) => 101.3 / 9.81 - v.hf - v.N },
        { name: 'leftOutLosses', value: (v, r) => r.zmax + v.hf },
        { name: 'gaveMargin', value: (v, r) => r.Na - v.N },
        { name: 'subtractedVelocityHead', value: (v, r) => r.zmax - r.hv },
        { name: 'gaveAvailable', value: (v, r) => r.Na },
      ],
    },
  ],

  solution: (v, r) => [
    `Velocity head: ${v.V}²/[2(9.81)] = ${g(r.hv)} m.`,
    `Energy from the water surface to the inlet: 0 = p/γ + ${v.z} + ${g(r.hv)} + ${v.hf}, so p = −9.81(${g(v.z + v.hf + r.hv)}) = −${say(r.vac)} kPa.`,
    `Net positive suction head available: (101.3 − ${v.pv})/9.81 − ${v.z} − ${v.hf} = ${say(r.Na)} m. It is more than ${v.N} m, so the pump should not cavitate.`,
    `At the greatest height the available head is just ${v.N} m: z = ${g(r.top)} − ${v.hf} − ${v.N} = ${say(r.zmax)} m.`,
  ],

  refs: ['Pumps: net positive suction head and cavitation'],

  // Hand-solved: 9.81(4.004) = 39.3; 10 − 3.8 = 6.2; 10 − 0.8 − 3.5 = 5.7.
  reference_instance: { vars: { z: 3, hf: 0.8, V: 2, pv: 3.2, N: 3.5 }, answers: ['39.3', '6.20', '5.70'] },

  status: 'verified',
  bank_version: null,
};
