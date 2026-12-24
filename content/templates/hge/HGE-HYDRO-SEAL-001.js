// HGE-HYDRO-SEAL-001 — concrete seal of a cofferdam: uplift, safety with bond, thickness that needs no bond.
// Situation. Original scenario and wording (ROADMAP §3).
import { tremieSeal } from '../../../js/models/tremieSeal.js';
import { figTremieSeal } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-SEAL-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Concrete seal of a cofferdam: uplift, safety with bond, thickness that needs no bond',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 4, max: 9, step: 0.5, unit: 'm' },
    L: { min: 6, max: 14, step: 1, unit: 'm' },
    t: { min: 1.2, max: 2.6, step: 0.1, unit: 'm' },
    h: { min: 4, max: 7.5, step: 0.1, unit: 'm' },
    f: { min: 25, max: 60, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the seal is safe with bond and not without it', test: (v) => { let r; try { r = tremieSeal(v); } catch { return false; } return r.n >= 1.15 && r.n <= 2.2 && r.W <= 0.95 * r.U && v.L > v.B; } },
  ],

  stem: 'A cofferdam of steel sheet piles is {B} m wide and {L} m long inside. A concrete seal {t} m thick was poured under water on its bottom, over permeable sand. The water outside stands {h} m above the bottom of the seal. The cofferdam is then pumped dry. The bond between the seal and the sheet piles can carry {f} kPa. Take concrete at 23.5 kN/m³ and water at 9.81 kN/m³.',

  figure: figTremieSeal,
  model: tremieSeal,
  live: null,

  items: [
    {
      ask: 'Determine the uplift force of the water on the seal.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedTopOfSeal', value: (v, r) => 9.81 * (v.h - v.t) * r.A },
        { name: 'usedHalf', value: (v, r) => r.U / 2 },
        { name: 'usedThickness', value: (v, r) => 9.81 * v.t * r.A },
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'addedThickness', value: (v, r) => 9.81 * (v.h + v.t) * r.A },
        { name: 'usedWaterDepthSquared', value: (v, r) => (9.81 * v.h * v.h * v.L) / 2 },
        { name: 'subtractedFromConcrete', value: (v, r) => (23.5 - 9.81) * v.t * r.A },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.05 * Math.abs(r.U),
    },
    {
      ask: 'Determine the factor of safety against uplift if the full bond acts on all four sides.',
      pick: 'n', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutBond', value: (v, r) => r.W / r.U },
        { name: 'leftOutWeight', value: (v, r) => r.F / r.U },
        { name: 'usedTwoSides', value: (v, r) => (r.W + r.F / 2) / r.U },
        { name: 'usedBuoyantConcrete', value: (v, r) => ((13.69 * r.W) / 23.5 + r.F) / r.U },
        { name: 'invertedRatio', value: (v, r) => r.U / (r.W + r.F) },
        { name: 'usedTopOfSeal', value: (v, r) => (r.W + r.F) / (9.81 * (v.h - v.t) * r.A) },
        { name: 'countedBondTwice', value: (v, r) => (r.W + 2 * r.F) / r.U },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.05 * Math.abs(r.n),
    },
    {
      ask: 'What is the least thickness of the seal that would balance the uplift by its weight alone, if its bottom stays at the same level?',
      pick: 't1', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedBuoyantConcrete', value: (v, r) => (9.81 * v.h) / 13.69 },
        { name: 'usedThisThickness', value: (v, r) => v.t },
        { name: 'halvedIt', value: (v, r) => r.t1 / 2 },
        { name: 'usedDepthAboveSeal', value: (v, r) => (9.81 * (v.h - v.t)) / 23.5 },
        { name: 'usedRatioOfOne', value: (v, r) => v.h / 2 },
        { name: 'addedThickness', value: (v, r) => r.t1 + v.t },
        { name: 'usedSafetyOf125', value: (v, r) => 1.25 * r.t1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t1) >= 0.05 * Math.abs(r.t1),
    },
  ],

  solution: (v, r) => [
    `Sand lets the full pressure act on the bottom of the seal: 9.81(${v.h}) = ${g(9.81 * v.h)} kPa. Uplift: ${g(9.81 * v.h)}(${v.B})(${v.L}) = ${say(r.U)} kN.`,
    `Weight of the seal: 23.5(${v.t})(${v.B})(${v.L}) = ${g(r.W)} kN. Bond: ${v.f}(${v.t})(2)(${v.B} + ${v.L}) = ${g(r.F)} kN. Factor of safety: (${g(r.W)} + ${g(r.F)})/${g(r.U)} = ${say(r.n)}.`,
    `Weight equals uplift: 23.5t = 9.81(${v.h}), so t = ${say(r.t1)} m.`,
  ],

  refs: ['Hydrostatics: uplift', 'Foundation construction: tremie seal'],

  // Hand-solved: 2354.4; (2030.4 + 1512)/2354.4 = 1.505; 2.09.
  reference_instance: { vars: { B: 6, L: 8, t: 1.8, h: 5, f: 30 }, answers: ['2350', '1.50', '2.09'] },

  status: 'verified',
  bank_version: null,
};
