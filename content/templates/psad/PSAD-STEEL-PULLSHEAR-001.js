// PSAD-STEEL-PULLSHEAR-001 — bolts in tension and shear at once: shear stress, reduced tensile stress, design tension strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { pulledShearedBolts } from '../../../js/models/pulledShearedBolts.js';
import { figPulledShearedBolts } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-PULLSHEAR-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Bolts in tension and shear at once: shear stress, reduced tensile stress, design tension strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 300, max: 900, step: 10, unit: 'kN' },
    q: { min: 30, max: 60, step: 5, unit: '°' },
    n: { min: 6, max: 10, step: 2, unit: 'bolts' },
    D: { min: 20, max: 24, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: 'the bolts are safe and both stresses are more than 30% of their limits', test: (v) => { let r; try { r = pulledShearedBolts(v); } catch { return false; } return r.fv >= 95 && r.fv <= 235 && (1000 * r.T) / (v.n * r.A) >= 145 && r.R >= 1.03 * r.T; } },
  ],

  stem: 'A bracket is bolted to the flange of a column with {n} A325 bolts of {D} mm. A factored force of {P} kN acts through the center of the bolt group, at an angle of {q}° with the axes of the bolts, so it pulls and shears them at once. By NSCP 2015, F<sub>nt</sub> = 620 MPa and F<sub>nv</sub> = 372 MPa with threads in the shear plane, φ = 0.75, and F′<sub>nt</sub> = 1.3F<sub>nt</sub> − F<sub>nt</sub>f<sub>rv</sub>/(φF<sub>nv</sub>) ≤ F<sub>nt</sub>. Neglect prying.',

  figure: figPulledShearedBolts,
  model: pulledShearedBolts,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress in the bolts.',
      pick: 'fv', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedCosine', value: (v, r) => (1000 * r.T) / (v.n * r.A) },
        { name: 'usedWholeForce', value: (v, r) => (1000 * v.P) / (v.n * r.A) },
        { name: 'usedDoubleShear', value: (v, r) => r.fv / 2 },
        { name: 'usedNetArea', value: (v, r) => r.fv / 0.75 },
        { name: 'usedSquareBolts', value: (v, r) => (1000 * r.V) / (v.n * v.D * v.D) },
        { name: 'usedTangent', value: (v, r) => (1000 * v.P * Math.tan((v.q * Math.PI) / 180)) / (v.n * r.A) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.fv) >= 0.05 * Math.abs(r.fv),
    },
    {
      ask: 'Determine the reduced nominal tensile stress of the bolts.',
      pick: 'Fn', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutReduction', value: (v, r) => 620 },
        { name: 'leftOutPhi', value: (v, r) => 806 - (620 / 372) * r.fv },
        { name: 'leftOutIncrease', value: (v, r) => 620 - (620 / 279) * r.fv },
        { name: 'subtractedShearStress', value: (v, r) => 806 - r.fv },
        { name: 'usedPhiOnly', value: (v, r) => 465 },
        { name: 'usedCircle', value: (v, r) => 620 * Math.sqrt(1 - (r.fv / 279) ** 2) },
      ],
      valid: (x, v, r) => x > 60 && Math.abs(x - r.Fn) >= 0.05 * r.Fn,
    },
    {
      ask: 'Determine the design tension strength of the whole group with this shear.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.R / 0.75 },
        { name: 'leftOutReduction', value: (v, r) => (0.75 * 620 * v.n * r.A) / 1000 },
        { name: 'gaveAppliedTension', value: (v, r) => r.T },
        { name: 'usedShearStrength', value: (v, r) => (0.75 * 372 * v.n * r.A) / 1000 },
        { name: 'usedNetArea', value: (v, r) => 0.75 * r.R },
        { name: 'leftOutTwoBolts', value: (v, r) => (r.R * (v.n - 2)) / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.05 * Math.abs(r.R),
    },
  ],

  solution: (v, r) => [
    `Area of a bolt: ${g(r.A)} mm². The part of the force across the bolts is V = ${v.P} sin ${v.q}° = ${g(r.V)} kN. f<sub>rv</sub> = ${g(1000 * r.V)}/(${v.n} × ${g(r.A)}) = ${say(r.fv)} MPa, below φF<sub>nv</sub> = 279 MPa.`,
    `F′<sub>nt</sub> = 1.3(620) − 620(${g(r.fv)})/(0.75 × 372) = ${say(r.Fn)} MPa, not above 620 MPa.`,
    `Design strength: 0.75(${g(r.Fn)})(${v.n})(${g(r.A)})/1000 = ${say(r.R)} kN. The pull is ${v.P} cos ${v.q}° = ${g(r.T)} kN, so the bolts are safe.`,
  ],

  refs: ['NSCP 2015 Section 510.3.7: combined tension and shear in bearing-type connections'],

  // Hand-solved: 161; 448; 766.
  reference_instance: { vars: { P: 520, q: 45, n: 6, D: 22 }, answers: ['161', '448', '766'] },

  status: 'verified',
  bank_version: null,
};
