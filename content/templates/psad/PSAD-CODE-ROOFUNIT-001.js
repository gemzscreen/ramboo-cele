// PSAD-CODE-ROOFUNIT-001 — water chiller on an upper floor in an earthquake: force on it, pull in an anchor bolt, force at ground level.
// Situation. Original scenario and wording (ROADMAP §3).
import { roofUnit } from '../../../js/models/roofUnit.js';
import { figRoofUnit } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-ROOFUNIT-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Water chiller on an upper floor in an earthquake: force on it, pull in an anchor bolt, force at ground level',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    W: { min: 20, max: 80, step: 5, unit: 'kN' },
    ap: { min: 1, max: 2.5, step: 1.5, unit: '' },
    Rp: { min: 3, max: 3, step: 1, unit: '' },
    Ip: { min: 1, max: 1.5, step: 0.5, unit: '' },
    Ca: { min: 0.36, max: 0.44, step: 0.04, unit: '' },
    hx: { min: 6, max: 24, step: 3, unit: 'm' },
    hr: { min: 12, max: 24, step: 3, unit: 'm' },
    z: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    B: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the unit stands on an upper floor or on the roof', test: (v) => v.hx <= v.hr && v.hx >= v.hr / 2 },
    { rule: 'the bolts on one side are pulled', test: (v) => { let r; try { r = roofUnit(v); } catch { return false; } return r.T >= 0.08 * v.W; } },
    { rule: 'the upper limit does not govern', test: (v) => { let r; try { r = roofUnit(v); } catch { return false; } return r.Fc <= 3.9 * v.Ca * v.Ip * v.W; } },
    { rule: 'the shape is stable', test: (v) => v.z <= 1.3 * v.B },
  ],

  stem: 'A water chiller has a weight W<sub>p</sub> = {W} kN and stands on a floor at h<sub>x</sub> = {hx} m above the ground. The roof of the building is at h<sub>r</sub> = {hr} m. Four anchor bolts hold it, in two rows {B} m apart, with two bolts in each row. The center of mass is {z} m above the floor and midway between the rows. By NSCP 2015, F<sub>p</sub> = (a<sub>p</sub>C<sub>a</sub>I<sub>p</sub>/R<sub>p</sub>)(1 + 3h<sub>x</sub>/h<sub>r</sub>)W<sub>p</sub>, but not less than 0.7C<sub>a</sub>I<sub>p</sub>W<sub>p</sub> and not more than 4C<sub>a</sub>I<sub>p</sub>W<sub>p</sub>. For the way this unit is mounted, a<sub>p</sub> = {ap}, R<sub>p</sub> = {Rp}, I<sub>p</sub> = {Ip} and C<sub>a</sub> = {Ca}.',

  figure: figRoofUnit,
  model: roofUnit,
  live: null,

  items: [
    {
      ask: 'Determine the design earthquake force F<sub>p</sub> on the chiller.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leastForce', value: (v, r) => 0.7 * v.Ca * v.Ip * v.W },
        { name: 'largestForce', value: (v, r) => 4 * v.Ca * v.Ip * v.W },
        { name: 'leftOutHeight', value: (v, r) => (v.ap * v.Ca * v.Ip * v.W) / v.Rp },
        { name: 'leftOutRp', value: (v, r) => r.F * v.Rp },
        { name: 'withoutThree', value: (v, r) => ((v.ap * v.Ca * v.Ip) / v.Rp) * (1 + v.hx / v.hr) * v.W },
        { name: 'leftOutOne', value: (v, r) => ((v.ap * v.Ca * v.Ip) / v.Rp) * ((3 * v.hx) / v.hr) * v.W },
        { name: 'halfForce', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'The force acts at the center of mass, square to the bolt rows. Take moments about one row and count 0.9 of the weight. What pull does each bolt in the other row get?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noWeight', value: (v, r) => (r.F * v.z) / (2 * v.B) },
        { name: 'bothBolts', value: (v, r) => 2 * r.T },
        { name: 'wholeWeight', value: (v, r) => (r.F * v.z - (v.W * v.B) / 2) / (2 * v.B) },
        { name: 'fourBolts', value: (v, r) => r.T / 2 },
        { name: 'increasedWeight', value: (v, r) => (r.F * v.z - (1.2 * v.W * v.B) / 2) / (2 * v.B) },
        { name: 'fullArm', value: (v, r) => Math.abs(r.F * v.z - 0.9 * v.W * v.B) / (2 * v.B) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'What would F<sub>p</sub> be if the same chiller stood at ground level?',
      pick: 'Fg', unit: 'kN', sig: 3,
      distractors: [
        { name: 'formulaOnly', value: (v, r) => (v.ap * v.Ca * v.Ip * v.W) / v.Rp },
        { name: 'sameAsAbove', value: (v, r) => r.F },
        { name: 'leastForce', value: (v, r) => 0.7 * v.Ca * v.Ip * v.W },
        { name: 'plainCa', value: (v, r) => v.Ca * v.Ip * v.W },
        { name: 'halfLeast', value: (v, r) => 0.35 * v.Ca * v.Ip * v.W },
        { name: 'quarter', value: (v, r) => r.F / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fg) >= 0.03 * r.Fg,
    },
  ],

  solution: (v, r) => [
    `(${v.ap} × ${v.Ca} × ${v.Ip}/${v.Rp})[1 + 3(${v.hx}/${v.hr})](${v.W}) = ${g(r.Fc)} kN. The limits are ${g(0.7 * v.Ca * v.Ip * v.W)} and ${g(4 * v.Ca * v.Ip * v.W)} kN. F<sub>p</sub> = ${say(r.F)} kN.`,
    `Turning moment: ${g(r.F)}(${v.z}) = ${g(r.F * v.z)} kN·m. The weight holds with 0.9(${v.W})(${g(v.B / 2)}) = ${g(0.45 * v.W * v.B)} kN·m. The rest is carried by two bolts at ${v.B} m: ${g(r.F * v.z - 0.45 * v.W * v.B)}/[2(${v.B})] = ${say(r.T)} kN. The bolts also take the shear.`,
    `With h<sub>x</sub> = 0 the formula gives ${g((v.ap * v.Ca * v.Ip * v.W) / v.Rp)} kN${(v.ap / v.Rp) < 0.7 ? `, which is below the least force. So F<sub>p</sub> = 0.7C<sub>a</sub>I<sub>p</sub>W<sub>p</sub> = ${say(r.Fg)} kN.` : `, which is above the least force of ${g(0.7 * v.Ca * v.Ip * v.W)} kN. So F<sub>p</sub> = ${say(r.Fg)} kN.`} A building shakes harder toward its top, and the equipment there with it.`,
  ],

  refs: ['NSCP 2015, Section 208.7 (lateral force on elements of structures, nonstructural components and equipment)'],

  // Hand-solved: 29.3; 10.8; 15.4.
  reference_instance: { vars: { W: 50, ap: 1, Rp: 3, Ip: 1, Ca: 0.44, hx: 12, hr: 12, z: 1.5, B: 1.2 }, answers: ['29.3', '7.08', '15.4'] },

  status: 'verified',
  bank_version: null,
};
