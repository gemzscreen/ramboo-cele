// HGE-FLOW-HAZEN-001 — water main by Hazen-Williams: head lost new, head lost old, flow left when old.
// Situation. Original scenario and wording (ROADMAP §3).
import { hazenMain } from '../../../js/models/hazenMain.js';
import { figLongMain } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-HAZEN-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-friction',
  archetype: 'Water main by Hazen-Williams: head lost new, head lost old, flow left when old',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 150, max: 450, step: 50, unit: 'mm' },
    Q: { min: 15, max: 200, step: 5, unit: 'L/s' },
    L: { min: 500, max: 3000, step: 250, unit: 'm' },
    C: { min: 120, max: 140, step: 10, unit: '' },
    Co: { min: 80, max: 110, step: 10, unit: '' },
  },
  constraints: [
    { rule: 'the water runs at 0.7 to 2 m/s', test: (v) => { const u = (4000 * v.Q) / (Math.PI * v.D * v.D); return u >= 0.7 && u <= 2; } },
    { rule: 'the head lost is 2 to 40 m', test: (v) => { let r; try { r = hazenMain(v); } catch { return false; } return r.hf >= 2 && r.ho <= 40; } },
  ],

  stem: 'A water main {D} mm in diameter and {L} m long carries {Q} L/s. The Hazen-Williams coefficient is C = {C} for the new pipe and falls to {Co} after many years. The head lost, in meters, is h<sub>f</sub> = 10.67LQ<sup>1.852</sup>/(C<sup>1.852</sup>D<sup>4.87</sup>), with L and D in meters and Q in m³/s.',

  figure: figLongMain,
  model: hazenMain,
  live: null,

  items: [
    {
      ask: 'Determine the head lost in the new pipe.',
      pick: 'hf', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedSquare', value: (v, r) => (10.67 * v.L * (v.Q / 1000) ** 2) / (v.C ** 2 * (v.D / 1000) ** 5) },
        { name: 'usedOldPipe', value: (v, r) => r.ho },
        { name: 'usedFifthPower', value: (v, r) => r.hf / (v.D / 1000) ** 0.13 },
        { name: 'usedRatioOfCoefficients', value: (v, r) => (r.hf * v.Co) / v.C },
      ],
    },
    {
      ask: 'Determine the head lost in the old pipe at the same flow.',
      pick: 'ho', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedPlainRatio', value: (v, r) => (r.hf * v.C) / v.Co },
        { name: 'inverted', value: (v, r) => r.hf * (v.Co / v.C) ** 1.852 },
        { name: 'keptHead', value: (v, r) => r.hf },
        { name: 'usedPowerOfDiameter', value: (v, r) => r.hf * (v.C / v.Co) ** 4.87 },
      ],
    },
    {
      ask: 'If the pumps can only give the head lost in the new pipe, what flow can the old pipe carry?',
      pick: 'Qo', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedPowerOfHead', value: (v, r) => v.Q * (v.Co / v.C) ** 1.852 },
        { name: 'usedRoot', value: (v, r) => v.Q * Math.sqrt(v.Co / v.C) },
        { name: 'usedPowerHalf', value: (v, r) => v.Q * (v.Co / v.C) ** 0.54 },
        { name: 'inverted', value: (v, r) => (v.Q * v.C) / v.Co },
        { name: 'keptFlow', value: (v, r) => v.Q },
      ],
    },
  ],

  solution: (v, r) => [
    `New pipe: h<sub>f</sub> = 10.67(${v.L})(${v.Q / 1000})<sup>1.852</sup>/[${v.C}<sup>1.852</sup>(${v.D / 1000})<sup>4.87</sup>] = ${say(r.hf)} m.`,
    `Only C changes: h<sub>f</sub> = ${g(r.hf)}(${v.C}/${v.Co})<sup>1.852</sup> = ${say(r.ho)} m for the old pipe.`,
    `With the same head lost, Q/C stays the same, because both have the power 1.852.`,
    `Q = ${v.Q}(${v.Co}/${v.C}) = ${say(r.Qo)} L/s.`,
  ],

  refs: ['Hazen-Williams formula, SI form'],

  // Hand-solved: ln h = 9.6807 − 1.852(7.3933) + 4.87(1.2040) = 1.8517, 6.37; × 1.3^1.852 = 10.4; 80/1.3 = 61.5.
  reference_instance: { vars: { D: 300, Q: 80, L: 1500, C: 130, Co: 100 }, answers: ['6.37', '10.4', '61.5'] },

  status: 'verified',
  bank_version: null,
};
