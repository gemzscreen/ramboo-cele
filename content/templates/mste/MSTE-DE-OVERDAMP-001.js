// MSTE-DE-OVERDAMP-001 — overdamped motion: position of a flap gate that closes slowly.
// Single item. Original scenario and wording (ROADMAP §3).
import { overdampedGate } from '../../../js/models/overdampedGate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-OVERDAMP-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Overdamped motion: position of a flap gate that closes slowly',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 4, max: 9, step: 0.5, unit: '1/s' },
    c: { min: 1, max: 9, step: 0.5, unit: '1/s²' },
    x0: { min: 100, max: 400, step: 10, unit: 'mm' },
    t: { min: 0.4, max: 2, step: 0.1, unit: 's' },
  },
  constraints: [
    { rule: 'clearly overdamped, and still on its way', test: (v) => { let r; try { r = overdampedGate(v); } catch { return false; } return v.b * v.b >= 5.5 * v.c && r.x >= 0.15 * v.x0 && r.x <= 0.85 * v.x0; } },
  ],

  stem: 'The edge of a small flap gate with an oil damper is {x0} mm from its closed position when it is let go from rest. Its distance x from the closed position then follows x″ + {b}x′ + {c}x = 0, with the time in seconds.',

  figure: null,
  model: overdampedGate,
  live: null,

  items: [
    {
      ask: 'How far is the edge from its closed position after {t} s?',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'slowPartOnly', value: (v, r) => v.x0 * r.E },
        { name: 'fastPartOnly', value: (v, r) => v.x0 * r.F },
        { name: 'meanOfBoth', value: (v, r) => (v.x0 * (r.E + r.F)) / 2 },
        { name: 'critical', value: (v, r) => v.x0 * (1 + (v.b * v.t) / 2) * Math.exp((-v.b * v.t) / 2) },
        { name: 'distanceMoved', value: (v, r) => v.x0 - r.x },
        { name: 'swappedRates', value: (v, r) => (v.x0 * Math.abs(r.q * r.F - r.p * r.E)) / (r.q - r.p) },
        { name: 'plusSign', value: (v, r) => (v.x0 * (r.q * r.E + r.p * r.F)) / (r.q + r.p) },
        { name: 'halfDamping', value: (v, r) => v.x0 * Math.exp((-v.b * v.t) / 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The equation m² + ${v.b}m + ${v.c} = 0 has the roots −${g(r.p)} and −${g(r.q)}. Both are real and negative and the gate starts from rest, so it does not swing past the closed position.`,
    `x = Ae<sup>−${g(r.p)}t</sup> + Be<sup>−${g(r.q)}t</sup>. From x(0) = ${v.x0} and x′(0) = 0: A = ${v.x0}(${g(r.q)})/(${g(r.q)} − ${g(r.p)}) = ${g((v.x0 * r.q) / (r.q - r.p))} and B = −${g((v.x0 * r.p) / (r.q - r.p))}.`,
    `At t = ${v.t} s: ${g((v.x0 * r.q) / (r.q - r.p))}(${g(r.E)}) − ${g((v.x0 * r.p) / (r.q - r.p))}(${g(r.F)}) = ${say(r.x)} mm.`,
  ],

  refs: ['Differential equations: overdamped motion'],

  // Hand-solved: 200[2.36603(0.53048) − 0.63397(0.09385)]/1.73205 = 138.1.
  reference_instance: { vars: { b: 3, c: 1.5, x0: 200, t: 1 }, answers: ['138'] },

  status: 'verified',
  bank_version: null,
};
