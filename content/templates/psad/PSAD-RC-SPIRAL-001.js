// PSAD-RC-SPIRAL-001 — round spiral column: design axial strength, least spiral ratio, largest pitch.
// Situation. Original scenario and wording (ROADMAP §3).
import { spiralColumn } from '../../../js/models/spiralColumn.js';
import { figSpiralColumn } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-SPIRAL-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.short-columns',
  archetype: 'Round spiral column: design axial strength, least spiral ratio, largest pitch',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 400, max: 600, step: 50, unit: 'mm' },
    n: { min: 6, max: 12, step: 1, unit: 'bars' },
    db: { min: 20, max: 28, step: 1, unit: 'mm' },
    ds: { min: 10, max: 12, step: 2, unit: 'mm' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'stock bar sizes only', test: (v) => [20, 25, 28].includes(v.db) },
    { rule: 'steel ratio from 1 to 4%', test: (v) => { const x = (v.n * v.db ** 2) / v.D ** 2; return x >= 0.0105 && x <= 0.04; } },
    { rule: 'clear space between the turns from 25 to 75 mm', test: (v) => { let r; try { r = spiralColumn(v); } catch { return false; } return r.s - v.ds >= 25 && r.s - v.ds <= 75; } },
    { rule: 'the bars fit inside the spiral with 40 mm between them', test: (v) => (Math.PI * (v.D - 80 - 2 * v.ds - v.db)) / v.n - v.db >= 40 },
  ],

  stem: 'A round spiral column is {D} mm in diameter and reinforced with {n} longitudinal bars {db} mm in diameter. The spiral is a {ds} mm bar, with a clear cover of 40 mm. The concrete strength is {fc} MPa, and all steel has a yield strength of 420 MPa. The column is short and concentrically loaded. Follow NSCP 2015.',

  figure: figSpiralColumn,
  model: spiralColumn,
  live: null,

  items: [
    {
      ask: 'Determine the largest design axial strength of the column.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedTiedColumn', value: (v, r) => (r.P * 0.65 * 0.8) / 0.6375 },
        { name: 'leftOutEccentricityFactor', value: (v, r) => r.P / 0.85 },
        { name: 'leftOutResistanceFactor', value: (v, r) => r.P / 0.75 },
        { name: 'leftOutBothFactors', value: (v, r) => r.P / 0.6375 },
        { name: 'leftOutSteel', value: (v, r) => (0.6375 * 0.85 * v.fc * r.Ag) / 1000 },
      ],
    },
    {
      ask: 'Determine the least volumetric ratio of the spiral.',
      pick: 'rho', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutOne', value: (v, r) => (0.45 * (r.Ag / r.Ach) * v.fc) / 420 },
        { name: 'usedDiameters', value: (v, r) => (0.45 * (v.D / r.Dc - 1) * v.fc) / 420 },
        { name: 'usedSeismicFloor', value: (v, r) => (0.12 * v.fc) / 420 },
        { name: 'invertedAreas', value: (v, r) => (0.45 * (1 - r.Ach / r.Ag) * v.fc) / 420 },
        { name: 'usedLongitudinalRatio', value: (v, r) => r.Ast / r.Ag },
      ],
    },
    {
      ask: 'Determine the largest center-to-center pitch of the spiral for this ratio.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedHalfTheTurn', value: (v, r) => r.s / 2 },
        { name: 'leftOutQuarter', value: (v, r) => r.s / 4 },
        { name: 'usedGrossDiameter', value: (v, r) => (4 * r.Asp * (v.D - v.ds)) / (v.D ** 2 * r.rho) },
        { name: 'usedTwoLegs', value: (v, r) => 2 * r.s },
        { name: 'gaveUpperLimit', value: (v, r) => 75 },
      ],
    },
  ],

  solution: (v, r) => [
    `Areas: A<sub>g</sub> = ${g(r.Ag)} mm². Bars: A<sub>st</sub> = ${v.n}(π/4)(${v.db})² = ${g(r.Ast)} mm².`,
    `Spiral column: φP<sub>n</sub> = 0.75(0.85)[0.85(${v.fc})(${g(r.Ag)} − ${g(r.Ast)}) + 420(${g(r.Ast)})] = ${g(1000 * r.P)} N, or ${formatSig(r.P, 3)} kN.`,
    `Core, measured to the outside of the spiral: D<sub>c</sub> = ${v.D} − 80 = ${r.Dc} mm, A<sub>ch</sub> = ${g(r.Ach)} mm².`,
    `Least ratio: 0.45(A<sub>g</sub>/A<sub>ch</sub> − 1)(f′<sub>c</sub>/f<sub>yt</sub>) = 0.45(${g(r.Ag / r.Ach)} − 1)(${v.fc}/420) = ${say(r.rho)}.`,
    `One turn is about π(D<sub>c</sub> − d<sub>s</sub>) long. Its volume over the core of one pitch gives s = 4(${g(r.Asp)})(${r.Dc} − ${v.ds})/[${r.Dc}²(${g(r.rho)})] = ${say(r.s)} mm. The clear space, ${g(r.s - v.ds)} mm, is between 25 and 75 mm.`,
  ],

  refs: ['NSCP 2015 Section 422.4.2 — maximum axial compressive strength', 'NSCP 2015 Section 425.7.3 — spirals'],

  // Hand-solved: 0.6375[23.8(159043 − 4908.7) + 420(4908.7)]/1000 = 3652.9; 0.03(0.479182) = 0.014375; 4(78.54)(360)/[370²(0.014375)] = 57.47.
  reference_instance: { vars: { D: 450, n: 10, db: 25, ds: 10, fc: 28 }, answers: ['3650', '0.0144', '57.5'] },

  status: 'verified',
  bank_version: null,
};
