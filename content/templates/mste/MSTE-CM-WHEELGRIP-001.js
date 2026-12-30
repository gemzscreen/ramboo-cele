// MSTE-CM-WHEELGRIP-001 — tractor with a loaded wagon on a haul road: steepest grade before the wheels spin.
// Single item. Original scenario and wording (ROADMAP §3).
import { wheelGrip } from '../../../js/models/wheelGrip.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-WHEELGRIP-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Tractor with a loaded wagon on a haul road: steepest grade before the wheels spin',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 8, max: 18, step: 1, unit: 't' },
    W: { min: 10, max: 30, step: 1, unit: 't' },
    d: { min: 55, max: 75, step: 5, unit: '%' },
    u: { min: 0.35, max: 0.6, step: 0.05, unit: '' },
    f: { min: 25, max: 60, step: 5, unit: 'N/kN' },
  },
  constraints: [
    { rule: 'a grade of a real haul road', test: (v) => { let r; try { r = wheelGrip(v); } catch { return false; } return r.G >= 3 && r.G <= 14; } },
  ],

  stem: 'A tractor with a mass of {m} t pulls a loaded wagon of {W} t up a haul road. Only its rear axle is driven, and {d}% of the tractor’s weight rests on it. Take this share as unchanged while the tractor pulls and climbs. The coefficient of traction between tires and road is {u}. The rolling resistance of tractor and wagon is {f} N for each kN of weight. The engine is strong enough. For small slopes, take the weight as normal to the road, and take the grade resistance as the weight times the grade.',

  figure: null,
  model: wheelGrip,
  live: null,

  items: [
    {
      ask: 'What is the steepest grade that the tractor can climb before its wheels spin?',
      pick: 'G', unit: '%', sig: 3,
      distractors: [
        { name: 'noRolling', value: (v, r) => r.G + v.f / 10 },
        { name: 'rollingAdded', value: (v, r) => r.G + v.f / 5 },
        { name: 'allWheels', value: (v, r) => (100 * r.P) / (v.d / 100) / r.w - v.f / 10 },
        { name: 'wagonOnly', value: (v, r) => (100 * r.P) / (9.81 * v.W) - v.f / 10 },
        { name: 'rollingTwice', value: (v, r) => r.G - v.f / 10 },
        { name: 'wagonGrips', value: (v, r) => 100 * (v.d / 100) * v.u - v.f / 10 },
        { name: 'wagonNoRolling', value: (v, r) => (100 * r.P) / (9.81 * v.W) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G) >= 0.03 * r.G,
    },
  ],

  solution: (v, r) => [
    `The driving wheels can push with at most ${v.u}(${v.d / 100})(${v.m})(9.81) = ${g(r.P)} kN. The whole train weighs ${v.m + v.W}(9.81) = ${g(r.w)} kN.`,
    `Rolling resistance takes ${g(r.w)}(${v.f}/1000) = ${g(r.R)} kN. The rest, ${g(r.P - r.R)} kN, is left for the grade: G = ${g(r.P - r.R)}/${g(r.w)} = ${say(r.G)}%. More weight on the driven axle helps. A stronger engine does not.`,
  ],

  refs: ['Construction equipment: traction, rolling and grade resistance'],

  // Hand-solved: 12 and 18 t, 70%, 0.5, 40 N/kN: 100(12)(0.35)/30 = 14; less 4 = 10.
  reference_instance: { vars: { m: 12, W: 18, d: 70, u: 0.5, f: 40 }, answers: ['10.0'] },

  status: 'verified',
  bank_version: null,
};
