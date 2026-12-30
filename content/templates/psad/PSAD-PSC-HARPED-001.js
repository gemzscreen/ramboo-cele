// PSAD-PSC-HARPED-001 — tendon bent at midspan under a point load: push at the bend, shear, eccentricity for no net moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { harpedTendon } from '../../../js/models/harpedTendon.js';
import { figHarpedTendon } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-HARPED-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Tendon bent at midspan under a point load: push at the bend, shear, eccentricity for no net moment',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 8, max: 14, step: 1, unit: 'm' },
    P: { min: 600, max: 1800, step: 50, unit: 'kN' },
    e: { min: 150, max: 320, step: 10, unit: 'mm' },
    w: { min: 4, max: 9, step: 0.5, unit: 'kN/m' },
    Q: { min: 60, max: 200, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the tendon balances 50 to 90% of the moment', test: (v) => { let r; try { r = harpedTendon(v); } catch { return false; } return (v.P * v.e) / 1000 / r.M >= 0.5 && (v.P * v.e) / 1000 / r.M <= 0.9; } },
    { rule: 'the eccentricity asked for fits in the beam', test: (v) => { let r; try { r = harpedTendon(v); } catch { return false; } return r.e0 <= 400; } },
    { rule: 'the net shear is at least 8 kN', test: (v) => { let r; try { r = harpedTendon(v); } catch { return false; } return r.V >= 8; } },
    { rule: 'the push and the load differ', test: (v) => { let r; try { r = harpedTendon(v); } catch { return false; } return Math.abs(r.lift - v.Q) >= 0.04 * v.Q; } },
  ],

  stem: 'A simply supported prestressed beam spans {L} m. It weighs {w} kN/m and carries a load of {Q} kN from a cross beam at midspan. The tendon is at the centroid of the section at both ends and runs straight down to a point {e} mm below the centroid at midspan, where it is bent. The effective prestress is {P} kN. Take its horizontal component as {P} kN all along the beam, and neglect friction.',

  figure: figHarpedTendon,
  model: harpedTendon,
  live: null,

  items: [
    {
      ask: 'Determine the upward push of the tendon on the beam at the bend.',
      pick: 'lift', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOneSide', value: (v, r) => r.lift / 2 },
        { name: 'usedParabola', value: (v, r) => (8 * v.P * v.e) / 1000 / v.L ** 2 },
        { name: 'doubledIt', value: (v, r) => 2 * r.lift },
        { name: 'gaveBalancedMoment', value: (v, r) => (v.P * v.e) / 1000 },
        { name: 'dividedByWholeSpan', value: (v, r) => (v.P * v.e) / 1000 / v.L },
      ],
    },
    {
      ask: 'Determine the net vertical shear in the concrete just beside a support, from the loads and the tendon together.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutTendon', value: (v, r) => r.Vload },
        { name: 'subtractedWholePush', value: (v, r) => Math.abs(r.Vload - r.lift) },
        { name: 'leftOutBeamWeight', value: (v, r) => Math.abs(v.Q - r.lift) / 2 },
        { name: 'addedTendon', value: (v, r) => r.Vload + r.lift / 2 },
        { name: 'usedWholeWeight', value: (v, r) => v.w * v.L + v.Q / 2 - r.lift / 2 },
      ],
    },
    {
      ask: 'With the same prestress, what eccentricity at midspan leaves the section there without a net bending moment?',
      pick: 'e0', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutBeamWeight', value: (v, r) => (250 * v.Q * v.L) / v.P },
        { name: 'gaveNetMoment', value: (v, r) => (1000 * r.net) / v.P },
        { name: 'usedUniformCoefficient', value: (v, r) => (1000 * ((v.w * v.L ** 2) / 8 + (v.Q * v.L) / 8)) / v.P },
        { name: 'usedHalfSpanMoment', value: (v, r) => (1000 * ((v.w * v.L ** 2) / 8 + (v.Q * v.L) / 2)) / v.P },
        { name: 'scaledByPush', value: (v, r) => (v.e * v.Q) / r.lift },
      ],
    },
  ],

  solution: (v, r) => [
    `Each half of the tendon drops ${v.e} mm in ${g(v.L / 2)} m, so its vertical component is ${v.P}(${v.e / 1000})/${g(v.L / 2)} = ${g(r.lift / 2)} kN.`,
    `Both halves push up at the bend: 2(${g(r.lift / 2)}) = ${say(r.lift)} kN.`,
    `Shear from the loads beside the support: [${v.w}(${v.L}) + ${v.Q}]/2 = ${g(r.Vload)} kN. The sloping tendon takes ${g(r.lift / 2)} kN of it. Net: ${say(r.V)} kN.`,
    `Moment of the loads at midspan: ${v.w}(${v.L})²/8 + ${v.Q}(${v.L})/4 = ${g(r.M)} kN·m.`,
    `No net moment is left when Pe is equal to it: e = ${g(r.M)}(1000)/${v.P} = ${say(r.e0)} mm.`,
  ],

  refs: ['Prestressed concrete: load balancing with a tendon bent at one point'],

  // Hand-solved: 4(1200)(0.22)/10 = 105.6; 80 − 52.8 = 27.2; 325 000/1200 = 271.
  reference_instance: { vars: { L: 10, P: 1200, e: 220, w: 6, Q: 100 }, answers: ['106', '27.2', '271'] },

  status: 'verified',
  bank_version: null,
};
