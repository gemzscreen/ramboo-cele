// HGE-BEAR-ECC-001 — footing with a moment: effective width, bearing capacity, factor of safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { eccentricBearing } from '../../../js/models/eccentricBearing.js';
import { figEccentricBase } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-ECC-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.groundwater-eccentricity',
  archetype: 'Footing with a moment: effective width, bearing capacity, factor of safety',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 2, max: 3, step: 0.1, unit: 'm' },
    L: { min: 3, max: 4, step: 0.25, unit: 'm' },
    P: { min: 500, max: 1500, step: 50, unit: 'kN' },
    M: { min: 80, max: 300, step: 10, unit: 'kN·m' },
    D: { min: 1, max: 1.6, step: 0.2, unit: 'm' },
    y: { min: 17, max: 19, step: 1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the load stays in the middle third, and at least 5% of the width from the center', test: (v) => v.M / v.P <= v.B / 6 && v.M / v.P >= 0.05 * v.B },
    { rule: 'the factor of safety is 2 to 5', test: (v) => { let r; try { r = eccentricBearing(v); } catch { return false; } return r.FS >= 2 && r.FS <= 5; } },
  ],

  stem: 'A rectangular footing is {B} m wide and {L} m long, with its base {D} m below the ground in dry sand that weighs {y} kN/m³. At the level of the base it carries a vertical load of {P} kN through its center and a moment of {M} kN·m that tips it in the direction of its width. For the sand, N<sub>q</sub> = 18.4 and N<sub>γ</sub> = 15.7. Use the effective-width method, without factors for shape, depth or inclination.',

  figure: figEccentricBase,
  model: eccentricBearing,
  live: null,

  items: [
    {
      ask: 'Determine the effective width of the footing.',
      pick: 'Be', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedOneEccentricity', value: (v, r) => v.B - r.e },
        { name: 'leftOutMoment', value: (v, r) => v.B },
        { name: 'usedPressureLength', value: (v, r) => 3 * (v.B / 2 - r.e) },
        { name: 'subtractedFourTimes', value: (v, r) => v.B - 4 * r.e },
      ],
    },
    {
      ask: 'Determine the ultimate bearing capacity of the soil under this load.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDepthTerm', value: (v, r) => 7.85 * v.y * r.Be },
        { name: 'leftOutWidthTerm', value: (v, r) => 18.4 * v.y * v.D },
        { name: 'leftOutHalf', value: (v, r) => 18.4 * v.y * v.D + 15.7 * v.y * r.Be },
        { name: 'usedWholeWidth', value: (v, r) => 18.4 * v.y * v.D + 7.85 * v.y * v.B },
      ],
    },
    {
      ask: 'Determine the factor of safety against a bearing failure.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'usedWholeArea', value: (v, r) => (r.qu * v.B * v.L) / v.P },
        { name: 'leftOutMoment', value: (v, r) => ((18.4 * v.y * v.D + 7.85 * v.y * v.B) * v.B * v.L) / v.P },
        { name: 'reducedBothSides', value: (v, r) => (r.qu * r.Be * (v.L - 2 * r.e)) / v.P },
        { name: 'leftOutDepthTerm', value: (v, r) => (7.85 * v.y * r.Be * r.Be * v.L) / v.P },
      ],
    },
  ],

  solution: (v, r) => [
    `e = M/P = ${v.M}/${v.P} = ${g(r.e)} m. The load acts at the middle of the effective width: B′ = B − 2e = ${v.B} − 2(${g(r.e)}) = ${say(r.Be)} m.`,
    `Pressure of the soil beside the base: q = ${v.y}(${v.D}) = ${g(v.y * v.D)} kPa.`,
    `q<sub>u</sub> = qN<sub>q</sub> + ½γB′N<sub>γ</sub> = ${g(v.y * v.D)}(18.4) + 0.5(${v.y})(${g(r.Be)})(15.7) = ${say(r.qu)} kPa.`,
    `Ultimate load: q<sub>u</sub>B′L = ${g(r.qu)}(${g(r.Be)})(${v.L}) = ${g(r.qu * r.Be * v.L)} kN.`,
    `FS = ${g(r.qu * r.Be * v.L)}/${v.P} = ${say(r.FS)}.`,
  ],

  refs: ['Meyerhof effective-area method for eccentric loads', 'General bearing capacity equation, cohesionless soil'],

  // Hand-solved: e 0.2, 2.4 − 0.4 = 2.0; 21.6(18.4) + 9(2)(15.7) = 680.0; 680.04(6)/900 = 4.53.
  reference_instance: { vars: { B: 2.4, L: 3, P: 900, M: 180, D: 1.2, y: 18 }, answers: ['2.00', '680', '4.53'] },

  status: 'verified',
  bank_version: null,
};
