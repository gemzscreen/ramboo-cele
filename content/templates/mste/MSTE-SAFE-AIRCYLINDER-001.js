// MSTE-SAFE-AIRCYLINDER-001 — rescuer with an air cylinder: minutes until the way out must begin.
// Single item. Original scenario and wording (ROADMAP §3).
import { airCylinder } from '../../../js/models/airCylinder.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-AIRCYLINDER-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Rescuer with an air cylinder: minutes until the way out must begin',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 6, max: 9, step: 0.5, unit: 'L' },
    p: { min: 200, max: 300, step: 10, unit: 'bar' },
    r: { min: 50, max: 60, step: 5, unit: 'bar' },
    c: { min: 30, max: 55, step: 1, unit: 'L/min' },
    o: { min: 4, max: 10, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'some time for the work', test: (v) => { let r; try { r = airCylinder(v); } catch { return false; } return r.w >= 8; } },
  ],

  stem: 'A rescuer enters a manhole with a breathing apparatus. The cylinder holds {V} L and is filled to {p} bar. The rescuer must be outside again when the pressure has fallen to {r} bar. Under hard work the rescuer breathes {c} L of air a minute, measured at 1 bar. The way out takes {o} minutes. Treat the air as an ideal gas at a constant temperature.',

  figure: null,
  model: airCylinder,
  live: null,

  items: [
    {
      ask: 'How many minutes after the start must the way out begin?',
      pick: 'w', unit: 'min', sig: 3,
      distractors: [
        { name: 'noWayOut', value: (v, r) => r.t },
        { name: 'noReserve', value: (v, r) => (v.V * v.p) / v.c - v.o },
        { name: 'bothWays', value: (v, r) => Math.abs(r.t - 2 * v.o) },
        { name: 'nothingTaken', value: (v, r) => (v.V * v.p) / v.c },
        { name: 'reserveOnly', value: (v, r) => (v.V * v.r) / v.c },
        { name: 'half', value: (v, r) => r.t / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
  ],

  solution: (v, r) => [
    `Air that may be used: ${v.V}(${v.p} − ${v.r}) = ${g(r.A)} L at 1 bar.`,
    `It lasts ${g(r.A)}/${v.c} = ${g(r.t)} minutes. The way out takes ${v.o} of them: ${g(r.t)} − ${v.o} = ${say(r.w)} minutes.`,
    `The reserve is for trouble on the way and is never planned as working time. A second person stays outside and watches the time.`,
  ],

  refs: ['Safety: breathing apparatus in confined spaces'],

  // Hand-solved: 6 L, 300 and 50 bar, 40 L/min, 8 min: 29.5.
  reference_instance: { vars: { V: 6, p: 300, r: 50, c: 40, o: 8 }, answers: ['29.5'] },

  status: 'verified',
  bank_version: null,
};
