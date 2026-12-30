// PSAD-FTG-MASONRY-001 — footing under a wall of hollow blocks: factored pressure, moment, steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { masonryWallFooting } from '../../../js/models/masonryWallFooting.js';
import { figMasonryFooting } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-MASONRY-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.wall-footings',
  archetype: 'Footing under a wall of hollow blocks: factored pressure, moment, steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 100, max: 200, step: 10, unit: 'kN/m' },
    Lv: { min: 40, max: 100, step: 5, unit: 'kN/m' },
    t: { min: 0.15, max: 0.25, step: 0.05, unit: 'm' },
    B: { min: 1.2, max: 2, step: 0.1, unit: 'm' },
    d: { min: 0.2, max: 0.3, step: 0.01, unit: 'm' },
  },
  constraints: [
    { rule: 'the wall carries at most 1.2 MPa on its gross area', test: (v) => (v.D + v.Lv) / v.t <= 1200 },
    { rule: 'the soil carries 120 to 260 kPa at service load', test: (v) => (v.D + v.Lv) / v.B >= 120 && (v.D + v.Lv) / v.B <= 260 },
    { rule: 'flexure asks for more steel than the least amount, 0.0018 of a depth 80 mm larger than d', test: (v) => { let r; try { r = masonryWallFooting(v); } catch { return false; } return r.As >= 1.8 * (1000 * v.d + 80); } },
    { rule: 'one-way shear is safe without stirrups', test: (v) => { let r; try { r = masonryWallFooting(v); } catch { return false; } return r.qu * (r.x - v.d) <= 0.75 * 0.17 * Math.sqrt(21) * 1000 * v.d; } },
  ],

  stem: 'A reinforced and grouted wall of concrete blocks {t} m thick stands on the middle of a strip footing {B} m wide. It brings a dead load of {D} kN/m and a live load of {Lv} kN/m. The effective depth of the footing is {d} m. The materials are f′<sub>c</sub> = 21 MPa and f<sub>y</sub> = 420 MPa. For strength use 1.2D + 1.6L and φ = 0.90. Work on a strip 1 m long. The weight of the footing and of the soil above it does not bend the footing.',

  figure: figMasonryFooting,
  model: masonryWallFooting,
  live: null,

  items: [
    {
      ask: 'Determine the factored soil pressure for the design of the footing.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutFactors', value: (v, r) => (v.D + v.Lv) / v.B },
        { name: 'switchedFactors', value: (v, r) => (1.6 * v.D + 1.2 * v.Lv) / v.B },
        { name: 'usedOldFactors', value: (v, r) => (1.4 * v.D + 1.7 * v.Lv) / v.B },
        { name: 'usedOverhangs', value: (v, r) => r.wu / (v.B - v.t) },
        { name: 'factoredDeadOnly', value: (v, r) => (1.2 * v.D + v.Lv) / v.B },
      ],
    },
    {
      ask: 'Determine the factored moment at the critical section for flexure, as NSCP 2015 places it for a masonry wall.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedFaceOfWall', value: (v, r) => r.Mf },
        { name: 'usedMiddleOfWall', value: (v, r) => (r.qu * v.B ** 2) / 8 },
        { name: 'leftOutTwo', value: (v, r) => r.qu * r.x ** 2 },
        { name: 'tookSectionAtD', value: (v, r) => (r.qu * (r.xf - v.d) ** 2) / 2 },
        { name: 'usedServicePressure', value: (v, r) => (((v.D + v.Lv) / v.B) * r.x ** 2) / 2 },
      ],
    },
    {
      ask: 'Determine the area of steel that flexure requires on each meter of the wall.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedMomentAtFace', value: (v, r) => r.steel(r.Mf) },
        { name: 'leftOutPhi', value: (v, r) => r.steel(0.9 * r.Mu) },
        { name: 'usedFullDepthArm', value: (v, r) => (1e6 * r.Mu) / (0.9 * 420 * 1000 * v.d) },
        { name: 'usedServiceMoment', value: (v, r) => r.steel((((v.D + v.Lv) / v.B) * r.x ** 2) / 2) },
        { name: 'usedMiddleOfWall', value: (v, r) => r.steel((r.qu * v.B ** 2) / 8) },
        { name: 'usedShorterArm', value: (v, r) => (1e6 * r.Mu) / (0.9 * 420 * 800 * v.d) },
      ],
    },
  ],

  solution: (v, r) => [
    `Factored load: 1.2(${v.D}) + 1.6(${v.Lv}) = ${g(r.wu)} kN/m. Pressure: ${g(r.wu)}/${v.B} = ${say(r.qu)} kPa.`,
    `Under a masonry wall the critical section is halfway between the middle and the face of the wall. The cantilever is ${v.B}/2 − ${v.t}/4 = ${g(r.x)} m.`,
    `M<sub>u</sub> = ${g(r.qu)}(${g(r.x)})²/2 = ${say(r.Mu)} kN·m on each meter.`,
    `M<sub>u</sub> = 0.90A<sub>s</sub>(420)(d − a/2) with a = 420A<sub>s</sub>/[0.85(21)(1000)]. This gives a = ${g(r.a)} mm.`,
    `A<sub>s</sub> = ${say(r.As)} mm² on each meter.`,
  ],

  refs: ['NSCP 2015 Section 413.2.7.1: critical section for moment under a masonry wall', 'NSCP 2015 Section 422.2: stress block'],

  // Hand-solved: 296/1.6 = 185; 185(0.75)²/2 = 52.0; a = 15.25: 648.
  reference_instance: { vars: { D: 140, Lv: 80, t: 0.2, B: 1.6, d: 0.22 }, answers: ['185', '52.0', '648'] },

  status: 'verified',
  bank_version: null,
};
