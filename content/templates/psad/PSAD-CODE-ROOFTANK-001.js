// PSAD-CODE-ROOFTANK-001 — tank bolted to a building: earthquake force on a floor and on the roof, pull on a bolt.
// Situation. Original scenario and wording (ROADMAP §3).
import { partForce } from '../../../js/models/partForce.js';
import { figRoofTank } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-ROOFTANK-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Tank bolted to a building: earthquake force on a floor and on the roof, pull on a bolt',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    W: { min: 20, max: 60, step: 2, unit: 'kN' },
    Ca: { min: 0.4, max: 0.44, step: 0.04, unit: '' },
    I: { min: 1, max: 1.5, step: 0.5, unit: '' },
    hx: { min: 6, max: 18, step: 3, unit: 'm' },
    hr: { min: 12, max: 24, step: 3, unit: 'm' },
    c: { min: 0.8, max: 1.4, step: 0.1, unit: 'm' },
    s: { min: 1, max: 1.8, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the floor lies between 0.45 and 0.7 of the height', test: (v) => v.hx >= 0.45 * v.hr && v.hx <= 0.7 * v.hr },
    { rule: 'the bolts are pulled and the force is not extreme', test: (v) => { let r; try { r = partForce(v); } catch { return false; } return r.T >= 1.5 && r.T <= 40; } },
  ],

  stem: 'Two equal tanks, each {W} kN when full, are bolted to a building whose roof is {hr} m above the ground. One stands on a floor {hx} m above the ground and the other on the roof. NSCP 2015 gives the force on such equipment as F<sub>p</sub> = (a<sub>p</sub>C<sub>a</sub>I<sub>p</sub>/R<sub>p</sub>)(1 + 3h<sub>x</sub>/h<sub>r</sub>)W<sub>p</sub>, but not less than 0.7C<sub>a</sub>I<sub>p</sub>W<sub>p</sub> and not more than 4C<sub>a</sub>I<sub>p</sub>W<sub>p</sub>. Use a<sub>p</sub> = 1.0, R<sub>p</sub> = 3.0, C<sub>a</sub> = {Ca} and I<sub>p</sub> = {I}. Take the water as moving with the tank.',

  figure: figRoofTank,
  model: partForce,
  live: null,

  items: [
    {
      ask: 'Determine the earthquake force on the tank on the floor.',
      pick: 'F1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leastForce', value: (v, r) => r.lo },
        { name: 'leftOutHeight', value: (v, r) => (v.Ca * v.I * v.W) / 3 },
        { name: 'onRoof', value: (v, r) => r.F2 },
        { name: 'leftOutThree', value: (v, r) => ((v.Ca * v.I * v.W) / 3) * (1 + v.hx / v.hr) },
        { name: 'leftOutOne', value: (v, r) => (v.Ca * v.I * v.W * v.hx) / v.hr },
        { name: 'leftOutR', value: (v, r) => r.F1 * 3 },
        { name: 'largestForce', value: (v, r) => r.hi },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F1) >= 0.03 * r.F1,
    },
    {
      ask: 'Determine the earthquake force on the tank on the roof.',
      pick: 'F2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leastForce', value: (v, r) => r.lo },
        { name: 'leftOutOne', value: (v, r) => v.Ca * v.I * v.W },
        { name: 'largestForce', value: (v, r) => r.hi },
        { name: 'sameAsFloor', value: (v, r) => r.F1 },
        { name: 'inProportion', value: (v, r) => (r.F1 * v.hr) / v.hx },
        { name: 'halfOfIt', value: (v, r) => r.F2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F2) >= 0.03 * r.F2,
    },
    {
      ask: 'The tank on the roof has its center {c} m above the roof. Two bolts hold each of two opposite sides, and these rows are {s} m apart. Determine the pull on a bolt when the force acts square to the rows and 0.9 of the weight holds the tank down. Take the tank as turning about the row on the other side.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => r.Mo / (2 * v.s) },
        { name: 'wholeRow', value: (v, r) => 2 * r.T },
        { name: 'usedWholeWeight', value: (v, r) => (r.Mo - (v.W * v.s) / 2) / (2 * v.s) },
        { name: 'allBolts', value: (v, r) => r.T / 2 },
        { name: 'weightAtFullArm', value: (v, r) => (r.Mo - 0.9 * v.W * v.s) / (2 * v.s) },
        { name: 'usedFloorForce', value: (v, r) => (r.F1 * v.c - r.Mr) / (2 * v.s) },
        { name: 'addedWeight', value: (v, r) => (r.Mo + r.Mr) / (2 * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `F<sub>p</sub> = [1.0(${v.Ca})(${v.I})/3.0][1 + 3(${v.hx})/${v.hr}](${v.W}) = ${say(r.F1)} kN. The limits are ${g(r.lo)} and ${g(r.hi)} kN, so it stands.`,
    `On the roof h<sub>x</sub> = h<sub>r</sub> and the bracket is 4: F<sub>p</sub> = [1.0(${v.Ca})(${v.I})/3.0](4)(${v.W}) = ${say(r.F2)} kN. Upper floors shake more than the ground.`,
    `Overturning: ${g(r.F2)}(${v.c}) = ${g(r.Mo)} kN·m. The weight resists with 0.9(${v.W})(${v.s}/2) = ${g(r.Mr)} kN·m. Pull of a row: (${g(r.Mo)} − ${g(r.Mr)})/${v.s} = ${g(2 * r.T)} kN, or ${say(r.T)} kN on each of its two bolts.`,
  ],

  refs: ['NSCP 2015 Section 208.7: lateral force on elements of structures and equipment'],

  // Hand-solved: 0.22(2.5)(32) = 17.6; 28.16; (28.16 − 17.28)/2.4 = 4.53.
  reference_instance: { vars: { W: 32, Ca: 0.44, I: 1.5, hx: 6, hr: 12, c: 1, s: 1.2 }, answers: ['17.6', '28.2', '4.53'] },

  status: 'verified',
  bank_version: null,
};
