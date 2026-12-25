// HGE-HYDRO-STOPLOGS-001 — opening closed with timber logs in slots: force on the lowest log, its bending moment, pull to lift all logs.
// Situation. Original scenario and wording (ROADMAP §3).
import { stopLogs } from '../../../js/models/stopLogs.js';
import { figStopLogs } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-STOPLOGS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Opening closed with timber logs in slots: force on the lowest log, its bending moment, pull to lift all logs',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 2, max: 5, step: 0.25, unit: 'm' },
    H: { min: 1.5, max: 4.5, step: 0.1, unit: 'm' },
    c: { min: 200, max: 300, step: 25, unit: 'mm' },
    f: { min: 0.3, max: 0.5, step: 0.05, unit: '' },
    G: { min: 3, max: 24, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'logs of common weight', test: (v) => v.G >= 1.1 * v.b * v.H && v.G <= 2 * v.b * v.H },
    { rule: 'logs thick enough for the bending', test: (v) => { let r; try { r = stopLogs(v); } catch { return false; } return (750 * r.F * v.b) / v.c / (v.G / (7 * v.b * v.H)) ** 2 <= 12500; } },
  ],

  stem: 'An opening {b} m wide in a canal is closed with timber logs that lie on each other in slots at both sides. Each log is {c} mm high. The water is {H} m deep on one side, the logs reach above it, and the other side is dry.',

  figure: figStopLogs,
  model: stopLogs,
  live: null,

  items: [
    {
      ask: 'What is the force of the water on the lowest log?',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullDepth', value: (v, r) => (9.81 * v.H * v.c * v.b) / 1000 },
        { name: 'topOfLog', value: (v, r) => (9.81 * (v.H - v.c / 1000) * v.c * v.b) / 1000 },
        { name: 'meanDepth', value: (v, r) => (9.81 * v.H * v.c * v.b) / 2000 },
        { name: 'allLogs', value: (v, r) => r.A },
        { name: 'forOneMetre', value: (v, r) => r.F / v.b },
        { name: 'halfForce', value: (v, r) => (2 * r.F) / 3 },
        { name: 'squaredHeight', value: (v, r) => (9.81 * (v.c / 1000) ** 2 * v.b) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What is the largest bending moment in this log? Take it as a simple beam with a span of {b} m.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'loadAtMiddle', value: (v, r) => (r.F * v.b) / 4 },
        { name: 'fixedEnds', value: (v, r) => (r.F * v.b) / 12 },
        { name: 'cantilever', value: (v, r) => (r.F * v.b) / 2 },
        { name: 'spanSquared', value: (v, r) => (r.F * v.b * v.b) / 8 },
        { name: 'tenth', value: (v, r) => (r.F * v.b) / 10 },
        { name: 'forceByLength', value: (v, r) => r.F / 8 },
        { name: 'half', value: (v, r) => (r.F * v.b) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'A hoist lifts all the logs together, while the water still presses on them. The logs weigh {G} kN in all, and the friction factor in the slots is {f}. What pull is needed at the start? Neglect any upward push of the water.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'weightOnly', value: (v, r) => v.G },
        { name: 'frictionOnly', value: (v, r) => v.f * r.A },
        { name: 'lowestLogOnly', value: (v, r) => v.f * r.F + v.G },
        { name: 'bothSlots', value: (v, r) => 2 * v.f * r.A + v.G },
        { name: 'halfLeftOut', value: (v, r) => 9.81 * v.f * v.b * v.H * v.H + v.G },
        { name: 'noFrictionFactor', value: (v, r) => r.A + v.G },
        { name: 'weightSubtracted', value: (v, r) => Math.abs(v.f * r.A - v.G) },
        { name: 'oneSlot', value: (v, r) => (v.f * r.A) / 2 + v.G },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The middle of the lowest log is ${v.H} − ${v.c / 2000} = ${g(v.H - v.c / 2000)} m deep. F = 9.81(${g(v.H - v.c / 2000)})(${v.c / 1000})(${v.b}) = ${say(r.F)} kN.`,
    `The load is even along the log, ${g(r.F / v.b)} kN/m. M = wL²/8 = FL/8 = ${g(r.F)}(${v.b})/8 = ${say(r.M)} kN·m. The lowest log gets the most, so all logs are cut for this moment and can then be laid in any order.`,
    `The water presses on all the logs with 9.81(${v.b})(${v.H})²/2 = ${g(r.A)} kN. The two slots share this force, and friction resists with ${v.f}(${g(r.A)}) = ${g(v.f * r.A)} kN. P = ${g(v.f * r.A)} + ${v.G} = ${say(r.P)} kN. Lifted one by one from the top, the logs need much less.`,
  ],

  refs: ['Hydrostatics: force on plane surfaces'],

  // Hand-solved: 9.81(2.875)(0.25)(4) = 28.20375; x 4/8 = 14.10188; 0.4(176.58) + 14 = 84.632.
  reference_instance: { vars: { b: 4, H: 3, c: 250, f: 0.4, G: 14 }, answers: ['28.2', '14.1', '84.6'] },

  status: 'verified',
  bank_version: null,
};
