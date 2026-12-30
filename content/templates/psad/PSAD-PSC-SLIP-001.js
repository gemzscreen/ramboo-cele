// PSAD-PSC-SLIP-001 — tendon whose wedges slip at the anchor: stretch at the jack, loss of stress, shortest tendon.
// Situation. Original scenario and wording (ROADMAP §3).
import { anchorSlip } from '../../../js/models/anchorSlip.js';
import { figTendonSlip } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-SLIP-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.prestress-losses',
  archetype: 'Tendon whose wedges slip at the anchor: stretch at the jack, loss of stress, shortest tendon',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 14, max: 60, step: 2, unit: 'm' },
    f: { min: 1200, max: 1400, step: 10, unit: 'MPa' },
    u: { min: 4, max: 8, step: 1, unit: 'mm' },
    E: { min: 195, max: 197, step: 1, unit: 'GPa' },
    p: { min: 2, max: 5, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the shortest tendon differs from this one', test: (v) => { let r; try { r = anchorSlip(v); } catch { return false; } return Math.abs(r.Lm - v.L) >= 0.1 * v.L && r.Lm <= 80; } },
  ],

  stem: 'A straight tendon of {L} m in a post-tensioned beam is pulled from one end until its stress is {f} MPa. When the jack lets go, the wedges at this end slip {u} mm before they grip. Take E<sub>ps</sub> = {E} GPa and leave out friction along the tendon and the shortening of the concrete.',

  figure: figTendonSlip,
  model: anchorSlip,
  live: null,

  items: [
    {
      ask: 'By how much does the jack stretch the tendon?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedYield', value: (v, r) => (1670 * v.L) / v.E },
        { name: 'addedSlip', value: (v, r) => r.e + v.u },
        { name: 'usedServiceStress', value: (v, r) => (1116 * v.L) / v.E },
        { name: 'subtractedSlip', value: (v, r) => r.e - v.u },
        { name: 'halfLength', value: (v, r) => r.e / 2 },
        { name: 'twice', value: (v, r) => 2 * r.e },
        { name: 'usedStrandStrength', value: (v, r) => (1860 * v.L) / v.E },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'Determine the loss of stress from the slip.',
      pick: 'df', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'halfLength', value: (v, r) => 2 * r.df },
        { name: 'halfSlip', value: (v, r) => r.df / 2 },
        { name: 'usedAllowed', value: (v, r) => (v.p * v.f) / 100 },
        { name: 'bothLosses', value: (v, r) => r.df + (v.p * v.f) / 100 },
        { name: 'difference', value: (v, r) => Math.abs((v.p * v.f) / 100 - r.df) },
        { name: 'fourth', value: (v, r) => r.df / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.df) >= 0.03 * r.df,
    },
    {
      ask: 'The loss from the same slip should not exceed {p}% of the stress at the jack. What is the shortest tendon for this?',
      pick: 'Lm', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedHalfSlip', value: (v, r) => r.Lm / 2 },
        { name: 'twice', value: (v, r) => 2 * r.Lm },
        { name: 'inverted', value: (v, r) => (v.L * v.L) / r.Lm },
        { name: 'usedStrandStrength', value: (v, r) => (100 * v.u * v.E) / (v.p * 1860) },
        { name: 'usedTenPercent', value: (v, r) => (10 * v.u * v.E) / v.f },
        { name: 'sameTendon', value: (v, r) => v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Lm) >= 0.03 * r.Lm,
    },
  ],

  solution: (v, r) => [
    `Stretch = f L/E = ${v.f}(${1000 * v.L})/${1000 * v.E} = ${say(r.e)} mm. On the site this is measured to check the jack.`,
    `The slip takes away ${v.u} mm of this stretch over the whole length: ${v.u}(${1000 * v.E})/${1000 * v.L} = ${say(r.df)} MPa, or ${g((100 * r.df) / v.f)}%.`,
    `Allowed: ${v.p / 100}(${v.f}) = ${g((v.p * v.f) / 100)} MPa. L = ${v.u}(${1000 * v.E})/${g((v.p * v.f) / 100)} = ${g(1000 * r.Lm)} mm = ${say(r.Lm)} m. Slip hurts short tendons most, because the same slip is a larger part of a small stretch.`,
  ],

  refs: ['Prestressed concrete: anchorage seating loss'],

  // Hand-solved: 200; 39; 18.
  reference_instance: { vars: { L: 30, f: 1300, u: 6, E: 195, p: 5 }, answers: ['200', '39.0', '18.0'] },

  status: 'verified',
  bank_version: null,
};
