// PSAD-STEEL-MOMENTSHAPE-001 — unbraced beam with a moment at one end: largest moment, factor Cb, design moment strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { cbFactor } from '../../../js/models/cbFactor.js';
import { figEndMomentBeam } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-MOMENTSHAPE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Unbraced beam with a moment at one end: largest moment, factor Cb, design moment strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 6, max: 11, step: 0.5, unit: 'm' },
    w: { min: 12, max: 40, step: 1, unit: 'kN/m' },
    M: { min: 40, max: 260, step: 10, unit: 'kN·m' },
    Q: { min: 100, max: 320, step: 10, unit: 'kN·m' },
    P: { min: 200, max: 480, step: 10, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the end moment changes the picture', test: (v) => { let r; try { r = cbFactor(v); } catch { return false; } return v.M >= 0.35 * v.w * v.L * v.L / 8 && v.M <= 1.05 * v.w * v.L * v.L / 8 && Math.abs(r.S - v.M) >= 0.05 * r.X; } },
    { rule: 'the unbraced length matters', test: (v) => v.Q <= 0.8 * v.P && v.Q >= 0.45 * v.P },
    { rule: 'the beam is used in earnest', test: (v) => { let r; try { r = cbFactor(v); } catch { return false; } return r.X >= 0.55 * r.D && r.X <= 1.15 * r.D && r.C * v.Q <= 0.97 * v.P; } },
  ],

  stem: 'A steel beam with a doubly symmetric, compact I-section spans {L} m and is braced against sideways movement and twisting only at its two supports. It carries a factored load of {w} kN/m. At the left support the beam continues into the next span, which gives a factored moment of {M} kN·m there with tension on top. The right support gives no moment. For uniform bending (C<sub>b</sub> = 1) the design strength in lateral-torsional buckling is {Q} kN·m, and φM<sub>p</sub> is {P} kN·m. C<sub>b</sub> = 12.5M<sub>max</sub>/(2.5M<sub>max</sub> + 3M<sub>A</sub> + 4M<sub>B</sub> + 3M<sub>C</sub>), with the moments at the quarter points and all moments without sign.',

  figure: figEndMomentBeam,
  model: cbFactor,
  live: null,

  items: [
    {
      ask: 'Determine the largest moment in the span, without its sign.',
      pick: 'X', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simpleBeam', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'atMiddle', value: (v, r) => (v.w * v.L * v.L) / 8 - v.M / 2 },
        { name: 'otherOne', value: (v, r) => Math.min(r.S, v.M) },
        { name: 'fullEndMoment', value: (v, r) => Math.abs((v.w * v.L * v.L) / 8 - v.M) },
        { name: 'added', value: (v, r) => (v.w * v.L * v.L) / 8 + v.M / 2 },
        { name: 'fixedPropped', value: (v, r) => (9 * v.w * v.L * v.L) / 128 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.X) >= 0.02 * r.X,
    },
    {
      ask: 'Determine the factor C<sub>b</sub>.',
      pick: 'C', unit: '', sig: 3,
      distractors: [
        { name: 'uniform', value: (v, r) => 1 },
        { name: 'simpleBeam', value: (v, r) => 1.14 },
        { name: 'middleOnly', value: (v, r) => (12.5 * r.X) / (6.5 * r.X + 4 * r.b + 2 * r.a) },
        { name: 'withSigns', value: (v, r) => (12.5 * r.X) / (2.5 * r.X + 3 * r.c + 4 * r.b - 3 * r.a) },
        { name: 'equalWeights', value: (v, r) => (12.5 * r.X) / (2.5 * r.X + (10 * (r.a + r.b + r.c)) / 3) },
        { name: 'noMaximum', value: (v, r) => (10 * r.X) / (3 * r.a + 4 * r.b + 3 * r.c) },
        { name: 'endAsMaximum', value: (v, r) => (12.5 * v.M) / (2.5 * v.M + 3 * r.a + 4 * r.b + 3 * r.c) },
      ],
      valid: (x, v, r) => x >= 1 && x <= 3 && Math.abs(x - r.C) >= 0.025 * r.C,
    },
    {
      ask: 'Determine the design moment strength of the beam.',
      pick: 'D', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'uniform', value: (v, r) => v.Q },
        { name: 'plastic', value: (v, r) => v.P },
        { name: 'divided', value: (v, r) => v.Q / r.C },
        { name: 'phiAgain', value: (v, r) => 0.9 * r.D },
        { name: 'simpleBeam', value: (v, r) => 1.14 * v.Q },
        { name: 'mean', value: (v, r) => (v.Q + v.P) / 2 },
        { name: 'phiOff', value: (v, r) => r.D / 0.9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.02 * r.D,
    },
  ],

  solution: (v, r) => [
    `Left reaction: ${v.w}(${v.L})/2 + ${v.M}/${v.L} = ${g(r.R)} kN. The shear is zero ${g(r.R)}/${v.w} = ${g(r.x0)} m from there: M = ${g(r.R)}²/(2 × ${v.w}) − ${v.M} = ${g(r.S)} kN·m. ${r.S > v.M ? 'This is more than the moment at the support' : 'The moment at the support is larger'}, so M<sub>max</sub> = ${say(r.X)} kN·m.`,
    `Quarter points: ${g(r.a)}, ${g(r.b)} and ${g(r.c)} kN·m without sign. C<sub>b</sub> = 12.5(${g(r.X)})/[2.5(${g(r.X)}) + 3(${g(r.a)}) + 4(${g(r.b)}) + 3(${g(r.c)})] = ${say(r.C)}.`,
    `φM<sub>n</sub> = ${g(r.C)}(${v.Q}) = ${g(r.C * v.Q)} kN·m, which is less than φM<sub>p</sub> = ${v.P} kN·m, so it is ${say(r.D)} kN·m. ${r.X <= r.D ? 'The beam is strong enough.' : 'The largest moment is more than this, so the beam needs a brace within the span.'}`,
  ],

  refs: ['NSCP 2015 Section 506.1: modification factor for nonuniform moment'],

  // Hand-solved: 8 m, 30 kN/m, 150 kN m, 180, 300: 170.86; 1.2438; 223.88.
  reference_instance: { vars: { L: 8, w: 30, M: 150, Q: 180, P: 300 }, answers: ['171', '1.24', '224'] },

  status: 'verified',
  bank_version: null,
};
