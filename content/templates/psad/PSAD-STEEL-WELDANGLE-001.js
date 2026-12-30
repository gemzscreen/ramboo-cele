// PSAD-STEEL-WELDANGLE-001 — force at an angle to two fillet welds: strength along the weld, gain from the angle, length of the welds.
// Situation. Original scenario and wording (ROADMAP §3).
import { inclinedWeld } from '../../../js/models/inclinedWeld.js';
import { figInclinedWeld } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-WELDANGLE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Force at an angle to two fillet welds: strength along the weld, gain from the angle, length of the welds',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    w: { min: 6, max: 10, step: 1, unit: 'mm' },
    q: { min: 30, max: 75, step: 5, unit: '°' },
    P: { min: 250, max: 700, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the welds are 80 to 300 mm long', test: (v) => { let r; try { r = inclinedWeld(v); } catch { return false; } return r.L >= 80 && r.L <= 300 && r.L >= 10 * v.w; } },
  ],

  stem: 'A steel plate is joined to the flange of a column by two equal, parallel fillet welds with legs of {w} mm. A factored force of {P} kN pulls the plate in its own plane, through the center of the welds, at an angle of {q}° with the lines of the welds. The electrodes have F<sub>EXX</sub> = 485 MPa. Use φ = 0.75 and a throat of 0.707 of the leg. The base metal is strong enough.',

  figure: figInclinedWeld,
  model: inclinedWeld,
  live: null,

  items: [
    {
      ask: 'Determine the design strength of one millimetre of weld for a force along the weld.',
      pick: 'b', unit: 'kN/mm', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.b / 0.75 },
        { name: 'usedLeg', value: (v, r) => r.b / 0.707 },
        { name: 'leftOutShearFactor', value: (v, r) => r.b / 0.6 },
        { name: 'usedPhiNine', value: (v, r) => (0.9 * r.b) / 0.75 },
        { name: 'withAngle', value: (v, r) => r.b * r.f },
        { name: 'usedHalfLeg', value: (v, r) => (0.5 * r.b) / 0.707 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.05 * Math.abs(r.b),
    },
    {
      ask: 'By what factor does the strength grow because of the angle of the force, by 1.0 + 0.50 sin<sup>1.5</sup>θ?',
      pick: 'f', unit: '', sig: 3,
      distractors: [
        { name: 'usedSquareWeld', value: (v, r) => 1.5 },
        { name: 'usedCosine', value: (v, r) => 1 + 0.5 * Math.cos((v.q * Math.PI) / 180) ** 1.5 },
        { name: 'leftOutPower', value: (v, r) => 1 + 0.5 * Math.sin((v.q * Math.PI) / 180) },
        { name: 'leftOutHalf', value: (v, r) => 1 + Math.sin((v.q * Math.PI) / 180) ** 1.5 },
        { name: 'usedSquare', value: (v, r) => 1 + 0.5 * Math.sin((v.q * Math.PI) / 180) ** 3 },
        { name: 'noGain', value: (v, r) => 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Determine the calculated length of each weld for this force.',
      pick: 'L', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutAngle', value: (v, r) => r.L * r.f },
        { name: 'totalLength', value: (v, r) => 2 * r.L },
        { name: 'usedPartAlong', value: (v, r) => r.L * r.f * Math.cos((v.q * Math.PI) / 180) },
        { name: 'usedSquareWeld', value: (v, r) => (r.L * r.f) / 1.5 },
        { name: 'leftOutPhi', value: (v, r) => 0.75 * r.L },
        { name: 'usedLeg', value: (v, r) => 0.707 * r.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.05 * Math.abs(r.L),
    },
  ],

  solution: (v, r) => [
    `Weld metal in shear on the throat: 0.75(0.60)(485)(0.707 × ${v.w})/1000 = ${say(r.b)} kN/mm.`,
    `sin ${v.q}° = ${g(Math.sin(v.q * Math.PI / 180))}. Factor: 1.0 + 0.50(${g(Math.sin(v.q * Math.PI / 180))})<sup>1.5</sup> = ${say(r.f)}. A weld is stronger when the force crosses it.`,
    `Two welds: 2L(${g(r.b)})(${g(r.f)}) = ${v.P}, so L = ${say(r.L)} mm for each weld. On a drawing this is rounded up.`,
  ],

  refs: ['NSCP 2015 Section 510.2.4: strength of fillet welds'],

  // Hand-solved: 1.23; 1.30; 156.
  reference_instance: { vars: { w: 8, q: 45, P: 500 }, answers: ['1.23', '1.30', '156'] },

  status: 'verified',
  bank_version: null,
};
