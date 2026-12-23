// HGE-FP-DENSITY-001 — can weighed empty, with water and with brine: volume, specific gravity, dilution.
// Situation. Original scenario and wording (ROADMAP §3).
import { bottleDensity } from '../../../js/models/bottleDensity.js';
import { figBottle } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-DENSITY-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.density-weight',
  archetype: 'Can weighed empty, with water and with brine: volume, specific gravity, dilution',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W0: { min: 5, max: 9, step: 0.5, unit: 'N' },
    Ww: { min: 50, max: 80, step: 1, unit: 'N' },
    Wb: { min: 55, max: 100, step: 1, unit: 'N' },
    st: { min: 1.02, max: 1.08, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the brine is heavier than the target by 0.04 or more', test: (v) => { let r; try { r = bottleDensity(v); } catch { return false; } return r.s - v.st >= 0.04; } },
    { rule: 'specific gravity of the brine from 1.08 to 1.25', test: (v) => { let r; try { r = bottleDensity(v); } catch { return false; } return r.s >= 1.08 && r.s <= 1.25; } },
    { rule: 'the water to add is 0.4 to 3 times the brine', test: (v) => { let r; try { r = bottleDensity(v); } catch { return false; } return r.add >= 0.4 * r.V && r.add <= 3 * r.V; } },
  ],

  stem: 'A can weighs {W0} N when it is empty. It weighs {Ww} N when it is full of fresh water and {Wb} N when it is full of brine. All of the brine in the can is then poured into a large drum and mixed with fresh water, to bring its specific gravity down to {st}. Assume that the volumes add up when the two liquids mix. Fresh water weighs 9.81 kN/m³.',

  figure: figBottle,
  model: bottleDensity,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the can.',
      pick: 'V', unit: 'liters', sig: 3,
      distractors: [
        { name: 'leftInTheCan', value: (v, r) => v.Ww / 9.81 },
        { name: 'usedBrineWeight', value: (v, r) => (v.Wb - v.W0) / 9.81 },
        { name: 'leftOutGravity', value: (v, r) => (v.Ww - v.W0) },
        { name: 'addedTheCan', value: (v, r) => (v.Ww + v.W0) / 9.81 },
        { name: 'usedBrineWithCan', value: (v, r) => v.Wb / 9.81 },
        { name: 'dividedByTheBrine', value: (v, r) => r.V / v.st },
      ],
    },
    {
      ask: 'Determine the specific gravity of the brine.',
      pick: 's', unit: '', sig: 3,
      distractors: [
        { name: 'leftInTheCan', value: (v, r) => v.Wb / v.Ww },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.s },
        { name: 'tookCanFromWaterOnly', value: (v, r) => v.Wb / (v.Ww - v.W0) },
        { name: 'tookCanFromBrineOnly', value: (v, r) => (v.Wb - v.W0) / v.Ww },
      ],
    },
    {
      ask: 'Determine the volume of fresh water mixed with the brine in the drum.',
      pick: 'add', unit: 'liters', sig: 3,
      distractors: [
        { name: 'gaveTotalVolume', value: (v, r) => r.V + r.add },
        { name: 'usedRatioOfGravities', value: (v, r) => r.V * (r.s / v.st - 1) },
        { name: 'leftOutDivision', value: (v, r) => r.V * (r.s - v.st) },
        { name: 'dividedByBrineExcess', value: (v, r) => (r.V * (r.s - v.st)) / (r.s - 1) },
        { name: 'usedBrineExcess', value: (v, r) => r.V * (r.s - 1) / v.st },
      ],
    },
  ],

  solution: (v, r) => [
    `Volume: the water weighs ${v.Ww} − ${v.W0} = ${g(v.Ww - v.W0)} N, and one liter of water weighs 9.81 N. V = ${g(v.Ww - v.W0)}/9.81 = ${say(r.V)} liters.`,
    `Specific gravity: same volume, so s = (${v.Wb} − ${v.W0})/(${v.Ww} − ${v.W0}) = ${say(r.s)}.`,
    `Mixing with x liters of water: ${g(r.V)}(${g(r.s)}) + x(1) = (${g(r.V)} + x)(${v.st}).`,
    `x = ${g(r.V)}(${g(r.s)} − ${v.st})/(${v.st} − 1) = ${say(r.add)} liters.`,
  ],

  refs: ['Specific gravity: s = γ of the liquid/γ of water', 'Conservation of mass on mixing'],

  // Hand-solved: 60/9.81 = 6.116; 69/60 = 1.150; 6.116(0.09)/0.06 = 9.174.
  reference_instance: { vars: { W0: 6, Ww: 66, Wb: 75, st: 1.06 }, answers: ['6.12', '1.15', '9.17'] },

  status: 'verified',
  bank_version: null,
};
