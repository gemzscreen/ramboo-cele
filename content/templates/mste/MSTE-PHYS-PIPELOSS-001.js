// MSTE-PHYS-PIPELOSS-001 — hot pipe with insulation: heat that is lost.
// Single item. Original scenario and wording (ROADMAP §3).
import { laggedPipe } from '../../../js/models/laggedPipe.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-PIPELOSS-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Hot pipe with insulation: heat that is lost',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    d: { min: 60, max: 220, step: 20, unit: 'mm' },
    t: { min: 30, max: 80, step: 10, unit: 'mm' },
    k: { min: 0.035, max: 0.06, step: 0.005, unit: 'W/(m·K)' },
    T1: { min: 120, max: 220, step: 10, unit: '°C' },
    T2: { min: 30, max: 50, step: 5, unit: '°C' },
    L: { min: 20, max: 90, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the insulation is thick for the pipe', test: (v) => v.t >= 0.3 * v.d },
  ],

  stem: 'A steam pipe for curing concrete has an outside diameter of {d} mm and is {L} m long. It is wrapped in {t} mm of mineral wool with a conductivity of {k} W/(m·K). The wool is at {T1}°C where it touches the pipe and at {T2}°C on its outside.',

  figure: null,
  model: laggedPipe,
  live: null,

  items: [
    {
      ask: 'How much heat does the pipe lose?',
      pick: 'Q', unit: 'kW', sig: 3,
      distractors: [
        { name: 'likeFlatInner', value: (v, r) => (2 * Math.PI * r.r1 * v.L * v.k * (v.T1 - v.T2)) / v.t / 1000 },
        { name: 'likeFlatOuter', value: (v, r) => (2 * Math.PI * r.r2 * v.L * v.k * (v.T1 - v.T2)) / v.t / 1000 },
        { name: 'usedDiameterRatio', value: (v, r) => (2 * Math.PI * v.k * (v.T1 - v.T2) * v.L) / Math.log((v.d + v.t) / v.d) / 1000 },
        { name: 'commonLogarithm', value: (v, r) => r.Q * Math.LN10 },
        { name: 'leftOutTwo', value: (v, r) => r.Q / 2 },
        { name: 'leftOutOutside', value: (v, r) => (r.Q * v.T1) / (v.T1 - v.T2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `Radii: ${r.r1} mm and ${r.r1} + ${v.t} = ${r.r2} mm. The heat crosses a wall whose area grows outward, so Q = 2πkL(T₁ − T₂)/ln(r₂/r₁).`,
    `Q = 2π(${v.k})(${v.L})(${v.T1 - v.T2})/ln(${r.r2}/${r.r1}) = ${g(1000 * r.Q)} W = ${say(r.Q)} kW.`,
  ],

  refs: ['Physics: heat conduction through a cylinder'],

  // Hand-solved: 0.48 pi/ln 2.
  reference_instance: { vars: { d: 100, t: 50, k: 0.05, T1: 150, T2: 30, L: 40 }, answers: ['2.18'] },

  status: 'verified',
  bank_version: null,
};
