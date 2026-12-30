// PSAD-EM-CRANK-001 — crank and rod of an air compressor: speed of the crank pin, travel and speed of the piston.
// Situation. Original scenario and wording (ROADMAP §3).
import { crankPiston } from '../../../js/models/crankPiston.js';
import { figCompressor } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-CRANK-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinematics',
  archetype: 'Crank and rod of an air compressor: speed of the crank pin, travel and speed of the piston',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 30, max: 80, step: 5, unit: 'mm' },
    l: { min: 120, max: 300, step: 10, unit: 'mm' },
    q: { min: 35, max: 75, step: 5, unit: '°' },
    N: { min: 300, max: 1000, step: 50, unit: 'rpm' },
  },
  constraints: [
    { rule: 'the rod is 3 to 5 times the crank', test: (v) => v.l >= 3 * v.r && v.l <= 5 * v.r },
  ],

  stem: 'The motor of an air compressor turns a crank with a radius of {r} mm at a steady {N} rpm. A connecting rod {l} mm long joins the crank pin to the piston. The cylinder lies on a line through the center of the crank. At the moment shown, the crank has turned θ = {q}° away from the position in which the piston is farthest from the center.',

  figure: figCompressor,
  model: crankPiston,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the crank pin.',
      pick: 'u', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedDiameter', value: (v, r) => 2 * r.u },
        { name: 'noTwoPi', value: (v, r) => (v.r * v.N) / 60000 },
        { name: 'noTwo', value: (v, r) => (v.r * v.N * Math.PI) / 60000 },
        { name: 'usedRod', value: (v, r) => (v.l * r.w) / 1000 },
        { name: 'noPi', value: (v, r) => (v.r * v.N) / 30000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.03 * r.u,
    },
    {
      ask: 'How far has the piston moved from its farthest position?',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'crankOnly', value: (v, r) => v.r * (1 - Math.cos((v.q * Math.PI) / 180)) },
        { name: 'subtracted', value: (v, r) => 2 * v.r * (1 - Math.cos((v.q * Math.PI) / 180)) - r.x },
        { name: 'sine', value: (v, r) => v.r * Math.sin((v.q * Math.PI) / 180) },
        { name: 'cosine', value: (v, r) => v.r * Math.cos((v.q * Math.PI) / 180) },
        { name: 'rodOnly', value: (v, r) => v.l * (1 - Math.cos((r.f * Math.PI) / 180)) },
        { name: 'fromCenter', value: (v, r) => v.r + v.l - r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
    {
      ask: 'Determine the speed of the piston at this moment.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'longRod', value: (v, r) => r.u * Math.sin((v.q * Math.PI) / 180) },
        { name: 'cosine', value: (v, r) => r.u * Math.cos((v.q * Math.PI) / 180) },
        { name: 'samePin', value: (v, r) => r.u },
        { name: 'subtracted', value: (v, r) => 2 * r.u * Math.sin((v.q * Math.PI) / 180) - r.v },
        { name: 'meanSpeed', value: (v, r) => (2 * r.u) / Math.PI },
        { name: 'sumOfAngles', value: (v, r) => r.u * Math.sin(((v.q + r.f) * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.02 * r.v,
    },
  ],

  solution: (v, r) => [
    `ω = 2π(${v.N})/60 = ${g(r.w)} rad/s. v = rω = ${v.r / 1000}(${g(r.w)}) = ${say(r.u)} m/s.`,
    `The crank pin is ${v.r} sin ${v.q}° = ${g(v.r * Math.sin((v.q * Math.PI) / 180))} mm off the line of the cylinder, so sin φ = ${g(v.r * Math.sin((v.q * Math.PI) / 180))}/${v.l} and the rod leans φ = ${g(r.f)}°. The travel is r(1 − cos θ) + l(1 − cos φ) = ${g(v.r * (1 - Math.cos((v.q * Math.PI) / 180)))} + ${g(v.l * (1 - Math.cos((r.f * Math.PI) / 180)))} = ${say(r.x)} mm.`,
    `The rod keeps its length, so both of its ends have the same speed along it: v<sub>P</sub> cos φ = v sin(θ + φ). v<sub>P</sub> = ${g(r.u)} sin ${g(v.q + r.f)}°/cos ${g(r.f)}° = ${say(r.v)} m/s. With a very long rod it would be close to ${g(r.u * Math.sin((v.q * Math.PI) / 180))} m/s.`,
  ],

  refs: ['Engineering mechanics: plane motion of rigid bodies'],

  // Hand-solved: w = 20 pi, u = pi; sin f = 50 sin 60/200 = 0.216506; x = 25 + 200(1 - 0.976281) = 29.744; v = pi(0.866025 + 0.5 x 0.221767).
  reference_instance: { vars: { r: 50, l: 200, q: 60, N: 600 }, answers: ['3.14', '29.7', '3.07'] },

  status: 'verified',
  bank_version: null,
};
