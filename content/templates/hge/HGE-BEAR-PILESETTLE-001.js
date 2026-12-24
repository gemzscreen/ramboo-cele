// HGE-BEAR-PILESETTLE-001 — settlement of one pile at its working load: shortening, point, total.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileSettle } from '../../../js/models/pileSettle.js';
import { figPileSettle } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-PILESETTLE-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Settlement of one pile at its working load: shortening, point, total',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 0.3, max: 0.6, step: 0.05, unit: 'm' },
    L: { min: 10, max: 22, step: 1, unit: 'm' },
    Qp: { min: 60, max: 400, step: 10, unit: 'kN' },
    Qs: { min: 150, max: 800, step: 10, unit: 'kN' },
    E: { min: 25, max: 26, step: 1, unit: 'GPa' },
    qp: { min: 2500, max: 7000, step: 250, unit: 'kPa' },
    C: { min: 0.02, max: 0.04, step: 0.005, unit: '' },
  },
  constraints: [
    { rule: 'one concrete', test: (v) => v.E === 25 },
    { rule: 'a slender pile', test: (v) => v.L >= 22 * v.D && v.L <= 50 * v.D },
    { rule: 'the point carries less than the shaft, and not too much', test: (v) => v.Qp >= 0.25 * v.Qs && v.Qp <= 0.7 * v.Qs && v.Qp <= 0.45 * v.qp * 0.7854 * v.D * v.D && v.Qp >= 0.2 * v.qp * 0.7854 * v.D * v.D },
    { rule: 'the parts have common sizes', test: (v) => { let r; try { r = pileSettle(v); } catch { return false; } return r.s1 >= 0.8 && r.s2 >= 1 && r.s <= 14 && Math.abs(r.s1 - r.s2) >= 0.08 * r.s2; } },
  ],

  stem: 'A round concrete pile {D} m in diameter and {L} m long, driven into sand, carries its working load. A load test shows that {Qp} kN of the load reaches the point, and {Qs} kN goes into the soil by friction, spread evenly over the length. E = {E} GPa. The ultimate resistance of the point is q<sub>p</sub> = {qp} kPa, and C<sub>p</sub> = {C}. The head of the pile settles by the shortening of the pile and by two movements of the soil: s<sub>2</sub> = Q<sub>p</sub>C<sub>p</sub>/(Dq<sub>p</sub>) from the point, and s<sub>3</sub> = Q<sub>s</sub>C<sub>s</sub>/(Lq<sub>p</sub>) from the friction, with C<sub>s</sub> = (0.93 + 0.16√(L/D))C<sub>p</sub>.',

  figure: figPileSettle,
  model: pileSettle,
  live: null,

  items: [
    {
      ask: 'By how much does the pile itself shorten?',
      pick: 's1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'wholeLoad', value: (v, r) => ((v.Qp + v.Qs) * v.L) / (r.A * v.E * 1000) },
        { name: 'pointOnly', value: (v, r) => (v.Qp * v.L) / (r.A * v.E * 1000) },
        { name: 'frictionOnly', value: (v, r) => (v.Qs * v.L) / (r.A * v.E * 1000) },
        { name: 'halfOfAll', value: (v, r) => ((v.Qp + v.Qs) * v.L) / (2 * r.A * v.E * 1000) },
        { name: 'squarePile', value: (v, r) => (r.s1 * r.A) / v.D ** 2 },
        { name: 'twoThirds', value: (v, r) => ((v.Qp + (2 * v.Qs) / 3) * v.L) / (r.A * v.E * 1000) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.03 * r.s1,
    },
    {
      ask: 'Determine the settlement that comes from the load at the point, s<sub>2</sub>.',
      pick: 's2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'wholeLoad', value: (v, r) => (r.s2 * (v.Qp + v.Qs)) / v.Qp },
        { name: 'frictionLoad', value: (v, r) => (r.s2 * v.Qs) / v.Qp },
        { name: 'radius', value: (v, r) => 2 * r.s2 },
        { name: 'overArea', value: (v, r) => (r.s2 * v.D) / r.A },
        { name: 'friction', value: (v, r) => r.s3 },
        { name: 'halfOfIt', value: (v, r) => r.s2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s2) >= 0.03 * r.s2,
    },
    {
      ask: 'Determine the total settlement of the head of the pile.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noFriction', value: (v, r) => r.s1 + r.s2 },
        { name: 'soilOnly', value: (v, r) => r.s2 + r.s3 },
        { name: 'noPoint', value: (v, r) => r.s1 + r.s3 },
        { name: 'sameCoefficient', value: (v, r) => r.s1 + r.s2 + (1000 * v.Qs * v.C) / (v.L * v.qp) },
        { name: 'wholeLoadShortening', value: (v, r) => r.s + (500 * v.Qs * v.L) / (r.A * v.E * 1e6) },
        { name: 'twiceFriction', value: (v, r) => r.s + 2 * r.s3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The force in the pile falls evenly from ${v.Qp + v.Qs} kN at the head to ${v.Qp} kN at the point. Its mean is ${v.Qp} + ${v.Qs}/2 = ${v.Qp + v.Qs / 2} kN. A = ${g(r.A)} m². s<sub>1</sub> = ${v.Qp + v.Qs / 2}(${v.L})/[${g(r.A)}(${v.E} × 10⁶)] = ${g(r.s1 / 1000)} m = ${say(r.s1)} mm.`,
    `s<sub>2</sub> = ${v.Qp}(${v.C})/[${v.D}(${v.qp})] = ${g(r.s2 / 1000)} m = ${say(r.s2)} mm. The point must move to develop its resistance.`,
    `C<sub>s</sub> = [0.93 + 0.16√(${v.L}/${v.D})](${v.C}) = ${g(r.Cs)}. s<sub>3</sub> = ${v.Qs}(${g(r.Cs)})/[${v.L}(${v.qp})] = ${g(r.s3)} × 10⁻³ m = ${g(r.s3)} mm. Total: ${g(r.s1)} + ${g(r.s2)} + ${g(r.s3)} = ${say(r.s)} mm.`,
  ],

  refs: ['Foundation engineering: settlement of single piles'],

  // Hand-solved: 0.4 by 15 m: 400(15)/(0.125664 x 25 x 10^6) = 1.9099; 200(0.03)/(0.4 x 4000) = 3.75; 0.93 + 0.16 sqrt 37.5 = 1.90980 x 0.03; 0.38196; 6.0418.
  reference_instance: { vars: { D: 0.4, L: 15, Qp: 200, Qs: 400, E: 25, qp: 4000, C: 0.03 }, answers: ['1.91', '3.75', '6.04'] },

  status: 'verified',
  bank_version: null,
};
