// MSTE-PHYS-STRING-001 — stretched wire: lowest natural frequency.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { stringPitch } from '../../../js/models/stringPitch.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-PHYS-STRING-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Stretched wire: lowest natural frequency',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    T: { min: 200, max: 900, step: 50, unit: 'N' },
    L: { min: 0.6, max: 2, step: 0.1, unit: 'm' },
    mu: { min: 5, max: 20, step: 1, unit: 'g/m' },
  },
  constraints: [
    { rule: 'the stress in the steel is 800 MPa or less', test: (v) => (7.85 * v.T) / v.mu <= 800 },
  ],

  stem: 'A steel wire is stretched between two fixed clamps {L} m apart with a tension of {T} N. Each meter of the wire has a mass of {mu} grams.',

  figure: null,
  model: stringPitch,
  live: null,

  items: [
    {
      ask: 'Determine the lowest natural frequency of the wire.',
      pick: 'f', unit: 'Hz', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.f },
        { name: 'usedFourLengths', value: (v, r) => r.f / 2 },
        { name: 'gaveWaveSpeed', value: (v, r) => r.c },
        { name: 'multipliedByLength', value: (v, r) => r.c * 2 * v.L },
        { name: 'leftOutLength', value: (v, r) => r.c / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Wave speed: √(T/μ) = √(${v.T}/${p(v.mu / 1000)}) = ${g(r.c)} m/s.`,
    `In the lowest mode, the wire holds half a wavelength, so λ = 2(${v.L}) = ${p(2 * v.L)} m and f = ${g(r.c)}/${p(2 * v.L)} = ${say(r.f)} Hz.`,
  ],

  refs: ['Standing waves on a string: f = √(T/μ)/(2L)'],

  // Hand-solved: √(400/0.012) = 182.57; 182.57/1.6 = 114.1.
  reference_instance: { vars: { T: 400, L: 0.8, mu: 12 }, answers: ['114'] },

  status: 'verified',
  bank_version: null,
};
