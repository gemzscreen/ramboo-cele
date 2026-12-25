// HGE-DYN-THRUSTBLOCK-001 — bend of a buried water main under test: push on the block, area against the soil, concrete held by friction.
// Situation. Original scenario and wording (ROADMAP §3).
import { thrustBlock } from '../../../js/models/thrustBlock.js';
import { figThrustBlock } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-THRUSTBLOCK-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Bend of a buried water main under test: push on the block, area against the soil, concrete held by friction',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 200, max: 600, step: 50, unit: 'mm' },
    p: { min: 800, max: 1600, step: 50, unit: 'kPa' },
    t: { min: 22.5, max: 90, step: 22.5, unit: '°' },
    q: { min: 80, max: 200, step: 10, unit: 'kPa' },
    f: { min: 0.3, max: 0.5, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a bend and a pipe on the market', test: (v) => v.t !== 67.5 && v.D !== 550 },
    { rule: 'a block that can be cast', test: (v) => { let r; try { r = thrustBlock(v); } catch { return false; } return r.A >= 0.3 && r.A <= 6 && r.V <= 60; } },
  ],

  stem: 'A buried water main has a horizontal bend of {t}°. The joints cannot take a pull, so a concrete block behind the bend must hold it. The pipe is {D} mm in inside diameter. In the test before use, the water stands still at a pressure of {p} kPa. Take the pressure over the inside area of the pipe.',

  figure: figThrustBlock,
  model: thrustBlock,
  live: null,

  items: [
    {
      ask: 'What is the push of the bend on the block?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sineOfBend', value: (v, r) => r.F * Math.sin((v.t * Math.PI) / 180) },
        { name: 'oneEnd', value: (v, r) => r.F * Math.sin((v.t * Math.PI) / 360) },
        { name: 'bothEnds', value: (v, r) => 2 * r.F },
        { name: 'straightPush', value: (v, r) => r.F },
        { name: 'cosineOfHalf', value: (v, r) => 2 * r.F * Math.cos((v.t * Math.PI) / 360) },
        { name: 'oneMinusCosine', value: (v, r) => r.F * (1 - Math.cos((v.t * Math.PI) / 180)) },
        { name: 'tangent', value: (v, r) => 2 * r.F * Math.tan((v.t * Math.PI) / 360) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'The soil at the side can safely take {q} kPa. What area of the block must bear against the soil?',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'oneEnd', value: (v, r) => r.F / v.q },
        { name: 'withFactor', value: (v, r) => (1.5 * r.T) / v.q },
        { name: 'halfPush', value: (v, r) => r.T / (2 * v.q) },
        { name: 'bothEnds', value: (v, r) => (2 * r.F) / v.q },
        { name: 'doublePush', value: (v, r) => (2 * r.T) / v.q },
        { name: 'reducedByFriction', value: (v, r) => (r.T * (1 - v.f)) / v.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Suppose the soil at the side is loose and gives no support. The friction factor below the block is {f}, and the block must be safe by 1.5 against sliding. How much concrete of 23.5 kN/m³ is needed? Neglect the weight of the pipe, of the water in it and of the soil above.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => r.V / 1.5 },
        { name: 'frictionLeftOut', value: (v, r) => r.V * v.f },
        { name: 'waterWeight', value: (v, r) => (r.V * 23.5) / (23.5 - 9.81) },
        { name: 'safetyOfTwo', value: (v, r) => (r.V * 2) / 1.5 },
        { name: 'oneEnd', value: (v, r) => (1.5 * r.F) / (v.f * 23.5) },
        { name: 'halfPush', value: (v, r) => r.V / 2 },
        { name: 'frictionAndWeight', value: (v, r) => (1.5 * r.T) / ((1 + v.f) * 23.5) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `The water pushes on the bend with F = pA from each side: ${v.p}π(${g(v.D / 1000)})²/4 = ${g(r.F)} kN. The pipe turns by ${v.t}°. Both pushes point into the bend, and along its middle line they add up to T = 2F sin(${v.t}°/2) = 2(${g(r.F)})(${g(Math.sin((v.t * Math.PI) / 360))}) = ${say(r.T)} kN, toward the outside of the bend.`,
    `A = T/q = ${g(r.T)}/${v.q} = ${say(r.A)} m². The block widens from the pipe to this area, and it must touch soil that was not dug.`,
    `The friction must hold 1.5 times the push: ${v.f}W = 1.5(${g(r.T)}), so W = ${g(r.V * 23.5)} kN and V = ${g(r.V * 23.5)}/23.5 = ${say(r.V)} m³. In daily use the moving water adds ρAV², but that is small beside pA at this pressure.`,
  ],

  refs: ['Hydrodynamics: force on a pipe bend', 'Water mains: thrust blocks'],

  // Hand-solved: 1000 pi(0.04) = 125.6637; times root of 2 = 177.7153; 1.777153; 266.5730/9.4 = 28.35883.
  reference_instance: { vars: { D: 400, p: 1000, t: 90, q: 100, f: 0.4 }, answers: ['178', '1.78', '28.4'] },

  status: 'verified',
  bank_version: null,
};
