// HGE-BEAR-TWOWAYS-001 — footing with moments both ways: eccentricity along its length, effective area, factor of safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoWayFooting } from '../../../js/models/twoWayFooting.js';
import { figTwoMoments } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-TWOWAYS-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.groundwater-eccentricity',
  archetype: 'Footing with moments both ways: eccentricity along its length, effective area, factor of safety',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 1.8, max: 3, step: 0.2, unit: 'm' },
    L: { min: 2.8, max: 4.6, step: 0.2, unit: 'm' },
    Q: { min: 400, max: 1400, step: 50, unit: 'kN' },
    Mb: { min: 30, max: 160, step: 10, unit: 'kN·m' },
    Ml: { min: 60, max: 300, step: 10, unit: 'kN·m' },
    qu: { min: 350, max: 800, step: 25, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the load stays inside the middle third both ways, and both moments matter', test: (v) => { let r; try { r = twoWayFooting(v); } catch { return false; } return v.L >= 1.2 * v.B && r.eb >= 0.04 * v.B && r.eb <= v.B / 7 && r.el >= 0.04 * v.L && r.el <= v.L / 7 && r.eb / v.B + r.el / v.L <= 1 / 6; } },
    { rule: 'the safety is 2 to 5', test: (v) => { let r; try { r = twoWayFooting(v); } catch { return false; } return r.F >= 2 && r.F <= 5; } },
  ],

  stem: 'A footing is {B} m wide and {L} m long. A column brings {Q} kN to its middle, with a moment of {Mb} kN·m that shifts the load across the width and a moment of {Ml} kN·m that shifts it along the length. By the method of the effective area, the ultimate pressure of the soil on this area is {qu} kPa. The weights of the footing and the soil on it are in the load.',

  figure: figTwoMoments,
  model: twoWayFooting,
  live: null,

  items: [
    {
      ask: 'How far from the middle of the footing does the load act along the length?',
      pick: 'el', unit: 'm', sig: 3,
      distractors: [
        { name: 'acrossWidth', value: (v, r) => r.eb },
        { name: 'bothTogether', value: (v, r) => Math.hypot(r.eb, r.el) },
        { name: 'doubled', value: (v, r) => 2 * r.el },
        { name: 'added', value: (v, r) => r.eb + r.el },
        { name: 'halfOnly', value: (v, r) => r.el / 2 },
        { name: 'sixth', value: (v, r) => v.L / 6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.el) >= 0.03 * r.el,
    },
    {
      ask: 'Determine the effective area.',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'wholeArea', value: (v, r) => v.B * v.L },
        { name: 'tookOffOnce', value: (v, r) => (v.B - r.eb) * (v.L - r.el) },
        { name: 'swappedShifts', value: (v, r) => (v.B - 2 * r.el) * (v.L - 2 * r.eb) },
        { name: 'lengthOnly', value: (v, r) => v.B * r.L1 },
        { name: 'widthOnly', value: (v, r) => r.B1 * v.L },
        { name: 'tookOffFour', value: (v, r) => (v.B - 4 * r.eb) * (v.L - 4 * r.el) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Determine the factor of safety against a bearing failure.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'wholeArea', value: (v, r) => (v.qu * v.B * v.L) / v.Q },
        { name: 'tookOffOnce', value: (v, r) => (v.qu * (v.B - r.eb) * (v.L - r.el)) / v.Q },
        { name: 'atTheCorner', value: (v, r) => (v.qu * v.B * v.L) / v.Q / (1 + (6 * r.eb) / v.B + (6 * r.el) / v.L) },
        { name: 'lengthOnly', value: (v, r) => (v.qu * v.B * r.L1) / v.Q },
        { name: 'widthOnly', value: (v, r) => (v.qu * r.B1 * v.L) / v.Q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `e<sub>L</sub> = M/Q = ${v.Ml}/${v.Q} = ${say(r.el)} m.`,
    `Across the width, e<sub>B</sub> = ${v.Mb}/${v.Q} = ${g(r.eb)} m. The effective area has the load at its middle, so each side loses twice the shift: B′ = ${v.B} − 2(${g(r.eb)}) = ${g(r.B1)} m and L′ = ${v.L} − 2(${g(r.el)}) = ${g(r.L1)} m. A′ = ${say(r.A)} m².`,
    `FS = ${v.qu}(${g(r.A)})/${v.Q} = ${say(r.F)}. With the whole area it would seem to be ${g((v.qu * v.B * v.L) / v.Q)}, which is unsafe.`,
  ],

  refs: ['Bearing capacity: effective area for eccentric loads (Meyerhof)'],

  // Hand-solved: 0.2; 1.8(2.6); 3.9.
  reference_instance: { vars: { B: 2, L: 3, Q: 600, Mb: 60, Ml: 120, qu: 500 }, answers: ['0.200', '4.68', '3.90'] },

  status: 'verified',
  bank_version: null,
};
