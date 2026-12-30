// PSAD-RC-TORSION-001 — torsion in a concrete beam: torque that may be neglected, area inside the stirrups, spacing.
// Situation. Original scenario and wording (ROADMAP §3).
import { torsionStirrups } from '../../../js/models/torsionStirrups.js';
import { figTwistedBeam } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-TORSION-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Torsion in a concrete beam: torque that may be neglected, area inside the stirrups, spacing',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    h: { min: 400, max: 700, step: 25, unit: 'mm' },
    co: { min: 45, max: 50, step: 5, unit: 'mm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    fyt: { min: 275, max: 415, step: 140, unit: 'MPa' },
    db: { min: 10, max: 12, step: 2, unit: 'mm' },
    Tu: { min: 10, max: 60, step: 1, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the clear cover is at least 40 mm', test: (v) => v.co - v.db / 2 >= 40 },
    { rule: 'the beam is deeper than wide', test: (v) => v.h >= 1.2 * v.b && v.h <= 2.2 * v.b },
    { rule: 'the spacing is 60 mm to the largest allowed', test: (v) => { let r; try { r = torsionStirrups(v); } catch { return false; } return r.s >= 60 && r.s <= 0.97 * r.smax; } },
    { rule: 'the torque is above the threshold, and the section is large enough', test: (v) => { let r; try { r = torsionStirrups(v); } catch { return false; } return v.Tu >= 2 * r.Tth && (1e6 * v.Tu * r.ph) / (1.7 * r.Aoh ** 2) <= 0.75 * 0.6 * Math.sqrt(v.fc); } },
  ],

  stem: 'A spandrel beam of normal-weight concrete is {b} mm wide and {h} mm deep, with no axial load and no part of the slab counted. It has closed rectangular stirrups of {db} mm bars, whose center line is {co} mm from each face. The concrete has f′<sub>c</sub> = {fc} MPa and the stirrups f<sub>yt</sub> = {fyt} MPa. The factored torque is {Tu} kN·m. Use NSCP 2015 with φ = 0.75, a threshold torque of φ(0.083)√f′<sub>c</sub>·A<sub>cp</sub>²/p<sub>cp</sub>, struts at 45° and A<sub>o</sub> = 0.85A<sub>oh</sub>.',

  figure: figTwistedBeam,
  model: torsionStirrups,
  live: null,

  items: [
    {
      ask: 'Below what factored torque may torsion be neglected?',
      pick: 'Tth', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Tth / 0.75 },
        { name: 'usedCrackingTorque', value: (v, r) => 4 * r.Tth },
        { name: 'usedStirrupArea', value: (v, r) => (r.Tth * r.Aoh ** 2 * r.pcp) / (r.Acp ** 2 * r.ph) },
        { name: 'usedHalfPerimeter', value: (v, r) => 2 * r.Tth },
        { name: 'usedBeamShearCoefficient', value: (v, r) => (r.Tth * 0.17) / 0.083 },
        { name: 'usedPhiTwice', value: (v, r) => 0.75 * r.Tth },
      ],
    },
    {
      ask: 'Determine the area enclosed by the center line of the stirrups.',
      pick: 'Aoh', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedWholeSection', value: (v, r) => r.Acp },
        { name: 'tookCoverOnce', value: (v, r) => (v.b - v.co) * (v.h - v.co) },
        { name: 'usedEightyFivePercent', value: (v, r) => 0.85 * r.Aoh },
        { name: 'usedInsideOfBars', value: (v, r) => (r.x - v.db) * (r.y - v.db) },
        { name: 'usedOutsideOfBars', value: (v, r) => (r.x + v.db) * (r.y + v.db) },
        { name: 'usedEightyFiveOfSection', value: (v, r) => 0.85 * r.Acp },
      ],
    },
    {
      ask: 'Determine the spacing of the stirrups that the torque alone requires.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.s / 0.75 },
        { name: 'usedBothLegs', value: (v, r) => 2 * r.s },
        { name: 'usedAohForAo', value: (v, r) => r.s / 0.85 },
        { name: 'leftOutTwo', value: (v, r) => r.s / 2 },
        { name: 'usedWholeSection', value: (v, r) => (r.s * r.Acp) / r.Aoh },
        { name: 'gaveLargestAllowed', value: (v, r) => r.smax },
      ],
    },
  ],

  solution: (v, r) => [
    `Whole section: A<sub>cp</sub> = ${v.b}(${v.h}) = ${r.Acp.toLocaleString('en-US')} mm², p<sub>cp</sub> = 2(${v.b} + ${v.h}) = ${r.pcp} mm.`,
    `Threshold: 0.75(0.083)√${v.fc}(${r.Acp})²/${r.pcp} = ${say(r.Tth)} kN·m. The torque of ${v.Tu} kN·m is above it, so stirrups for torsion are needed.`,
    `Inside the stirrups: ${r.x}(${r.y}) = ${say(r.Aoh)} mm².`,
    `One leg has ${g(r.At)} mm². From T<sub>u</sub> = φ(2A<sub>o</sub>)A<sub>t</sub>f<sub>yt</sub>/s: s = 0.75(2)(0.85)(${g(r.Aoh)})(${g(r.At)})(${v.fyt})/(${v.Tu} × 10⁶) = ${say(r.s)} mm. It is within the limit of p<sub>h</sub>/8 = ${g(r.ph / 8)} mm. Steel for shear would come on top of this.`,
  ],

  refs: ['NSCP 2015 Section 422.7: torsional strength', 'NSCP 2015 Section 409.7.6.3.3: spacing of stirrups for torsion'],

  // Hand-solved: 0.31125(1.40625)(10) = 4.38; 210(410) = 86 100; 1.275(86100)(78.54)(275)/(20 × 10⁶) = 119.
  reference_instance: { vars: { b: 300, h: 500, co: 45, fc: 25, fyt: 275, db: 10, Tu: 20 }, answers: ['4.38', '86100', '119'] },

  status: 'verified',
  bank_version: null,
};
