// PSAD-RC-WALLSTEM-001 — stem of a retaining wall: factored moment, steel for one meter, shear above the base.
// Situation. Original scenario and wording (ROADMAP §3).
import { stemOfWall } from '../../../js/models/stemOfWall.js';
import { figWallStem } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-WALLSTEM-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Stem of a retaining wall: factored moment, steel for one meter, shear above the base',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 3.4, max: 5, step: 0.2, unit: 'm' },
    t: { min: 300, max: 450, step: 50, unit: 'mm' },
    d: { min: 225, max: 375, step: 50, unit: 'mm' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 28, max: 36, step: 1, unit: '°' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
    fy: { min: 415, max: 415, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the cover fits the thickness', test: (v) => v.d === v.t - 75 },
    { rule: 'the steel is above the usual least and the concrete holds the shear', test: (v) => { let r; try { r = stemOfWall(v); } catch { return false; } return r.As >= 2.1 * v.t && r.rho <= 0.012 && r.Vu <= 0.9 * r.Vc; } },
  ],

  stem: 'A cantilever retaining wall is {H} m high above its base. Behind it lies dry, level sand with a unit weight of {g} kN/m³ and φ = {q}°. The wall is {t} mm thick, with an effective depth of {d} mm. Use f′<sub>c</sub> = {fc} MPa, f<sub>y</sub> = {fy} MPa, the Rankine theory, a load factor of 1.6 for the earth pressure and φ = 0.90 for bending. Work with a strip of wall 1 m long, and leave out the soil in front of the wall.',

  figure: figWallStem,
  model: stemOfWall,
  live: null,

  items: [
    {
      ask: 'Determine the factored moment at the bottom of the wall.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.Mu / 1.6 },
        { name: 'usedHalf', value: (v, r) => (r.V0 * v.H) / 2 },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.V0 * v.H) / 3 },
        { name: 'leftOutK', value: (v, r) => r.Mu / r.K },
        { name: 'usedPassive', value: (v, r) => r.Mu / r.K / r.K },
        { name: 'usedDeadFactor', value: (v, r) => (1.2 * r.Mu) / 1.6 },
        { name: 'usedAtRest', value: (v, r) => (r.Mu * (1 - Math.sin((v.q * Math.PI) / 180))) / r.K },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mu) >= 0.03 * r.Mu,
    },
    {
      ask: 'Determine the area of the upright steel that this moment needs.',
      pick: 'As', unit: 'mm²/m', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => 0.9 * r.As },
        { name: 'usedWholeThickness', value: (v, r) => (1e6 * r.Mu) / (0.9 * v.fy * 0.9 * v.t) },
        { name: 'serviceMoment', value: (v, r) => r.As / 1.6 },
        { name: 'leastSteel', value: (v, r) => 1.8 * v.t },
        { name: 'beamLeast', value: (v, r) => (1400 * v.d) / v.fy },
        { name: 'leftOutArmTwice', value: (v, r) => (1e6 * r.Mu) / (0.9 * 0.5 * v.fy * v.d) },
        { name: 'usedShortArm', value: (v, r) => (1e6 * r.Mu) / (0.9 * v.fy * 0.8 * v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
    {
      ask: 'Determine the factored shear at a distance d above the bottom of the wall.',
      pick: 'Vu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'atBase', value: (v, r) => r.V0 },
        { name: 'leftOutFactor', value: (v, r) => r.Vu / 1.6 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Vu },
        { name: 'designStrength', value: (v, r) => r.Vc },
        { name: 'straightCut', value: (v, r) => r.V0 * (r.h / v.H) * 0.5 },
        { name: 'serviceAtBase', value: (v, r) => r.V0 / 1.6 },
        { name: 'twoDepths', value: (v, r) => (r.V0 * (v.H - (2 * v.d) / 1000) ** 2) / (v.H * v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vu) >= 0.03 * r.Vu,
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.q}°/2) = ${g(r.K)}. The push is a triangle, H/3 above the base: M<sub>u</sub> = 1.6(${g(r.K)})(${v.g})(${v.H})³/6 = ${say(r.Mu)} kN·m.`,
    `R<sub>n</sub> = M<sub>u</sub>/(φbd²) = ${g(1e6 * r.Mu)}/(0.9 × 1000 × ${v.d}²) = ${g(r.Rn)} MPa. ρ = (0.85f′<sub>c</sub>/f<sub>y</sub>)[1 − √(1 − 2R<sub>n</sub>/(0.85f′<sub>c</sub>))] = ${g(r.rho)}, so A<sub>s</sub> = ${g(r.rho)}(1000)(${v.d}) = ${say(r.As)} mm² for each meter, on the side of the sand.`,
    `Above this section there are ${v.H} − ${v.d / 1000} = ${g(r.h)} m of sand: V<sub>u</sub> = 1.6(${g(r.K)})(${v.g})(${g(r.h)})²/2 = ${say(r.Vu)} kN. The concrete alone holds φV<sub>c</sub> = 0.75(0.17)√${v.fc}(1000)(${v.d})/1000 = ${g(r.Vc)} kN, so no shear steel is needed.`,
  ],

  refs: ['NSCP 2015 Chapter 4: bending and shear of a one-way strip', 'NSCP 2015 load factor 1.6 for lateral earth pressure'],

  // Hand-solved: 102; 864; 64.8.
  reference_instance: { vars: { H: 4, t: 400, d: 325, g: 18, q: 30, fc: 28, fy: 415 }, answers: ['102', '864', '64.8'] },

  status: 'verified',
  bank_version: null,
};
