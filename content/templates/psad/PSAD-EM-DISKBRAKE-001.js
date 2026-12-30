// PSAD-EM-DISKBRAKE-001 — disk brake of a winch: pressure, friction torque, load it can hold.
// Situation. Original scenario and wording (ROADMAP §3).
import { diskBrake } from '../../../js/models/diskBrake.js';
import { figDiskBrake } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-DISKBRAKE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.friction',
  archetype: 'Disk brake of a winch: pressure, friction torque, load it can hold',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 160, max: 280, step: 10, unit: 'mm' },
    r: { min: 80, max: 180, step: 10, unit: 'mm' },
    m: { min: 0.25, max: 0.45, step: 0.05, unit: '' },
    P: { min: 3, max: 16, step: 0.5, unit: 'kN' },
    d: { min: 120, max: 300, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'a lining of common width', test: (v) => v.r >= 0.5 * v.R && v.r <= 0.7 * v.R && v.d !== v.R && v.d !== v.r },
    { rule: 'a common lining pressure', test: (v) => { let r; try { r = diskBrake(v); } catch { return false; } return r.q >= 60 && r.q <= 250; } },
  ],

  stem: 'The winch of a small crane is held by a disk brake. The disk turns with the drum. Springs press a ring of friction lining against each of its two faces with a force of {P} kN. Each ring has an outer radius of {R} mm and an inner radius of {r} mm. The coefficient of friction is {m}. The linings are new, so the pressure is the same everywhere. The hoisting rope is wound on the drum at a radius of {d} mm.',

  figure: figDiskBrake,
  model: diskBrake,
  live: null,

  items: [
    {
      ask: 'Determine the pressure on the linings.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'twoFaces', value: (v, r) => r.q / 2 },
        { name: 'fullDisk', value: (v, r) => (1e6 * v.P) / (Math.PI * v.R * v.R) },
        { name: 'differenceSquared', value: (v, r) => (1e6 * v.P) / (Math.PI * (v.R - v.r) ** 2) },
        { name: 'noPi', value: (v, r) => (1e6 * v.P) / (v.R * v.R - v.r * v.r) },
        { name: 'diameters', value: (v, r) => r.q / 4 },
        { name: 'friction', value: (v, r) => v.m * r.q },
        { name: 'doubled', value: (v, r) => 2 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the largest friction torque of the brake.',
      pick: 'T', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'oneFace', value: (v, r) => r.T / 2 },
        { name: 'outerRadius', value: (v, r) => (2 * v.m * v.P * v.R) / 1000 },
        { name: 'innerRadius', value: (v, r) => (2 * v.m * v.P * v.r) / 1000 },
        { name: 'fullDisk', value: (v, r) => (4 * v.m * v.P * v.R) / 3000 },
        { name: 'widthOfRing', value: (v, r) => (2 * v.m * v.P * (v.R - v.r)) / 1000 },
        { name: 'fourFaces', value: (v, r) => 2 * r.T },
        { name: 'halfRadius', value: (v, r) => (v.m * v.P * v.R) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'What is the largest load on a single rope that the brake can just hold?',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'outerRadius', value: (v, r) => (1000 * r.T) / v.R },
        { name: 'drumDiameter', value: (v, r) => r.W / 2 },
        { name: 'frictionForce', value: (v, r) => 2 * v.m * v.P },
        { name: 'meanRadius', value: (v, r) => (1000 * r.T) / r.e / 2 },
        { name: 'radiusTurned', value: (v, r) => (r.T * v.d) / 100 },
        { name: 'twoRopes', value: (v, r) => 2 * r.W },
        { name: 'springForce', value: (v, r) => v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `Each ring has an area of π(${v.R}² − ${v.r}²) = ${g(Math.PI * (v.R ** 2 - v.r ** 2))} mm². The same spring force acts on both faces, so p = ${g(1000 * v.P)}/${g(Math.PI * (v.R ** 2 - v.r ** 2))} = ${g(r.q / 1000)} MPa = ${say(r.q)} kPa.`,
    `A thin ring at radius x gives dT = μp(2πx)x dx. Adding all rings gives the mean friction radius (2/3)(R³ − r³)/(R² − r²) = ${g(r.e)} mm. T = 2μP(${g(r.e)}) = 2(${v.m})(${v.P})(${g(r.e / 1000)}) = ${say(r.T)} kN·m for the two faces.`,
    `W = T/${g(v.d / 1000)} = ${g(r.T)}/${g(v.d / 1000)} = ${say(r.W)} kN. The load that is really lifted must be much smaller, because friction falls when the linings get hot or wet, and a falling load must also be stopped.`,
  ],

  refs: ['Engineering mechanics: disk friction with even pressure'],

  // Hand-solved: 200 and 120 mm, 0.30, 9 kN: 111.906 kPa; 163.333 mm: 0.882 kN m; 180 mm: 4.9 kN.
  reference_instance: { vars: { R: 200, r: 120, m: 0.3, P: 9, d: 180 }, answers: ['112', '0.882', '4.90'] },

  status: 'verified',
  bank_version: null,
};
