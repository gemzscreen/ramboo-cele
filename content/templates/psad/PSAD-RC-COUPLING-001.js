// PSAD-RC-COUPLING-001 — short beam between two shear walls: angle of the diagonal bars, largest shear, steel of a diagonal.
// Situation. Original scenario and wording (ROADMAP §3).
import { couplingBeam } from '../../../js/models/couplingBeam.js';
import { figCoupling } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-COUPLING-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Short beam between two shear walls: angle of the diagonal bars, largest shear, steel of a diagonal',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    ln: { min: 1000, max: 2000, step: 50, unit: 'mm' },
    b: { min: 300, max: 500, step: 25, unit: 'mm' },
    h: { min: 600, max: 1100, step: 50, unit: 'mm' },
    c: { min: 90, max: 130, step: 10, unit: 'mm' },
    Vu: { min: 400, max: 1600, step: 20, unit: 'kN' },
    fc: { min: 28, max: 42, step: 1, unit: 'MPa' },
    fy: { min: 414, max: 415, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'one grade of steel', test: (v) => v.fy === 414 },
    { rule: 'a short beam', test: (v) => v.ln >= 1.2 * v.h && v.ln < 2 * v.h },
    { rule: 'the section is large enough but hard at work', test: (v) => { let r; try { r = couplingBeam(v); } catch { return false; } return v.Vu >= 0.55 * r.Vm && v.Vu <= 0.92 * r.Vm; } },
  ],

  stem: 'Two shear walls of a tall building are joined at each floor by a short beam with a clear span of {ln} mm. The beam is {b} mm wide and {h} mm deep. In an earthquake it must carry a factored shear of {Vu} kN in either direction. Two crossed groups of diagonal bars take the whole shear. At the face of each wall, the middle of a group is {c} mm from the upper or lower edge of the beam. f\'<sub>c</sub> = {fc} MPa and f<sub>y</sub> = {fy} MPa. Use φ = 0.85.',

  figure: figCoupling,
  model: couplingBeam,
  live: null,

  items: [
    {
      ask: 'What angle do the diagonal bars make with the axis of the beam?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'fullDepth', value: (v, r) => (Math.atan(v.h / v.ln) * 180) / Math.PI },
        { name: 'oneEdge', value: (v, r) => (Math.atan((v.h - v.c) / v.ln) * 180) / Math.PI },
        { name: 'sineForTangent', value: (v, r) => (Math.asin((v.h - 2 * v.c) / v.ln) * 180) / Math.PI },
        { name: 'otherAngle', value: (v, r) => 90 - r.q },
        { name: 'halfDepth', value: (v, r) => (Math.atan((v.h - 2 * v.c) / (2 * v.ln)) * 180) / Math.PI },
        { name: 'threeCovers', value: (v, r) => (Math.atan((v.h - 3 * v.c) / v.ln) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'The code limits V<sub>n</sub> to 0.83√f\'<sub>c</sub>A<sub>cw</sub>, where A<sub>cw</sub> is the gross section of the beam. Determine the largest factored shear this section may carry.',
      pick: 'Vm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.Vm / 0.85 },
        { name: 'shearPhi', value: (v, r) => (0.75 * r.Vm) / 0.85 },
        { name: 'sixtySix', value: (v, r) => (0.66 * r.Vm) / 0.83 },
        { name: 'effectiveDepth', value: (v, r) => (r.Vm * (v.h - v.c)) / v.h },
        { name: 'barsOnly', value: (v, r) => (r.Vm * (v.h - 2 * v.c)) / v.h },
        { name: 'fullOne', value: (v, r) => (1 * r.Vm) / 0.83 },
        { name: 'oldPhi', value: (v, r) => (0.6 * r.Vm) / 0.85 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vm) >= 0.03 * r.Vm,
    },
    {
      ask: 'Determine the steel area needed in each group of diagonal bars.',
      pick: 'Avd', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'oneGroup', value: (v, r) => 2 * r.Avd },
        { name: 'usedCosine', value: (v, r) => (1000 * v.Vu) / (2 * 0.85 * v.fy * Math.cos((r.q * Math.PI) / 180)) },
        { name: 'noPhi', value: (v, r) => 0.85 * r.Avd },
        { name: 'shearPhi', value: (v, r) => (0.85 * r.Avd) / 0.75 },
        { name: 'noAngle', value: (v, r) => (1000 * v.Vu) / (2 * 0.85 * v.fy) },
        { name: 'sumOverFour', value: (v, r) => r.Avd / 2 },
        { name: 'usedTangent', value: (v, r) => (1000 * v.Vu * v.ln) / (2 * 0.85 * v.fy * (v.h - 2 * v.c)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Avd) >= 0.03 * r.Avd,
    },
  ],

  solution: (v, r) => [
    `Over the clear span the middle of a group climbs ${v.h} − 2(${v.c}) = ${v.h - 2 * v.c} mm. tan α = ${v.h - 2 * v.c}/${v.ln} = ${g((v.h - 2 * v.c) / v.ln)}, so α = ${say(r.q)}°.`,
    `φV<sub>n</sub> = 0.85(0.83)√${v.fc}(${v.b})(${v.h})/1000 = ${say(r.Vm)} kN. This is more than ${v.Vu} kN, so the section is large enough.`,
    `One group is pulled and the other is pressed, and the vertical parts of both forces add up: V<sub>n</sub> = 2A<sub>vd</sub>f<sub>y</sub> sin α. A<sub>vd</sub> = ${1000 * v.Vu}/[2(0.85)(${v.fy})(${g(r.sin)})] = ${say(r.Avd)} mm². When the earthquake swings back, the two groups change roles, so both need the same area. Closed ties must hold the concrete together.`,
  ],

  refs: ['NSCP 2015, Section 418.10.7: coupling beams'],

  // Hand-solved: 600/1500 = 0.4: 21.8014, sine 0.371391; 0.7055 sqrt 30 (400)(800) = 1236.53; 900 000/(703.8 x 0.371391) = 3443.24.
  reference_instance: { vars: { ln: 1500, b: 400, h: 800, c: 100, Vu: 900, fc: 30, fy: 414 }, answers: ['21.8', '1240', '3440'] },

  status: 'verified',
  bank_version: null,
};
