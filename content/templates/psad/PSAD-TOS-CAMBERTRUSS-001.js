// PSAD-TOS-CAMBERTRUSS-001 — roof truss with top chords made too long on purpose: chord force, camber, deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { camberTruss } from '../../../js/models/camberTruss.js';
import { figCamberTruss } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-CAMBERTRUSS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Roof truss with top chords made too long on purpose: chord force, camber, deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 3, max: 7, step: 0.25, unit: 'm' },
    h: { min: 1.5, max: 3.5, step: 0.25, unit: 'm' },
    e: { min: 2, max: 8, step: 0.5, unit: 'mm' },
    P: { min: 40, max: 160, step: 5, unit: 'kN' },
    At: { min: 1800, max: 5000, step: 100, unit: 'mm²' },
    Ab: { min: 800, max: 2400, step: 100, unit: 'mm²' },
  },
  constraints: [
    { rule: 'a common slope', test: (v) => v.h >= 0.35 * v.a && v.h <= 0.8 * v.a },
    { rule: 'the camber fits the load', test: (v) => { let r; try { r = camberTruss(v); } catch { return false; } return r.u >= 1.1 * r.y && r.u <= 3 * r.y && r.y >= 2; } },
  ],

  stem: 'A truss has a straight tie of 2 × {a} m, two equal top chords that meet {h} m above the middle of the tie, and a vertical rod from this top joint down to the middle of the tie. All joints are pins. The left end is on a pin and the right end on a roller. A machine of {P} kN hangs from the lower middle joint. Neglect the weight of the truss. Each top chord has {At} mm², the tie and the rod have {Ab} mm², and E is 200 GPa.',

  figure: figCamberTruss,
  model: camberTruss,
  live: null,

  items: [
    {
      ask: 'Determine the force in each top chord.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'horizontalPart', value: (v, r) => r.H },
        { name: 'wholeLoad', value: (v, r) => 2 * r.N },
        { name: 'halfLoad', value: (v, r) => v.P / 2 },
        { name: 'cosineForSine', value: (v, r) => (v.P * r.c) / (2 * v.a) },
        { name: 'sineMultiplied', value: (v, r) => (v.P * v.h) / (2 * r.c) },
        { name: 'load', value: (v, r) => v.P },
        { name: 'tangent', value: (v, r) => (v.P * v.h) / (2 * v.a) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'The shop makes each top chord {e} mm longer than the drawing shows. How much higher than on the drawing does the lower middle joint stand before any load acts?',
      pick: 'u', unit: 'mm', sig: 3,
      distractors: [
        { name: 'oneChord', value: (v, r) => r.u / 2 },
        { name: 'sameAsChord', value: (v, r) => v.e },
        { name: 'verticalPart', value: (v, r) => (v.e * v.h) / r.c },
        { name: 'twoChords', value: (v, r) => 2 * v.e },
        { name: 'tieFactor', value: (v, r) => (v.e * v.a) / v.h },
        { name: 'bothTwice', value: (v, r) => 2 * r.u },
        { name: 'twoVerticalParts', value: (v, r) => (2 * v.e * v.h) / r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.03 * r.u,
    },
    {
      ask: 'How far does the load move the lower middle joint down?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'rodLeftOut', value: (v, r) => r.y - (5 * v.P * v.h) / v.Ab },
        { name: 'chordsOnly', value: (v, r) => (10 * v.P * r.kc ** 2 * r.c) / v.At },
        { name: 'tieLeftOut', value: (v, r) => r.y - (10 * v.P * r.kt ** 2 * v.a) / v.Ab },
        { name: 'oneSide', value: (v, r) => (r.y + (5 * v.P * v.h) / v.Ab) / 2 },
        { name: 'energyOnly', value: (v, r) => r.y / 2 },
        { name: 'forceNotSquared', value: (v, r) => 5 * v.P * ((2 * r.kc * r.c) / v.At + (2 * r.kt * v.a) / v.Ab + v.h / v.Ab) },
        { name: 'chordsLeftOut', value: (v, r) => r.y - (10 * v.P * r.kc ** 2 * r.c) / v.At },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `A top chord is √(${v.a}² + ${v.h}²) = ${g(r.c)} m long. The rod pulls the top joint down with ${v.P} kN. 2N(${v.h}/${g(r.c)}) = ${v.P}, so N = ${say(r.N)} kN, compression.`,
    `Use virtual work with a unit load at the lower middle joint. It gives ${g(r.kc)} in each top chord. The rise is Σn(ΔL) = 2(${g(r.kc)})(${v.e}) = ${say(r.u)} mm. The truss is statically determinate, so the longer chords bring no forces into it.`,
    `The unit forces are ${g(r.kc)} in the top chords, a/(2h) = ${g(r.kt)} in the tie and 1 in the rod. δ = ΣNnL/(AE) = (${v.P}/200)[2(${g(r.kc)})²(${g(1000 * r.c)})/${v.At} + 2(${g(r.kt)})²(${1000 * v.a})/${v.Ab} + 1²(${1000 * v.h})/${v.Ab}] = ${say(r.y)} mm. The camber is larger, so the joint still stands ${g(r.u - r.y)} mm high under the load.`,
  ],

  refs: ['Theory of structures: virtual work for trusses, camber'],

  // Hand-solved: 4 and 3 m: 5 m; 96(5/6) = 80; 2(5/6)4 = 6.66667; 0.48[2(25/36)5000/2500 + 2(4/9)4000/1200 + 3000/1200] = 3.95556.
  reference_instance: { vars: { a: 4, h: 3, e: 4, P: 96, At: 2500, Ab: 1200 }, answers: ['80.0', '6.67', '3.96'] },

  status: 'verified',
  bank_version: null,
};
