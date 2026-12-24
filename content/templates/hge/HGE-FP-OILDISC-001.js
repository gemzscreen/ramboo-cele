// HGE-FP-OILDISC-001 — turning plate on a film of oil: shear stress at the edge, torque, power.
// Situation. Original scenario and wording (ROADMAP §3).
import { oilDisc } from '../../../js/models/oilDisc.js';
import { figOilDisc } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-OILDISC-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.viscosity',
  archetype: 'Turning plate on a film of oil: shear stress at the edge, torque, power',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 160, max: 400, step: 20, unit: 'mm' },
    t: { min: 0.15, max: 0.5, step: 0.05, unit: 'mm' },
    m: { min: 0.05, max: 0.3, step: 0.01, unit: 'Pa·s' },
    N: { min: 90, max: 400, step: 10, unit: 'rpm' },
  },
  constraints: [
    { rule: 'the torque is 1 to 60 N·m', test: (v) => { let r; try { r = oilDisc(v); } catch { return false; } return r.T >= 1 && r.T <= 60; } },
  ],

  stem: 'The turntable of a machine is a flat round plate {D} mm in diameter. It turns at {N} revolutions per minute on a film of oil {t} mm thick over a fixed flat base. The viscosity of the oil is {m} Pa·s. The speed of the oil changes evenly through the film. Leave out the friction at the shaft.',

  figure: figOilDisc,
  model: oilDisc,
  live: null,

  items: [
    {
      ask: 'What shear stress acts on the plate at its edge?',
      pick: 'q', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'diameterForRadius', value: (v, r) => 2 * r.q },
        { name: 'halfRadius', value: (v, r) => r.q / 2 },
        { name: 'revolutions', value: (v, r) => r.q / (2 * Math.PI) },
        { name: 'minutes', value: (v, r) => (r.q * 60) / 9.81 / 2 },
        { name: 'meanOverArea', value: (v, r) => (2 * r.q) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'What torque keeps the plate turning at this speed?',
      pick: 'T', unit: 'N·m', sig: 3,
      distractors: [
        { name: 'edgeEverywhere', value: (v, r) => 2 * r.T },
        { name: 'meanRadius', value: (v, r) => (4 * r.T) / 3 },
        { name: 'halfOnly', value: (v, r) => r.T / 2 },
        { name: 'uniformStress', value: (v, r) => (2 * r.T) / 3 },
        { name: 'bothFaces', value: (v, r) => 4 * r.T },
        { name: 'leftOutPi', value: (v, r) => r.T / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'What power does the oil film use up?',
      pick: 'P', unit: 'W', sig: 3,
      distractors: [
        { name: 'revolutions', value: (v, r) => r.P / (2 * Math.PI) },
        { name: 'halfPower', value: (v, r) => r.P / 2 },
        { name: 'edgeEverywhere', value: (v, r) => 2 * r.P },
        { name: 'byRpm', value: (v, r) => r.P * 60 / (2 * Math.PI) / 5 },
        { name: 'meanRadius', value: (v, r) => (4 * r.P) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `ω = 2π(${v.N})/60 = ${g(r.w)} rad/s. At the edge the plate moves with ωR = ${g(r.w)}(${v.D / 2000}) = ${g((r.w * v.D) / 2000)} m/s. τ = μV/t = ${v.m}(${g((r.w * v.D) / 2000)})/${g(v.t / 1000)} = ${say(r.q)} Pa.`,
    `The stress grows with the radius from zero at the center. T = ∫τ(2πr)r dr = πτR³/2, with the τ of the edge: π(${g(r.q)})(${v.D / 2000})³/2 = ${say(r.T)} N·m.`,
    `P = Tω = ${g(r.T)}(${g(r.w)}) = ${say(r.P)} W. All of it turns into heat. The oil gets warmer and thinner, so the real torque falls after some time.`,
  ],

  refs: ['Fluid properties: viscosity, laminar film'],

  // Hand-solved: 3142; 39.5; 1240.
  reference_instance: { vars: { D: 400, t: 0.2, m: 0.1, N: 300 }, answers: ['3140', '39.5', '1240'] },

  status: 'verified',
  bank_version: null,
};
