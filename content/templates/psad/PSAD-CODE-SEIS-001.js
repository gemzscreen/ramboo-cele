// PSAD-CODE-SEIS-001 — static earthquake forces on a regular concrete building.
// Situation. Original scenario and wording (ROADMAP §3).
import { staticBaseShear } from '../../../js/models/staticBaseShear.js';
import { figSeismicBuilding } from '../../../js/figures/frames.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => staticBaseShear({ ...v, R: 8.5, I: 1, ZNv: 0.4 * 1.3 });

export default {
  id: 'PSAD-CODE-SEIS-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'NSCP 2015 static force procedure: period, design base shear, roof-level force',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 3, max: 6, step: 1, unit: 'storeys' },
    h: { min: 3, max: 4, step: 0.1, unit: 'm' },
    W: { min: 6000, max: 20000, step: 500, unit: 'kN' },
    Ca: { min: 0.44, max: 0.528, step: 0.044, unit: '' },
    Nv: { min: 1, max: 1.6, step: 0.2, unit: '' },
    Cv: { min: 0.64, max: 1.024, step: 0.128, unit: '' },
  },
  constraints: [
    { rule: 'Cv = 0.64 Nv, as in Table 208-8 for soil profile SD', test: (v) => Math.abs(v.Cv - 0.64 * v.Nv) < 1e-6 },
    { rule: 'Ca = 0.44 Na, with Na and Nv from the same source type and distance (Tables 208-5 and 208-6)', test: (v) => Math.abs(v.Ca - 0.44 * { 1: 1, 1.2: 1, 1.4: 1.1, 1.6: 1.2 }[v.Nv]) < 1e-6 },
    { rule: 'period not over 0.7 s, so there is no top force', test: (v) => model(v).T <= 0.69 },
    { rule: 'the two base shear expressions differ by at least 5%', test: (v) => { const r = model(v); return Math.abs(r.V1 / r.Vmax - 1) >= 0.05; } },
  ],

  stem: 'A regular {n}-storey office building in Seismic Zone 4 (Z = 0.40) has special moment-resisting frames of reinforced concrete, with R = 8.5 and I = 1.0. Each storey is {h} m high. The total seismic dead load is {W} kN, '
    + 'shared equally by the {n} levels above the ground. For the site, C<sub>a</sub> = {Ca} and C<sub>v</sub> = {Cv}, with a near-source factor N<sub>v</sub> of {Nv}. Use the static force procedure of NSCP 2015 Section 208, with the period from Method A and C<sub>t</sub> = 0.0731.',

  figure: figSeismicBuilding,
  model,
  live: null,

  items: [
    {
      ask: 'Determine the period of the building.',
      pick: 'T', unit: 's', sig: 3,
      distractors: [
        { name: 'usedOneStoreyHeight', value: (v) => 0.0731 * v.h ** 0.75 },
        { name: 'usedSteelFrameCoefficient', value: (v, r) => 0.0853 * r.hn ** 0.75 },
        { name: 'usedOtherBuildingsCoefficient', value: (v, r) => 0.0488 * r.hn ** 0.75 },
        { name: 'usedTenthOfStoreys', value: (v) => 0.1 * v.n },
        { name: 'usedExponentOneHalf', value: (v, r) => 0.0731 * Math.sqrt(r.hn) },
        { name: 'usedExponentTwoThirds', value: (v, r) => 0.0731 * r.hn ** (2 / 3) },
      ],
    },
    {
      ask: 'Determine the total design base shear.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookTheLargerExpression', value: (v, r) => Math.max(r.V1, r.Vmax) },
        { name: 'forgotTheFactor2p5', value: (v, r) => r.Vmax / 2.5 },
        { name: 'gaveMinimumBaseShear', value: (v) => 0.11 * v.Ca * v.W },
        { name: 'swappedCaAndCv', value: (v, r) => (v.Ca * v.W) / (8.5 * r.T) },
        { name: 'reducedToWorkingLevel', value: (v, r) => r.V / 1.4 },
      ],
    },
    {
      ask: 'Determine the lateral force at the roof level.',
      pick: 'roof', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sharedEquallyByLevels', value: (v, r) => r.V / v.n },
        { name: 'addedTopForce', value: (v, r) => { const Ft = 0.07 * r.T * r.V; return Ft + ((r.V - Ft) * 2) / (v.n + 1); } },
        { name: 'gaveNextLevelDown', value: (v, r) => (r.roof * (v.n - 1)) / v.n },
        { name: 'usedLargerBaseShear', value: (v, r) => (Math.max(r.V1, r.Vmax) * 2) / (v.n + 1) },
        { name: 'tookHalfOfBaseShear', value: (v, r) => r.V / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Height: h<sub>n</sub> = ${v.n}(${v.h}) = ${g(r.hn)} m. Period: T = C<sub>t</sub>h<sub>n</sub><sup>3/4</sup> = 0.0731(${g(r.hn)})<sup>3/4</sup> = ${f(r.T)} s.`,
    `Base shear: V = C<sub>v</sub>IW/(RT) = ${v.Cv}(1.0)(${v.W})/[8.5(${g(r.T)})] = ${g(r.V1)} kN.`,
    `It need not exceed 2.5C<sub>a</sub>IW/R = 2.5(${v.Ca})(1.0)(${v.W})/8.5 = ${g(r.Vmax)} kN. The smaller value, V = ${f(r.V)} kN, governs. The minimum values, 0.11C<sub>a</sub>IW = ${g(0.11 * v.Ca * v.W)} kN and, in Zone 4, 0.8ZN<sub>v</sub>IW/R = 0.8(0.40)(${v.Nv})(1.0)(${v.W})/8.5 = ${g((0.32 * v.Nv * v.W) / 8.5)} kN, are lower and do not control.`,
    `T is not more than 0.7 s, so no concentrated force F<sub>t</sub> is placed at the top. The base shear is shared in proportion to wh.`,
    `With equal weights and equal storeys the shares are ${Array.from({ length: v.n }, (_, i) => i + 1).join(', ')} from the bottom up, so the roof takes ${v.n}/${(v.n * (v.n + 1)) / 2} of V: ${g(r.V)}(${v.n})/${(v.n * (v.n + 1)) / 2} = ${f(r.roof)} kN.`,
  ],

  refs: ['NSCP 2015 Section 208.5.2: static force procedure, base shear and period (Method A)', 'NSCP 2015 Section 208.5.2.3: vertical distribution of force'],

  // Hand-solved: T = 0.0731(12^0.75 = 6.44742) = 0.47131 s; V1 = 7680/(8.5 x 0.47131) = 1917.1; limit 2.5(0.44)(12000)/8.5 = 1552.9 governs; roof 1552.9(4/10) = 621.2.
  reference_instance: { vars: { n: 4, h: 3, W: 12000, Ca: 0.44, Nv: 1, Cv: 0.64 }, answers: ['0.471', '1550', '621'] },

  status: 'verified',
  bank_version: null,
};
