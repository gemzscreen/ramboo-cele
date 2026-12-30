// PSAD-STEEL-BLOCK-001 — block shear of a gusset plate: net shear area, design strength, least thickness.
// Situation. Original scenario and wording (ROADMAP §3).
import { blockShear } from '../../../js/models/blockShear.js';
import { figBlockShear } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BLOCK-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Block shear of a gusset plate: net shear area, design strength, least thickness',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    t: { min: 8, max: 16, step: 2, unit: 'mm' },
    n: { min: 2, max: 5, step: 1, unit: 'bolts' },
    s: { min: 60, max: 90, step: 5, unit: 'mm' },
    e: { min: 35, max: 50, step: 5, unit: 'mm' },
    g: { min: 35, max: 60, step: 5, unit: 'mm' },
    dh: { min: 20, max: 26, step: 2, unit: 'mm' },
    Pu: { min: 150, max: 600, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the pitch and the edges suit the bolts', test: (v) => v.s >= 2.67 * (v.dh - 4) + 1 && v.e >= 1.5 * (v.dh - 4) && v.g >= 1.5 * (v.dh - 4) },
    { rule: 'the pull is 60 to 95% of the design strength', test: (v) => { let r; try { r = blockShear(v); } catch { return false; } return v.Pu >= 0.6 * r.Rd && v.Pu <= 0.95 * r.Rd; } },
  ],

  stem: 'A tension bar is bolted to a gusset plate {t} mm thick with one line of {n} bolts along the pull. The pitch is {s} mm, and the last bolt is {e} mm from the end of the plate, measured along the pull. The line of bolts is {g} mm from the side edge of the plate. A block of the plate can tear out along the line of bolts in shear and across to the side edge in tension. Take off {dh} mm for each hole. The plate is A36 steel with F<sub>y</sub> = 248 MPa and F<sub>u</sub> = 400 MPa. Use U<sub>bs</sub> = 1.0 and φ = 0.75.',

  figure: figBlockShear,
  model: blockShear,
  live: null,

  items: [
    {
      ask: 'Determine the net area in shear.',
      pick: 'Anv', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'gaveGross', value: (v, r) => r.Agv },
        { name: 'tookAllHoles', value: (v, r) => r.Agv - v.n * v.dh * v.t },
        { name: 'leftOutHalfHole', value: (v, r) => r.Agv - (v.n - 1) * v.dh * v.t },
        { name: 'leftOutEnd', value: (v, r) => r.Anv - v.e * v.t },
        { name: 'tookOneHole', value: (v, r) => r.Agv - v.dh * v.t },
      ],
    },
    {
      ask: 'Determine the design strength of the plate in block shear.',
      pick: 'Rd', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Rn },
        { name: 'usedLargerShear', value: (v, r) => 0.75 * (Math.max(r.rupture, r.yielding) + 0.4 * r.Ant) },
        { name: 'leftOutTension', value: (v, r) => 0.75 * Math.min(r.rupture, r.yielding) },
        { name: 'usedYieldingPhi', value: (v, r) => 0.9 * r.Rn },
        { name: 'usedHalfTension', value: (v, r) => 0.75 * (Math.min(r.rupture, r.yielding) + 0.2 * r.Ant) },
        { name: 'leftOutShearFactor', value: (v, r) => 0.75 * (0.4 * r.Anv + 0.4 * r.Ant) },
      ],
    },
    {
      ask: 'What is the least thickness of the plate for a factored pull of {Pu} kN, if only block shear is considered?',
      pick: 'tmin', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => (v.t * v.Pu) / r.Rn },
        { name: 'leftOutTension', value: (v, r) => (v.t * v.Pu) / (0.75 * Math.min(r.rupture, r.yielding)) },
        { name: 'inverted', value: (v, r) => (v.t * r.Rd) / v.Pu },
        { name: 'usedYieldingPhi', value: (v, r) => (v.t * v.Pu) / (0.9 * r.Rn) },
      ],
    },
  ],

  solution: (v, r) => [
    `Length in shear: ${v.n - 1}(${v.s}) + ${v.e} = ${g(r.Agv / v.t)} mm. A<sub>gv</sub> = ${g(r.Agv / v.t)}(${v.t}) = ${g(r.Agv)} mm².`,
    `The block ends at the center of the bolt farthest from the end, so ${v.n - 0.5} holes are taken off: A<sub>nv</sub> = [${g(r.Agv / v.t)} − ${v.n - 0.5}(${v.dh})](${v.t}) = ${say(r.Anv)} mm².`,
    `Net area in tension: A<sub>nt</sub> = (${v.g} − ${v.dh}/2)(${v.t}) = ${g(r.Ant)} mm².`,
    `Shear part: rupture 0.6(400)(${g(r.Anv)})/1000 = ${g(r.rupture)} kN, yielding 0.6(248)(${g(r.Agv)})/1000 = ${g(r.yielding)} kN. The smaller one counts.`,
    `R<sub>n</sub> = ${g(Math.min(r.rupture, r.yielding))} + 1.0(400)(${g(r.Ant)})/1000 = ${g(r.Rn)} kN. φR<sub>n</sub> = 0.75(${g(r.Rn)}) = ${say(r.Rd)} kN.`,
    `All areas grow with the thickness: t = ${v.t}(${v.Pu})/${g(r.Rd)} = ${say(r.tmin)} mm.`,
  ],

  refs: ['NSCP 2015 Section 510: block shear strength'],

  // Hand-solved: 10(190 − 60) = 1300; 0.75(282.72 + 152) = 326; 280/32.604 = 8.59.
  reference_instance: { vars: { t: 10, n: 3, s: 75, e: 40, g: 50, dh: 24, Pu: 280 }, answers: ['1300', '326', '8.59'] },

  status: 'verified',
  bank_version: null,
};
