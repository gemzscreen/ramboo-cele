// PSAD-STEEL-FLANGEPLATE-001 — moment connection with flange plates: force in a plate, least thickness, length of the welds.
// Situation. Original scenario and wording (ROADMAP §3).
import { flangePlates } from '../../../js/models/flangePlates.js';
import { figFlangePlates } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-FLANGEPLATE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Moment connection with flange plates: force in a plate, least thickness, length of the welds',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 100, max: 380, step: 10, unit: 'kN·m' },
    d: { min: 300, max: 600, step: 50, unit: 'mm' },
    bp: { min: 140, max: 220, step: 10, unit: 'mm' },
    a: { min: 6, max: 10, step: 1, unit: 'mm' },
    Fy: { min: 248, max: 248, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a plate of 10 to 25 mm that is thicker than the weld', test: (v) => { let r; try { r = flangePlates(v); } catch { return false; } return r.t >= 10 && r.t <= 25 && r.t >= v.a + 2; } },
    { rule: 'the welds are longer than the plate is wide', test: (v) => { let r; try { r = flangePlates(v); } catch { return false; } return r.l >= v.bp && r.l <= 400; } },
  ],

  stem: 'A steel beam {d} mm deep is joined to a column with one plate on its top flange and one below its bottom flange. The plates are welded to the column with full strength and to the beam with fillet welds along both long edges only. The plates carry the whole factored moment of {M} kN·m, which puts the top flange in tension; the web connection carries the shear. Take the depth of the beam as the arm between the forces in the plates. The plates are {bp} mm wide, with F<sub>y</sub> = {Fy} MPa. The welds have a leg of {a} mm and are made with E70 electrodes (F<sub>EXX</sub> = 482 MPa).',

  figure: figFlangePlates,
  model: flangePlates,
  live: null,

  items: [
    {
      ask: 'Determine the factored force in each plate.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'halved', value: (v, r) => r.T / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.T },
        { name: 'usedTwoThirds', value: (v, r) => (1.5 * r.T) },
        { name: 'usedNinetyPercent', value: (v, r) => r.T / 0.9 },
        { name: 'dividedByWidth', value: (v, r) => (1000 * v.M) / v.bp },
        { name: 'usedInnerArm', value: (v, r) => r.T / 0.95 / 0.9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the least thickness of the top plate for yielding in tension (φ = 0.90).',
      pick: 't', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => 0.9 * r.t },
        { name: 'usedAllowable', value: (v, r) => (0.9 * r.t) / 0.6 },
        { name: 'usedRupturePhi', value: (v, r) => (0.9 * r.t) / 0.75 },
        { name: 'halfTheForce', value: (v, r) => r.t / 2 },
        { name: 'usedShearYield', value: (v, r) => r.t / 0.6 },
        { name: 'usedHalfWidth', value: (v, r) => 2 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'Determine the least length of each of the two side welds on a plate (φ = 0.75).',
      pick: 'l', unit: 'mm', sig: 3,
      distractors: [
        { name: 'oneWeld', value: (v, r) => 2 * r.l },
        { name: 'leftOutPhi', value: (v, r) => 0.75 * r.l },
        { name: 'usedLegForThroat', value: (v, r) => 0.707 * r.l },
        { name: 'leftOutShearFactor', value: (v, r) => 0.6 * r.l },
        { name: 'leftOutThroatTwice', value: (v, r) => r.l / 0.707 },
        { name: 'fourWelds', value: (v, r) => r.l / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.l) >= 0.03 * r.l,
    },
  ],

  solution: (v, r) => [
    `The moment is a pair of forces: T = ${v.M}/${v.d / 1000} = ${say(r.T)} kN, tension in one plate and compression in the other.`,
    `φF<sub>y</sub>b t = T: t = ${g(1000 * r.T)}/(0.90 × ${v.Fy} × ${v.bp}) = ${say(r.t)} mm. Use the next plate thickness on the market. The plate in compression must also be checked for buckling between the welds.`,
    `One millimetre of weld carries 0.75(0.6 × 482)(0.707 × ${v.a}) = ${g(1000 * r.q)} N. Each of the two welds: ${g(1000 * r.T)}/(2 × ${g(1000 * r.q)}) = ${say(r.l)} mm. This is not less than the plate width of ${v.bp} mm, as welds along the edges only require.`,
  ],

  refs: ['NSCP 2015: welded connections (Chapter 5)', 'Steel design: flange-plate moment connection'],

  // Hand-solved: 450; 12.6; 183.
  reference_instance: { vars: { M: 180, d: 400, bp: 160, a: 8, Fy: 248 }, answers: ['450', '12.6', '183'] },

  status: 'verified',
  bank_version: null,
};
