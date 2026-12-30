// PSAD-SOM-IMPACT-001 — weight dropped on a steel beam: resting deflection, largest deflection, largest stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { impactOnBeam } from '../../../js/models/impactOnBeam.js';
import { figImpactBeam } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-IMPACT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'Weight dropped on a steel beam: resting deflection, largest deflection, largest stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m: { min: 50, max: 250, step: 10, unit: 'kg' },
    h: { min: 20, max: 100, step: 10, unit: 'mm' },
    L: { min: 3, max: 6, step: 0.5, unit: 'm' },
    I: { min: 20, max: 80, step: 5, unit: '10⁶ mm⁴' },
    d: { min: 200, max: 300, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'the largest stress is 40 to 160 MPa', test: (v) => { let r; try { r = impactOnBeam(v); } catch { return false; } return r.smax >= 40 && r.smax <= 160; } },
    { rule: 'a common mix of depth and moment of inertia', test: (v) => v.I >= v.d ** 2 / 2000 && v.I <= v.d ** 2 / 1000 },
  ],

  stem: 'A block with a mass of {m} kg falls {h} mm onto the middle of a simply supported steel beam. The beam spans {L} m, is {d} mm deep with equal flanges, and has a moment of inertia of {I} × 10⁶ mm⁴. E = 200 GPa. Neglect the mass of the beam, and assume that the block stays on the beam and that no energy is lost.',

  figure: figImpactBeam,
  model: impactOnBeam,
  live: null,

  items: [
    {
      ask: 'Determine the deflection of the beam if the block only rested on it.',
      pick: 'dst', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedUniformLoad', value: (v, r) => (5 * r.dst) / 8 },
        { name: 'usedFixedEnds', value: (v, r) => r.dst / 4 },
        { name: 'usedCantilever', value: (v, r) => 16 * r.dst },
        { name: 'usedMassAsForce', value: (v, r) => r.dst / 9.81 },
      ],
    },
    {
      ask: 'Determine the largest deflection of the beam after the block lands.',
      pick: 'dmax', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutStaticPart', value: (v, r) => Math.sqrt(2 * v.h * r.dst) },
        { name: 'leftOutTwo', value: (v, r) => r.dst * (1 + Math.sqrt(1 + v.h / r.dst)) },
        { name: 'suddenLoad', value: (v, r) => 2 * r.dst },
        { name: 'multipliedByDrop', value: (v, r) => (r.dst * v.h) / 2 },
        { name: 'doubledAnswer', value: (v, r) => 2 * r.dmax },
      ],
    },
    {
      ask: 'Determine the largest bending stress in the beam.',
      pick: 'smax', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveResting', value: (v, r) => r.sst },
        { name: 'suddenLoad', value: (v, r) => 2 * r.sst },
        { name: 'usedWholeDepth', value: (v, r) => 2 * r.smax },
        { name: 'usedUniformLoad', value: (v, r) => r.smax / 2 },
        { name: 'usedFactorLessOne', value: (v, r) => r.sst * (r.n - 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Weight: ${v.m}(9.81) = ${g(r.W)} N.`,
    `At rest: δ<sub>st</sub> = WL³/(48EI) = ${g(r.W)}(${1000 * v.L})³/[48(200 000)(${v.I} × 10⁶)] = ${say(r.dst)} mm.`,
    `Energy: W(h + δ) = kδ²/2 with k = W/δ<sub>st</sub>. This gives δ = δ<sub>st</sub>[1 + √(1 + 2h/δ<sub>st</sub>)].`,
    `Impact factor: 1 + √[1 + 2(${v.h})/${g(r.dst)}] = ${g(r.n)}. Largest deflection: ${g(r.n)}(${g(r.dst)}) = ${say(r.dmax)} mm.`,
    `Stress at rest: (WL/4)(d/2)/I = ${g((r.W * v.L * 1000) / 4)}(${v.d / 2})/(${v.I} × 10⁶) = ${g(r.sst)} MPa.`,
    `The stress grows with the deflection: ${g(r.n)}(${g(r.sst)}) = ${say(r.smax)} MPa.`,
  ],

  refs: ['Impact on beams by the energy method'],

  // Hand-solved: 0.1962; factor 23.598: 4.63; 3.6788(23.598) = 86.8.
  reference_instance: { vars: { m: 120, h: 50, L: 4, I: 40, d: 250 }, answers: ['0.196', '4.63', '86.8'] },

  status: 'verified',
  bank_version: null,
};
