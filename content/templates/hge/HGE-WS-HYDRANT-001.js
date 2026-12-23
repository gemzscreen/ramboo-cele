// HGE-WS-HYDRANT-001 — main from a tank to a hydrant with Hazen-Williams: loss, pressure, largest flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { hydrantMain } from '../../../js/models/hydrantMain.js';
import { figHydrantMain } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-HYDRANT-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.distribution',
  archetype: 'Main from a tank to a hydrant with Hazen-Williams: loss, pressure, largest flow',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 25, max: 50, step: 1, unit: 'm' },
    L: { min: 400, max: 2000, step: 100, unit: 'm' },
    D: { min: 150, max: 300, step: 50, unit: 'mm' },
    C: { min: 100, max: 140, step: 10, unit: '' },
    Q: { min: 15, max: 60, step: 5, unit: 'L/s' },
  },
  constraints: [
    { rule: 'the loss is 15 to 60% of the height', test: (v) => { let r; try { r = hydrantMain(v); } catch { return false; } return r.hf >= 0.15 * v.h && r.hf <= 0.6 * v.h; } },
    { rule: 'the hydrant has at least 150 kPa at the given flow', test: (v) => { let r; try { r = hydrantMain(v); } catch { return false; } return r.p >= 150; } },
    { rule: 'the largest flow differs from the given one', test: (v) => { let r; try { r = hydrantMain(v); } catch { return false; } return Math.abs(r.Qm - v.Q) >= 0.05 * v.Q; } },
  ],

  stem: 'The water in an elevated tank stands {h} m above a fire hydrant. A main {L} m long and {D} mm in diameter joins the two, and its roughness coefficient is C = {C}. While the hydrant is open, the main carries {Q} L/s. Use the Hazen-Williams formula h<sub>f</sub> = 10.67LQ<sup>1.852</sup>/(C<sup>1.852</sup>D<sup>4.87</sup>), with Q in m³/s and D and L in meters. Neglect the losses in fittings and the velocity head.',

  figure: figHydrantMain,
  model: hydrantMain,
  live: null,

  items: [
    {
      ask: 'Determine the head lost in the main.',
      pick: 'hf', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedExponentFive', value: (v, r) => r.hf * (v.D / 1000) ** -0.13 },
        { name: 'gaveHeadLeft', value: (v, r) => v.h - r.hf },
        { name: 'usedWholeHeight', value: (v, r) => v.h },
        { name: 'usedShortConstant', value: (v, r) => (r.hf * 10) / 10.67 },
        { name: 'usedDarcyWithTwoPercent', value: (v, r) => (0.02 * v.L * 8 * (v.Q / 1000) ** 2) / (Math.PI ** 2 * 9.81 * (v.D / 1000) ** 5) },
      ],
    },
    {
      ask: 'Determine the pressure in the main at the hydrant while it is open.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutLoss', value: (v, r) => r.still },
        { name: 'gaveLostPressure', value: (v, r) => 9.81 * r.hf },
        { name: 'addedLoss', value: (v, r) => 9.81 * (v.h + r.hf) },
        { name: 'tookHalfOfLoss', value: (v, r) => 9.81 * (v.h - r.hf / 2) },
        { name: 'gaveSurplus', value: (v, r) => r.p - 140 },
      ],
    },
    {
      ask: 'The pressure at the hydrant must not fall below 140 kPa. Determine the largest flow that the main can bring to it.',
      pick: 'Qm', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedStraightRatio', value: (v, r) => (v.Q * (v.h - 140 / 9.81)) / r.hf },
        { name: 'leftOutPressure', value: (v, r) => v.Q * (v.h / r.hf) ** (1 / 1.852) },
        { name: 'usedPressureHead', value: (v, r) => v.Q * (140 / 9.81 / r.hf) ** (1 / 1.852) },
        { name: 'leftExponentUp', value: (v, r) => v.Q * ((v.h - 140 / 9.81) / r.hf) ** 1.852 },
        { name: 'usedPressureRatio', value: (v, r) => (v.Q * r.p) / 140 },
      ],
    },
  ],

  solution: (v, r) => [
    `h<sub>f</sub> = 10.67(${v.L})(${v.Q / 1000})<sup>1.852</sup>/[${v.C}<sup>1.852</sup>(${v.D / 1000})<sup>4.87</sup>] = ${say(r.hf)} m.`,
    `Pressure at the hydrant: 9.81(${v.h} − ${g(r.hf)}) = ${say(r.p)} kPa.`,
    `For 140 kPa the hydrant needs a head of 140/9.81 = 14.271 m, so ${g(v.h - 140 / 9.81)} m may be lost.`,
    `The loss goes with Q<sup>1.852</sup>: Q = ${v.Q}(${g(v.h - 140 / 9.81)}/${g(r.hf)})<sup>1/1.852</sup> = ${say(r.Qm)} L/s.`,
  ],

  refs: ['Hazen-Williams formula', 'Residual pressure at a fire hydrant, 140 kPa (20 psi)'],

  // Hand-solved: 6.92; 9.81(28.08) = 275; 30(20.73/6.923)^0.54 = 54.2.
  reference_instance: { vars: { h: 35, L: 1200, D: 200, C: 120, Q: 30 }, answers: ['6.92', '275', '54.2'] },

  status: 'verified',
  bank_version: null,
};
