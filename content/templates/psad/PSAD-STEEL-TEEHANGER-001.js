// PSAD-STEEL-TEEHANGER-001 — tee hanger with four bolts: flange that needs no prying, bolt force with prying, largest pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { teeHanger } from '../../../js/models/teeHanger.js';
import { figTeeHanger } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-TEEHANGER-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Tee hanger with four bolts: flange that needs no prying, bolt force with prying, largest pull',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 160, max: 640, step: 10, unit: 'kN' },
    b: { min: 40, max: 70, step: 5, unit: 'mm' },
    a: { min: 30, max: 50, step: 5, unit: 'mm' },
    p: { min: 70, max: 120, step: 5, unit: 'mm' },
    t: { min: 14, max: 28, step: 1, unit: 'mm' },
    db: { min: 20, max: 22, step: 2, unit: 'mm' },
    Fu: { min: 400, max: 450, step: 50, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the edge is not much farther than the stem', test: (v) => v.a <= 1.25 * v.b && v.p <= 2 * v.b },
    { rule: 'the flange is thinner than needed without prying, but strong enough', test: (v) => { let r; try { r = teeHanger(v); } catch { return false; } return v.t <= 0.93 * r.tn && r.Q >= 0.07 * r.T && r.T * r.b1 <= 0.95 * r.M1 * (1 + r.net) && r.Pm / 4 + (r.net * r.M1) / r.a1 <= (0.75 * 780 * Math.PI * v.db ** 2) / 4000; } },
  ],

  stem: 'A tee cut from a steel section hangs from the bottom flange of a stiff beam. Four {db} mm bolts, two on each side of the stem, hold the flange of the tee, and the factored pull is {P} kN. The bolt lines are {b} mm from the face of the stem and {a} mm from the edges of the flange. The flange is {t} mm thick, and a length p = {p} mm of it works with each bolt. F<sub>u</sub> = {Fu} MPa. Use φM = 0.90F<sub>u</sub>pt²/4 for the flange, b′ = b − d<sub>b</sub>/2 and a′ = a + d<sub>b</sub>/2.',

  figure: figTeeHanger,
  model: teeHanger,
  live: null,

  items: [
    {
      ask: 'How thick must the flange be so that no prying force develops?',
      pick: 'tn', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedB', value: (v, r) => r.tn * Math.sqrt(v.b / r.b1) },
        { name: 'elastic', value: (v, r) => r.tn * Math.sqrt(1.5) },
        { name: 'noPhi', value: (v, r) => r.tn * Math.sqrt(0.9) },
        { name: 'twoBolts', value: (v, r) => r.tn * Math.sqrt(2) },
        { name: 'doubleBending', value: (v, r) => r.tn / Math.sqrt(2) },
        { name: 'usedEdge', value: (v, r) => r.tn * Math.sqrt(r.a1 / r.b1) },
        { name: 'holeOut', value: (v, r) => r.tn / Math.sqrt(r.net) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tn) >= 0.03 * r.tn,
    },
    {
      ask: 'The flange is thinner than this, and its full design moment φM acts at the face of the stem. Determine the tension in each bolt, with the prying force.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPrying', value: (v, r) => r.T },
        { name: 'noFlangeMoment', value: (v, r) => r.T + (r.T * r.b1) / r.a1 },
        { name: 'usedBandA', value: (v, r) => r.T + (r.T * v.b - r.M1) / v.a },
        { name: 'noPhi', value: (v, r) => r.T + (r.T * r.b1 - r.M1 / 0.9) / r.a1 },
        { name: 'subtracted', value: (v, r) => r.T - r.Q },
        { name: 'wrongArm', value: (v, r) => r.T + (r.T * r.b1 - r.M1) / (r.a1 + r.b1) },
        { name: 'elasticMoment', value: (v, r) => r.T + (r.T * r.b1 - r.M1 / 1.5) / r.a1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.02 * r.B,
    },
    {
      ask: 'What is the largest factored pull that the flange can carry with prying? Then its design moment acts at the face of the stem and, on the net length p − (d<sub>b</sub> + 2 mm), also at the bolt line. The bolts are strong enough.',
      pick: 'Pm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'stemOnly', value: (v, r) => (4 * r.M1) / r.b1 },
        { name: 'grossLength', value: (v, r) => (8 * r.M1) / r.b1 },
        { name: 'usedB', value: (v, r) => (4 * r.M1 * (1 + r.net)) / v.b },
        { name: 'noPhi', value: (v, r) => r.Pm / 0.9 },
        { name: 'netAtBoth', value: (v, r) => (8 * r.M1 * r.net) / r.b1 },
        { name: 'elastic', value: (v, r) => r.Pm / 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pm) >= 0.03 * r.Pm,
    },
  ],

  solution: (v, r) => [
    `T = ${v.P}/4 = ${r.T} kN per bolt. b′ = ${v.b} − ${v.db}/2 = ${r.b1} mm. Without prying, the moment at the stem is Tb′, so t = √[4Tb′/(0.90pF<sub>u</sub>)] = √[4(${1000 * r.T})(${r.b1})/(0.90(${v.p})(${v.Fu}))] = ${say(r.tn)} mm.`,
    `φM = 0.90(${v.Fu})(${v.p})(${v.t})²/4 = ${g(r.M1)} kN·mm, which is less than Tb′ = ${g(r.T * r.b1)} kN·mm. The edge of the flange presses against the beam and gives the rest: Qa′ = ${g(r.T * r.b1)} − ${g(r.M1)}. With a′ = ${r.a1} mm, Q = ${g(r.Q)} kN. The bolt carries T + Q = ${r.T} + ${g(r.Q)} = ${say(r.B)} kN.`,
    `The moment at the bolt line can reach δφM with δ = 1 − ${v.db + 2}/${v.p} = ${g(r.net)}. Then Tb′ = (1 + δ)φM and P = 4(${g(1 + r.net)})(${g(r.M1)})/${r.b1} = ${say(r.Pm)} kN.`,
  ],

  refs: ['Steel design: prying action in bolted tee hangers'],

  // Hand-solved: T = 90, b' = 45, a' = 50; 4050 kN mm; tn = sqrt(16.2 x 10^6/32 400) = 22.361; 20 mm: 3240; Q = 16.2: 106.2; 1 - 22/90 = 0.75556: 4(3240)(1.75556)/45.
  reference_instance: { vars: { P: 360, b: 55, a: 40, p: 90, t: 20, db: 20, Fu: 400 }, answers: ['22.4', '106', '506'] },

  status: 'verified',
  bank_version: null,
};
