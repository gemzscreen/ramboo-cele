// PSAD-TOS-STEPPED-001 — cantilever with a heavier section near the wall: moment at the change, deflection and slope at the end.
// Situation. Original scenario and wording (ROADMAP §3).
import { steppedCantilever } from '../../../js/models/steppedCantilever.js';
import { figSteppedCantilever } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-STEPPED-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Cantilever with a heavier section near the wall: moment at the change, deflection and slope at the end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 2.4, max: 4.5, step: 0.1, unit: 'm' },
    a: { min: 0.8, max: 2.4, step: 0.1, unit: 'm' },
    P: { min: 6, max: 50, step: 1, unit: 'kN' },
    I1: { min: 80, max: 300, step: 10, unit: '× 10⁶ mm⁴' },
    I2: { min: 30, max: 150, step: 5, unit: '× 10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'the change is 25 to 60% of the way out', test: (v) => v.a >= 0.25 * v.L && v.a <= 0.6 * v.L },
    { rule: 'the lighter part has 30 to 65% of the stiffness', test: (v) => v.I2 >= 0.3 * v.I1 && v.I2 <= 0.65 * v.I1 },
    { rule: 'the deflection is L/400 to L/100', test: (v) => { let r; try { r = steppedCantilever(v); } catch { return false; } return r.y >= 2.5 * v.L && r.y <= 10 * v.L; } },
  ],

  stem: 'A steel cantilever {L} m long holds a loading platform. From the wall to a point {a} m out, its section is stiffened and has I = {I1} × 10⁶ mm⁴. The rest has I = {I2} × 10⁶ mm⁴. A load of {P} kN hangs from the free end. E = 200 GPa. Neglect the weight of the beam and the deflection from shear.',

  figure: figSteppedCantilever,
  model: steppedCantilever,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at the point where the section changes.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveMomentAtWall', value: (v, r) => v.P * v.L },
        { name: 'usedHeavierPart', value: (v, r) => v.P * v.a },
        { name: 'tookHalf', value: (v, r) => r.M / 2 },
        { name: 'usedHalfLength', value: (v, r) => (v.P * v.L) / 2 },
        { name: 'sharedByStiffness', value: (v, r) => (v.P * v.L * v.I2) / v.I1 },
        { name: 'tookThird', value: (v, r) => (v.P * v.L) / 3 },
      ],
    },
    {
      ask: 'Determine the deflection of the free end.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookHeavierSection', value: (v, r) => r.y1 },
        { name: 'tookLighterSection', value: (v, r) => r.y2 },
        { name: 'usedMeanOfSections', value: (v, r) => (2000 * v.P * v.L ** 3) / (3 * 200 * (v.I1 + v.I2)) },
        { name: 'swappedSections', value: (v, r) => ((1000 * v.P) / 3) * ((v.L ** 3 - r.b ** 3) / (200 * v.I2) + r.b ** 3 / (200 * v.I1)) },
        { name: 'usedPartsAlone', value: (v, r) => ((1000 * v.P) / 3) * (v.a ** 3 / (200 * v.I1) + r.b ** 3 / (200 * v.I2)) },
        { name: 'leftOutLighterPart', value: (v, r) => ((1000 * v.P) / 3) * ((v.L ** 3 - r.b ** 3) / (200 * v.I1)) },
      ],
    },
    {
      ask: 'Determine the slope of the free end.',
      pick: 's', unit: '× 10⁻³ rad', sig: 3,
      distractors: [
        { name: 'tookHeavierSection', value: (v, r) => (1000 * v.P * v.L * v.L) / (400 * v.I1) },
        { name: 'tookLighterSection', value: (v, r) => (1000 * v.P * v.L * v.L) / (400 * v.I2) },
        { name: 'dividedDeflectionByLength', value: (v, r) => r.y / v.L },
        { name: 'usedPartsAlone', value: (v, r) => ((1000 * v.P) / 2) * ((v.a * v.a) / (200 * v.I1) + (r.b * r.b) / (200 * v.I2)) },
        { name: 'swappedSections', value: (v, r) => ((1000 * v.P) / 2) * ((v.L * v.L - r.b * r.b) / (200 * v.I2) + (r.b * r.b) / (200 * v.I1)) },
        { name: 'leftOutLighterPart', value: (v, r) => ((1000 * v.P) / 2) * ((v.L * v.L - r.b * r.b) / (200 * v.I1)) },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.s },
      ],
    },
  ],

  solution: (v, r) => [
    `Measure x from the free end, so M = ${v.P}x. The change is at x = ${g(v.L)} − ${g(v.a)} = ${g(r.b)} m, where M = ${say(r.M)} kN·m.`,
    `EI of the heavier part: 200(${v.I1}) = ${g(200 * v.I1)} kN·m². Of the lighter part: ${g(200 * v.I2)} kN·m².`,
    `Unit load at the free end: m = x. Deflection = ∫Mm dx/EI = (${v.P}/3)[${g(r.b)}³/${g(200 * v.I2)} + (${g(v.L)}³ − ${g(r.b)}³)/${g(200 * v.I1)}] = ${g(r.y / 1000)} m, or ${say(r.y).split(' say ').pop()} mm.`,
    `Unit couple at the free end: m = 1. Slope = (${v.P}/2)[${g(r.b)}²/${g(200 * v.I2)} + (${g(v.L)}² − ${g(r.b)}²)/${g(200 * v.I1)}] = ${g(r.s / 1000)} rad, or ${say(r.s).split(' say ').pop()} × 10⁻³ rad.`,
    `As a check, the deflection must lie between ${g(r.y1)} mm for the heavier section all the way and ${g(r.y2)} mm for the lighter one.`,
  ],

  refs: ['Theory of structures: virtual work for beams with a change of section'],

  // Hand-solved: 20(2) = 40; (20/3)(8/12,000 + 19/20,000) = 10.78 mm; 10(4/12,000 + 5/20,000) = 5.83.
  reference_instance: { vars: { L: 3, a: 1, P: 20, I1: 100, I2: 60 }, answers: ['40.0', '10.8', '5.83'] },

  status: 'verified',
  bank_version: null,
};
