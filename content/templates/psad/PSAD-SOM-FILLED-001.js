// PSAD-SOM-FILLED-001 — steel pipe filled with concrete under axial load.
// Situation. Original scenario and wording (ROADMAP §3).
import { filledPipeColumn } from '../../../js/models/filledPipeColumn.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-SOM-FILLED-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Concrete-filled steel pipe: stress in each material, shortening',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 200, max: 400, step: 20, unit: 'mm' },
    t: { min: 6, max: 14, step: 1, unit: 'mm' },
    L: { min: 0.6, max: 1.6, step: 0.2, unit: 'm' },
    P: { min: 500, max: 3000, step: 100, unit: 'kN' },
    Ec: { min: 20, max: 30, step: 2, unit: 'GPa' },
  },
  constraints: [
    { rule: 'length at most four diameters', test: (v) => v.L * 1000 <= 4 * v.D },
    { rule: 'steel stress between 60 and 140 MPa', test: (v) => { const r = filledPipeColumn(v); return r.fs >= 60 && r.fs <= 140; } },
  ],

  stem: 'A pedestal under a water tank is a steel pipe {D} mm in outside diameter with a wall {t} mm thick, filled with concrete. It is {L} m long and carries an axial load of {P} kN through a rigid cap plate, so the two materials shorten together. '
    + 'Use E = 200 GPa for the steel and {Ec} GPa for the concrete, both elastic. Neglect the self-weight.',

  figure: null,
  model: filledPipeColumn,
  live: null,

  items: [
    {
      ask: 'Determine the compressive stress in the steel.',
      pick: 'fs', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveAllTheLoadToTheSteel', value: (v, r) => (v.P * 1000) / r.As },
        { name: 'usedEqualStresses', value: (v, r) => (v.P * 1000) / (r.As + r.Ac) },
        { name: 'transformedTheConcreteUpward', value: (v, r) => (v.P * 1000) / (r.As + r.n * r.Ac) },
        { name: 'splitTheLoadEqually', value: (v, r) => (v.P * 500) / r.As },
        { name: 'usedOutsideAreaForTheConcrete', value: (v, r) => (r.n * v.P * 1000) / ((Math.PI / 4) * v.D * v.D + r.n * r.As) },
      ],
    },
    {
      ask: 'Determine the compressive stress in the concrete.',
      pick: 'fc', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveAllTheLoadToTheConcrete', value: (v, r) => (v.P * 1000) / r.Ac },
        { name: 'usedEqualStresses', value: (v, r) => (v.P * 1000) / (r.As + r.Ac) },
        { name: 'splitTheLoadEqually', value: (v, r) => (v.P * 500) / r.Ac },
        { name: 'usedOutsideAreaForTheConcrete', value: (v, r) => (v.P * 1000) / ((Math.PI / 4) * v.D * v.D + r.n * r.As) },
        { name: 'transformedTheConcreteUpward', value: (v, r) => (r.n * v.P * 1000) / (r.As + r.n * r.Ac) },
      ],
    },
    {
      ask: 'Determine the shortening of the pedestal.',
      pick: 'delta', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveAllTheLoadToTheSteel', value: (v, r) => (v.P * v.L * 1000) / (r.As * 200) },
        { name: 'gaveAllTheLoadToTheConcrete', value: (v, r) => (v.P * v.L * 1000) / (r.Ac * v.Ec) },
        { name: 'usedSteelModulusForAll', value: (v, r) => (v.P * v.L * 1000) / ((r.As + r.Ac) * 200) },
        { name: 'usedConcreteModulusForAll', value: (v, r) => (v.P * v.L * 1000) / ((r.As + r.Ac) * v.Ec) },
        { name: 'averagedTheModuli', value: (v, r) => (v.P * v.L * 1000) / ((r.As + r.Ac) * (100 + v.Ec / 2)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Inside diameter: ${v.D} − 2(${v.t}) = ${r.Di} mm. Areas: concrete π(${r.Di})²/4 = ${g(r.Ac)} mm², steel π(${v.D}² − ${r.Di}²)/4 = ${g(r.As)} mm².`,
    `Both shorten by the same amount over the same length, so the strains are equal and f<sub>s</sub> = nf<sub>c</sub> with n = 200/${v.Ec} = ${g(r.n)}.`,
    `The two forces carry the load: f<sub>c</sub>A<sub>c</sub> + nf<sub>c</sub>A<sub>s</sub> = P, so f<sub>c</sub> = ${v.P} × 10³/[${g(r.Ac)} + ${g(r.n)}(${g(r.As)})] = ${f(r.fc)} MPa.`,
    `Steel: f<sub>s</sub> = ${g(r.n)}(${g(r.fc)}) = ${f(r.fs)} MPa.`,
    `Shortening: δ = f<sub>s</sub>L/E<sub>s</sub> = ${g(r.fs)}(${g(v.L * 1000)})/200 000 = ${f(r.delta)} mm.`,
  ],

  refs: ['Compatibility of two materials in parallel: equal strains', 'Axial deformation: δ = PL/(AE) = fL/E'],

  // Hand-solved: n = 8; Ac = 61575, As = 9110.6; fc = 1.5e6/(61575 + 72885) = 11.156; fs = 89.25; delta = 89.246(1000)/200000 = 0.4462 mm.
  reference_instance: { vars: { D: 300, t: 10, L: 1, P: 1500, Ec: 25 }, answers: ['89.2', '11.2', '0.446'] },

  status: 'verified',
  bank_version: null,
};
