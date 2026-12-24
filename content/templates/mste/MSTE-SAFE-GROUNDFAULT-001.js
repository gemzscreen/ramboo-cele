// MSTE-SAFE-GROUNDFAULT-001 — machine with a fault: current through a person who touches it.
// Single item. Original scenario and wording (ROADMAP §3).
import { groundFault } from '../../../js/models/groundFault.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-GROUNDFAULT-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Machine with a fault: current through a person who touches it',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V: { min: 220, max: 240, step: 10, unit: 'V' },
    s: { min: 2, max: 10, step: 1, unit: 'Ω' },
    e: { min: 5, max: 40, step: 1, unit: 'Ω' },
    p: { min: 1200, max: 3000, step: 100, unit: 'Ω' },
  },
  constraints: [
    { rule: 'both grounds count', test: (v) => v.e >= 1.3 * v.s && v.e <= 5 * v.s },
  ],

  stem: 'A concrete mixer runs on a live wire that has {V} V against the earth. The bare end of this wire, now broken, touches the steel frame of the mixer. The frame is connected to a ground rod with a resistance of {e} Ω to the earth. The source is grounded too, with {s} Ω. A worker touches the frame while standing on wet ground. The way through the worker’s body and shoes to the earth has {p} Ω. The wires themselves have almost no resistance, and the circuit has no device that shuts it off.',

  figure: null,
  model: groundFault,
  live: null,

  items: [
    {
      ask: 'How large is the current through the worker?',
      pick: 'I', unit: 'mA', sig: 3,
      distractors: [
        { name: 'fullVoltage', value: (v, r) => (1000 * v.V) / v.p },
        { name: 'groundsSwapped', value: (v, r) => (1000 * v.V * v.s) / (v.s + v.e) / v.p },
        { name: 'halfVoltage', value: (v, r) => (500 * v.V) / v.p },
        { name: 'peakValue', value: (v, r) => r.I * Math.SQRT2 },
        { name: 'ratioOfGrounds', value: (v, r) => (1000 * v.V * v.s) / v.e / v.p },
        { name: 'differenceOfGrounds', value: (v, r) => (1000 * v.V * (v.e - v.s)) / (v.e + v.s) / v.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.03 * r.I,
    },
  ],

  solution: (v, r) => [
    `The rod and the worker are two ways side by side: ${v.e}(${v.p})/(${v.e} + ${v.p}) = ${g(r.q)} Ω. The fault current is ${v.V}/(${v.s} + ${g(r.q)}) = ${g(r.F)} A. The frame is then at ${g(r.F)}(${g(r.q)}) = ${g(r.U)} V against the earth. The current through the worker is ${g(r.U)}/${v.p} = ${g(r.I / 1000)} A = ${say(r.I)} mA. If it lasts, a current of about 30 mA can already stop the breathing, and a little more can stop the heart. A ground rod alone does not protect the worker. A residual current device (RCD), which shuts the circuit off when 30 mA leaks to the earth, is needed as well.`,
  ],

  refs: ['Occupational safety: electric shock, ground faults'],

  // Hand-solved: 230 V, 5, 15 and 1500 ohm: 14.851485; 230/19.851485 = 11.58604; 172.0698 V: 114.71.
  reference_instance: { vars: { V: 230, s: 5, e: 15, p: 1500 }, answers: ['115'] },

  status: 'verified',
  bank_version: null,
};
