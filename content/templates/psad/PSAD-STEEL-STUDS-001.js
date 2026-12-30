// PSAD-STEEL-STUDS-001 — composite floor beam: stress block, design moment, force on a stud.
// Situation. Original scenario and wording (ROADMAP §3).
import { studBeam } from '../../../js/models/studBeam.js';
import { figStudBeam } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-STUDS-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Composite floor beam: stress block, design moment, force on a stud',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    As: { min: 5000, max: 11000, step: 500, unit: 'mm²' },
    Fy: { min: 248, max: 345, step: 97, unit: 'MPa' },
    d: { min: 350, max: 550, step: 50, unit: 'mm' },
    t: { min: 100, max: 140, step: 10, unit: 'mm' },
    b: { min: 1800, max: 2800, step: 200, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
    n: { min: 40, max: 100, step: 4, unit: '' },
  },
  constraints: [
    { rule: 'the stress block stays inside the slab, and a stud can carry its share', test: (v) => { let r; try { r = studBeam(v); } catch { return false; } return r.a <= 0.85 * v.t && r.a >= 0.3 * v.t && r.Q >= 50 && r.Q <= 85; } },
    { rule: 'the section is a usual one', test: (v) => v.As / v.d >= 13 && v.As / v.d <= 24 },
  ],

  stem: 'A steel floor beam {d} mm deep has an area of {As} mm² and F<sub>y</sub> = {Fy} MPa. It acts together with a solid concrete slab {t} mm thick that rests on its top flange. The effective width of the slab is {b} mm and f′<sub>c</sub> = {fc} MPa. {n} headed studs are spread evenly over the simple span. The action is fully composite, and the stress block lies in the slab. Use φ = 0.90.',

  figure: figStudBeam,
  model: studBeam,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the stress block in the slab.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => 0.85 * r.a },
        { name: 'gaveSlab', value: (v, r) => v.t },
        { name: 'gaveNeutralAxis', value: (v, r) => r.a / 0.85 },
        { name: 'usedHalfOfSteel', value: (v, r) => r.a / 2 },
        { name: 'appliedPhi', value: (v, r) => 0.9 * r.a },
        { name: 'usedBothFactors', value: (v, r) => r.a / 0.7225 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.05 * r.a,
    },
    {
      ask: 'Determine the design flexural strength of the composite beam.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.M / 0.9 },
        { name: 'usedWholeBlock', value: (v, r) => (0.9 * r.T * (v.d / 2 + v.t - r.a)) / 1000 },
        { name: 'leftOutSlab', value: (v, r) => (0.9 * r.T * v.d) / 2000 },
        { name: 'usedMiddleOfSlab', value: (v, r) => (0.9 * r.T * (v.d + v.t)) / 2000 },
        { name: 'measuredFromBottom', value: (v, r) => (0.9 * r.T * (v.d + v.t - r.a / 2)) / 1000 },
        { name: 'leftOutBlock', value: (v, r) => (0.9 * r.T * (v.d / 2 + v.t)) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.05 * Math.abs(r.M),
    },
    {
      ask: 'What force must each stud transfer when the beam reaches its nominal flexural strength?',
      pick: 'Q', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedAllStuds', value: (v, r) => r.Q / 2 },
        { name: 'appliedPhi', value: (v, r) => 0.9 * r.Q },
        { name: 'usedSlabStrength', value: (v, r) => (1.7 * v.fc * v.b * v.t) / (1000 * v.n) },
        { name: 'dividedByPhi', value: (v, r) => r.Q / 0.9 },
        { name: 'usedQuarterOfStuds', value: (v, r) => 2 * r.Q },
        { name: 'leftOutFactor', value: (v, r) => 0.85 * r.Q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * Math.abs(r.Q),
    },
  ],

  solution: (v, r) => [
    `The whole steel section yields in tension: T = ${v.As}(${v.Fy})/1000 = ${g(r.T)} kN. The slab balances it: a = ${g(r.T)}(1000)/[0.85(${v.fc})(${v.b})] = ${say(r.a)} mm, less than ${v.t} mm.`,
    `Lever arm: ${v.d}/2 + ${v.t} − ${g(r.a)}/2 = ${g(v.d / 2 + v.t - r.a / 2)} mm. φM<sub>n</sub> = 0.90(${g(r.T)})(${g(v.d / 2 + v.t - r.a / 2)})/1000 = ${say(r.M)} kN·m.`,
    `Between the end of the beam and midspan, ${v.n / 2} studs bring the whole ${g(r.T)} kN into the slab: ${g(r.T)}/${v.n / 2} = ${say(r.Q)} kN each.`,
  ],

  refs: ['NSCP 2015 Section 509 and AISC 360-10 Chapter I: composite beams'],

  // Hand-solved: 2760/47.6 = 58.0; 2484(0.29101) = 723; 2760/40 = 69.0.
  reference_instance: { vars: { As: 8000, Fy: 345, d: 400, t: 120, b: 2000, fc: 28, n: 80 }, answers: ['58.0', '723', '69.0'] },

  status: 'verified',
  bank_version: null,
};
