// PSAD-PSC-ENDS-001 — straight tendon: force limits at the ends at transfer, moment for zero bottom stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { endForce } from '../../../js/models/endForce.js';
import { figStraightTendon } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-ENDS-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Straight tendon: force limits at the ends at transfer, moment for zero bottom stress',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    h: { min: 450, max: 800, step: 25, unit: 'mm' },
    e: { min: 100, max: 250, step: 10, unit: 'mm' },
    fci: { min: 24, max: 35, step: 1, unit: 'MPa' },
    R: { min: 76, max: 88, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the tendon is inside the section', test: (v) => v.e <= 0.5 * v.h - 75 },
    { rule: 'the top limits the force, by 5% or more', test: (v) => { let r; try { r = endForce(v); } catch { return false; } return r.Pb >= 1.05 * r.Pt && r.Pb <= 2.2 * r.Pt; } },
  ],

  stem: 'A rectangular pretensioned beam {b} mm wide and {h} mm deep is simply supported. Its straight tendon lies {e} mm below the centroid from end to end. When the force is released, the concrete has a strength of {fci} MPa. At the ends, NSCP 2015 allows a tension of 0.50√f′<sub>ci</sub> and a compression of 0.70f′<sub>ci</sub>, both in MPa. The top has no bonded steel for tension. Study the sections at the ends, where the loads cause no moment, and take the prestress there as fully developed. After all losses, {R}% of the force at transfer is left.',

  figure: figStraightTendon,
  model: endForce,
  live: null,

  items: [
    {
      ask: 'Determine the largest force at transfer for the tension limit at the top.',
      pick: 'Pt', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCompressionLimit', value: (v, r) => r.Pb },
        { name: 'leftOutDirectStress', value: (v, r) => (r.ft * r.A * v.h) / (6000 * v.e) },
        { name: 'leftOutEccentricity', value: (v, r) => (r.ft * r.A) / 1000 },
        { name: 'usedQuarterRoot', value: (v, r) => r.Pt / 2 },
        { name: 'addedDirectStress', value: (v, r) => (r.ft * r.A) / ((6 * v.e) / v.h + 1) / 1000 },
        { name: 'usedSixtyTwoHundredths', value: (v, r) => 1.24 * r.Pt },
      ],
    },
    {
      ask: 'Determine the largest force at transfer for the compression limit at the bottom.',
      pick: 'Pb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedSixtyPercent', value: (v, r) => (0.6 * r.Pb) / 0.7 },
        { name: 'usedServiceLimit', value: (v, r) => (0.45 * r.Pb) / 0.7 },
        { name: 'gaveTensionLimit', value: (v, r) => r.Pt },
        { name: 'leftOutDirectStress', value: (v, r) => (r.fb * r.A * v.h) / (6000 * v.e) },
        { name: 'leftOutEccentricity', value: (v, r) => (r.fb * r.A) / 1000 },
        { name: 'usedWholeStrength', value: (v, r) => r.Pb / 0.7 },
      ],
    },
    {
      ask: 'The beam is given the smaller of the two forces. After all losses, what moment at midspan makes the stress at the bottom zero?',
      pick: 'M0', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => (100 * r.M0) / v.R },
        { name: 'usedOtherForce', value: (v, r) => (r.M0 * Math.max(r.Pt, r.Pb)) / r.P },
        { name: 'leftOutDirectStress', value: (v, r) => ((v.R / 100) * r.P * v.e) / 1000 },
        { name: 'subtractedKern', value: (v, r) => ((v.R / 100) * r.P * (v.e - v.h / 6)) / 1000 },
        { name: 'usedThirdOfDepth', value: (v, r) => ((v.R / 100) * r.P * (v.e + v.h / 3)) / 1000 },
        { name: 'usedHalfDepth', value: (v, r) => ((v.R / 100) * r.P * (v.e + v.h / 2)) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `A = ${v.b}(${v.h}) = ${r.A.toLocaleString('en-US')} mm², and 6e/h = 6(${v.e})/${v.h} = ${g((6 * v.e) / v.h)}. At the top of the ends the stress is (P/A)(6e/h − 1) in tension, and at the bottom (P/A)(1 + 6e/h) in compression.`,
    `Top: 0.50√${v.fci} = ${g(r.ft)} MPa. P = ${g(r.ft)}(${r.A})/[1000(${g((6 * v.e) / v.h - 1)})] = ${say(r.Pt)} kN.`,
    `Bottom: 0.70(${v.fci}) = ${g(r.fb)} MPa. P = ${g(r.fb)}(${r.A})/[1000(${g((6 * v.e) / v.h + 1)})] = ${say(r.Pb)} kN.`,
    `The top governs. After losses the force is ${v.R / 100}(${g(r.P)}) = ${g((v.R / 100) * r.P)} kN. The bottom stress is zero when M = P(h/6 + e) = ${g((v.R / 100) * r.P)}(${g((v.h / 6 + v.e) / 1000)}) = ${say(r.M0)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 424.5.3: concrete stresses at transfer', 'Prestressed concrete: combined stresses'],

  // Hand-solved: 2.6458(180)/0.5 = 952; 19.6(180)/2.5 = 1411; 0.82(952.5)(0.25) = 195.3.
  reference_instance: { vars: { b: 300, h: 600, e: 150, fci: 28, R: 82 }, answers: ['952', '1410', '195'] },

  status: 'verified',
  bank_version: null,
};
