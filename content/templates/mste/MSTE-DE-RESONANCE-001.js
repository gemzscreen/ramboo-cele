// MSTE-DE-RESONANCE-001 — push at the natural frequency without damping: amplitude after a time.
// Single item. Original scenario and wording (ROADMAP §3).
import { resonanceGrowth } from '../../../js/models/resonanceGrowth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-RESONANCE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Push at the natural frequency without damping: amplitude after a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m: { min: 20, max: 60, step: 2, unit: 't' },
    F: { min: 0.2, max: 1, step: 0.05, unit: 'kN' },
    f: { min: 1.6, max: 2.4, step: 0.1, unit: 'Hz' },
    t: { min: 10, max: 40, step: 5, unit: 's' },
  },
  constraints: [
    { rule: 'a movement that people would notice', test: (v) => { let r; try { r = resonanceGrowth(v); } catch { return false; } return r.x >= 3 && r.x <= 12; } },
  ],

  stem: 'A footbridge behaves like a mass of {m} t on a spring, with a natural frequency of {f} Hz. It is at rest when a group begins to walk in step at the same frequency. Their push on this mass is F sin ωt, with F = {F} kN. Neglect damping.',

  figure: null,
  model: resonanceGrowth,
  live: null,

  items: [
    {
      ask: 'About how large is the amplitude of the bridge after {t} s?',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'halfLeftOut', value: (v, r) => 2 * r.x },
        { name: 'frequencyAsOmega', value: (v, r) => 2 * Math.PI * r.x },
        { name: 'halvedTwice', value: (v, r) => r.x / 2 },
        { name: 'steadyPush', value: (v, r) => r.s },
        { name: 'meanValue', value: (v, r) => r.x / Math.SQRT2 },
        { name: 'piForTwoPi', value: (v, r) => r.x * Math.SQRT2 },
        { name: 'meanOfSine', value: (v, r) => (2 * r.x) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `At the natural frequency the usual trial A sin ωt + B cos ωt already solves the free motion, so the push gives a term with t: x = −(F/2mω)t cos ωt, and a small term that does not grow.`,
    `ω = 2π(${v.f}) = ${g(r.w)} rad/s. The amplitude is Ft/(2mω) = ${g(1000 * v.F)}(${v.t})/[2(${g(1000 * v.m)})(${g(r.w)})] = ${g(r.x / 1000)} m = ${say(r.x)} mm.`,
    `It grows with the time and has no limit in this model. In a real bridge damping stops the growth, and designers keep the frequency away from that of steps.`,
  ],

  refs: ['Differential equations: undamped forced vibration at resonance'],

  // Hand-solved: w = 12.56637; 400(30)/(80 000 × 12.56637) = 0.0119366 m.
  reference_instance: { vars: { m: 40, F: 0.4, f: 2, t: 30 }, answers: ['11.9'] },

  status: 'verified',
  bank_version: null,
};
