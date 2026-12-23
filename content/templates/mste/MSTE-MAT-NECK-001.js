// MSTE-MAT-NECK-001 — tension test: reduction of area at the break.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { neckOfCoupon } from '../../../js/models/neckOfCoupon.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-NECK-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Tension test: reduction of area at the break',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    d0: { min: 12, max: 14, step: 0.1, unit: 'mm' },
    d1: { min: 7, max: 10.5, step: 0.1, unit: 'mm' },
    P: { min: 30, max: 70, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the loss is 30 to 70%', test: (v) => { let r; try { r = neckOfCoupon(v); } catch { return false; } return r.loss >= 30 && r.loss <= 70; } },
    { rule: 'it differs from what is left', test: (v) => { let r; try { r = neckOfCoupon(v); } catch { return false; } return Math.abs(r.loss - 50) >= 3; } },
    { rule: 'the coupon carries 250 MPa or more to the end', test: (v) => { let r; try { r = neckOfCoupon(v); } catch { return false; } return r.f * (1 - r.loss / 100) >= 250; } },
    { rule: 'the stress at the break is 500 to 1000 MPa', test: (v) => { let r; try { r = neckOfCoupon(v); } catch { return false; } return r.f >= 500 && r.f <= 1000; } },
  ],

  stem: 'A round coupon of structural steel, {d0} mm in diameter, is pulled until it breaks at a force of {P} kN. The two pieces are fitted together, and the diameter at the neck is {d1} mm.',

  figure: null,
  model: neckOfCoupon,
  live: null,

  items: [
    {
      ask: 'Determine the reduction of area, a measure of the ductility of the steel.',
      pick: 'loss', unit: '%', sig: 3,
      distractors: [
        { name: 'usedDiameters', value: (v, r) => 100 * (1 - v.d1 / v.d0) },
        { name: 'gaveAreaLeft', value: (v, r) => 100 - r.loss },
        { name: 'dividedByNeckArea', value: (v, r) => 100 * ((v.d0 / v.d1) ** 2 - 1) },
        { name: 'dividedByNeckDiameter', value: (v, r) => 100 * (v.d0 / v.d1 - 1) },
        { name: 'gaveDiameterLeft', value: (v, r) => (100 * v.d1) / v.d0 },
        { name: 'tookHalf', value: (v, r) => r.loss / 2 },
      ],
      valid: (x) => x < 100,
    },
  ],

  solution: (v, r) => [
    `First area: π(${v.d0})²/4 = ${g((Math.PI * v.d0 ** 2) / 4)} mm². Area of the neck: π(${v.d1})²/4 = ${g((Math.PI * v.d1 ** 2) / 4)} mm².`,
    `Reduction: (${g((Math.PI * v.d0 ** 2) / 4)} − ${g((Math.PI * v.d1 ** 2) / 4)})/${g((Math.PI * v.d0 ** 2) / 4)} = ${say(r.loss)}%.`,
    `The force is not needed for this. It gives the true stress on the neck, ${g(r.f)} MPa.`,
  ],

  refs: ['Construction materials: tension test of steel, ductility'],

  // Hand-solved: 1 − (10/12.5)² = 0.360.
  reference_instance: { vars: { d0: 12.5, d1: 10, P: 45 }, answers: ['36.0'] },

  status: 'verified',
  bank_version: null,
};
