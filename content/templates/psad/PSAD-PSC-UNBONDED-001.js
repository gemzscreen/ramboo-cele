// PSAD-PSC-UNBONDED-001 — beam with unbonded tendons: tendon stress at strength, design moment, design load.
// Situation. Original scenario and wording (ROADMAP §3).
import { unbondedTendon } from '../../../js/models/unbondedTendon.js';
import { figUnbonded } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-UNBONDED-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.flexural-strength',
  archetype: 'Beam with unbonded tendons: tendon stress at strength, design moment, design load',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    d: { min: 400, max: 650, step: 25, unit: 'mm' },
    A: { min: 400, max: 1000, step: 50, unit: 'mm²' },
    fc: { min: 28, max: 42, step: 1, unit: 'MPa' },
    fe: { min: 1000, max: 1180, step: 10, unit: 'MPa' },
    L: { min: 8, max: 14, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the span is 14 to 30 times the depth', test: (v) => 1000 * v.L >= 14 * v.d && 1000 * v.L <= 30 * v.d },
    { rule: 'neither limit on the stress rules', test: (v) => { let r; try { r = unbondedTendon(v); } catch { return false; } return !r.limited; } },
    { rule: 'the steel ratio is 0.002 to 0.006', test: (v) => { let r; try { r = unbondedTendon(v); } catch { return false; } return r.rho >= 0.002 && r.rho <= 0.006; } },
  ],

  stem: 'A rectangular beam {b} mm wide carries a uniform load on a simple span of {L} m. Its tendons, with f<sub>pu</sub> = 1860 MPa and f<sub>py</sub> = 1674 MPa, are greased and sheathed, so they are not bonded to the concrete. They have an area of {A} mm² at a depth of {d} mm, and the stress left in them after all losses is {fe:comma} MPa. The concrete strength is {fc} MPa. The span is not more than 35 times the depth of the beam. For such beams the code gives f<sub>ps</sub> = f<sub>se</sub> + 70 + f′<sub>c</sub>/(100ρ<sub>p</sub>), but not more than f<sub>py</sub> or f<sub>se</sub> + 420. Use φ = 0.90, and leave out any ordinary bars.',

  figure: figUnbonded,
  model: unbondedTendon,
  live: null,

  items: [
    {
      ask: 'Determine the stress in the tendons at nominal strength.',
      pick: 'fps', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutConcreteTerm', value: (v, r) => v.fe + 70 },
        { name: 'usedLongSpanFormula', value: (v, r) => v.fe + 70 + v.fc / (300 * r.rho) },
        { name: 'usedUpperLimit', value: (v, r) => v.fe + 420 },
        { name: 'gaveStressLeft', value: (v, r) => v.fe },
        { name: 'leftOutSeventy', value: (v, r) => v.fe + v.fc / (100 * r.rho) },
        { name: 'usedBondedStress', value: (v, r) => 1860 * (1 - (0.35 * r.rho * 1860) / v.fc) },
      ],
    },
    {
      ask: 'Determine the design moment of the beam.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.M / 0.9 },
        { name: 'usedStressLeft', value: (v, r) => (0.9 * v.A * v.fe * (v.d - (v.A * v.fe) / (1.7 * v.fc * v.b))) / 1e6 },
        { name: 'usedWholeDepth', value: (v, r) => (0.9 * v.A * r.fps * v.d) / 1e6 },
        { name: 'subtractedWholeBlock', value: (v, r) => (0.9 * v.A * r.fps * (v.d - r.a)) / 1e6 },
        { name: 'usedShearFactor', value: (v, r) => (0.75 * r.M) / 0.9 },
        { name: 'usedUltimateStress', value: (v, r) => (0.9 * v.A * 1860 * (v.d - (v.A * 1860) / (1.7 * v.fc * v.b))) / 1e6 },
      ],
    },
    {
      ask: 'Determine the largest factored uniform load, with the weight of the beam included.',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedFixedEnds', value: (v, r) => 1.5 * r.w },
        { name: 'usedCantilever', value: (v, r) => r.w / 4 },
        { name: 'leftOutFactor', value: (v, r) => r.w / 0.9 },
        { name: 'usedPointLoad', value: (v, r) => r.w / 2 },
        { name: 'usedFactorTwice', value: (v, r) => 0.9 * r.w },
        { name: 'usedTenInMoment', value: (v, r) => 1.25 * r.w },
      ],
    },
  ],

  solution: (v, r) => [
    `ρ<sub>p</sub> = ${v.A}/[${v.b}(${v.d})] = ${g(r.rho)}. f<sub>ps</sub> = ${v.fe} + 70 + ${v.fc}/[100(${g(r.rho)})] = ${say(r.fps)} MPa. This is below both limits, 1674 and ${v.fe + 420} MPa.`,
    `Tension: ${v.A}(${g(r.fps)})/1000 = ${g((v.A * r.fps) / 1000)} kN. Block: a = ${g(v.A * r.fps)}/[0.85(${v.fc})(${v.b})] = ${g(r.a)} mm.`,
    `The net tensile strain is ${g(r.strain)}, more than 0.005, so φ = 0.90.`,
    `φM<sub>n</sub> = 0.90(${g((v.A * r.fps) / 1000)})(${v.d} − ${g(r.a / 2)})/1000 = ${say(r.M)} kN·m.`,
    `w<sub>u</sub> = 8(${g(r.M)})/${v.L}² = ${say(r.w)} kN/m.`,
  ],

  refs: ['NSCP 2015 Section 420.3.2.4: stress in unbonded tendons at nominal flexural strength'],

  // Hand-solved: ρ = 0.004: 1100 + 70 + 87.5 = 1257.5; a = 84.54, 0.9(754.5)(457.73)/1000 = 311; 8(310.8)/100 = 24.9.
  reference_instance: { vars: { b: 300, d: 500, A: 600, fc: 35, fe: 1100, L: 10 }, answers: ['1260', '311', '24.9'] },

  status: 'verified',
  bank_version: null,
};
