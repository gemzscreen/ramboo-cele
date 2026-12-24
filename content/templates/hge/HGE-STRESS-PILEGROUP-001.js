// HGE-STRESS-PILEGROUP-001 — friction piles in soft clay: pressure at the assumed footing, stress increase, settlement.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileGroupClay } from '../../../js/models/pileGroupClay.js';
import { figPileGroupClay } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-PILEGROUP-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Friction piles in soft clay: pressure at the assumed footing, stress increase, settlement',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 1500, max: 4000, step: 100, unit: 'kN' },
    b: { min: 2, max: 3.5, step: 0.5, unit: 'm' },
    l: { min: 3, max: 5, step: 0.5, unit: 'm' },
    L: { min: 12, max: 18, step: 1.5, unit: 'm' },
    T: { min: 18, max: 26, step: 1, unit: 'm' },
    g: { min: 16.5, max: 18.5, step: 0.5, unit: 'kN/m³' },
    Cc: { min: 0.2, max: 0.35, step: 0.05, unit: '' },
    e: { min: 0.9, max: 1.4, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the grains have a specific gravity of 2.6 to 2.8', test: (v) => (v.g * (1 + v.e)) / 9.81 - v.e >= 2.6 && (v.g * (1 + v.e)) / 9.81 - v.e <= 2.8 },
    { rule: 'the compression index suits the void ratio', test: (v) => Math.abs(v.Cc - 0.3 * (v.e - 0.27)) <= 0.06 },
    { rule: 'the clay goes at least 3 m below the piles', test: (v) => v.T - v.L >= 3 },
    { rule: 'the settlement is 40 to 200 mm', test: (v) => { let r; try { r = pileGroupClay(v); } catch { return false; } return r.S >= 40 && r.S <= 200; } },
  ],

  stem: 'A group of friction piles {L} m long carries {Q} kN in soft, normally consolidated clay. The clay is {T} m thick and lies on rock, and the piles start at the ground surface. The group measures {b} m by {l} m in plan. Its load is taken to act on an assumed footing of this size at two thirds of the pile length, and from there it spreads at 2 vertical to 1 horizontal. The clay has a saturated unit weight of {g} kN/m³, C<sub>c</sub> = {Cc} and e<sub>0</sub> = {e}. Groundwater stands level with the ground.',

  figure: figPileGroupClay,
  model: pileGroupClay,
  live: null,

  items: [
    {
      ask: 'Determine the pressure of the load on the assumed footing.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'spreadFromTop', value: (v, r) => v.Q / ((v.b + r.D) * (v.l + r.D)) },
        { name: 'gaveIncrease', value: (v, r) => r.ds },
        { name: 'usedSquareOfWidth', value: (v, r) => v.Q / (v.b * v.b) },
        { name: 'usedSquareOfLength', value: (v, r) => v.Q / (v.l * v.l) },
        { name: 'usedPerimeter', value: (v, r) => v.Q / (2 * (v.b + v.l)) },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.q) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.05 * Math.abs(r.q),
    },
    {
      ask: 'Determine the stress increase at the middle of the clay below the assumed footing.',
      pick: 'ds', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedBottomOfClay', value: (v, r) => v.Q / ((v.b + r.Hc) * (v.l + r.Hc)) },
        { name: 'spreadOneWay', value: (v, r) => v.Q / ((v.b + r.z) * v.l) },
        { name: 'usedTips', value: (v, r) => v.Q / ((v.b + (v.T - v.L) / 2) * (v.l + (v.T - v.L) / 2)) },
        { name: 'spreadHalf', value: (v, r) => v.Q / ((v.b + r.z / 2) * (v.l + r.z / 2)) },
        { name: 'fromGround', value: (v, r) => v.Q / ((v.b + r.D + r.z) * (v.l + r.D + r.z)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ds) >= 0.05 * Math.abs(r.ds),
    },
    {
      ask: 'Determine the consolidation settlement of the group. Take the clay below the assumed footing as one layer.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedTotalStress', value: (v, r) => ((1000 * v.Cc * r.Hc) / (1 + v.e)) * Math.log10(1 + r.ds / (v.g * (r.D + r.z))) },
        { name: 'usedNaturalLog', value: (v, r) => 2.302585 * r.S },
        { name: 'usedClayBelowTips', value: (v, r) => (r.S * (v.T - v.L)) / r.Hc },
        { name: 'leftOutVoidRatio', value: (v, r) => r.S * (1 + v.e) },
        { name: 'usedWholeClay', value: (v, r) => (r.S * v.T) / r.Hc },
        { name: 'stressFromFooting', value: (v, r) => ((1000 * v.Cc * r.Hc) / (1 + v.e)) * Math.log10(1 + r.ds / ((v.g - 9.81) * r.z)) },
        { name: 'usedFootingPressure', value: (v, r) => ((1000 * v.Cc * r.Hc) / (1 + v.e)) * Math.log10(1 + r.q / r.s0) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.05 * Math.abs(r.S),
    },
  ],

  solution: (v, r) => [
    `The assumed footing is at ${g(r.D)} m. Pressure: ${v.Q}/(${v.b} × ${v.l}) = ${say(r.q)} kPa.`,
    `Clay below it: ${v.T} − ${g(r.D)} = ${g(r.Hc)} m, with its middle ${g(r.z)} m down. Δσ = ${v.Q}/[(${v.b} + ${g(r.z)})(${v.l} + ${g(r.z)})] = ${say(r.ds)} kPa.`,
    `Effective stress at the middle: (${v.g} − 9.81)(${g(r.D + r.z)}) = ${g(r.s0)} kPa. S = ${v.Cc}(${g(1000 * r.Hc)})/(1 + ${v.e}) × log[(${g(r.s0)} + ${g(r.ds)})/${g(r.s0)}] = ${say(r.S)} mm.`,
  ],

  refs: ['Geotechnical engineering: settlement of pile groups in clay'],

  // Hand-solved: 400; 39.2; 153.
  reference_instance: { vars: { Q: 3000, b: 2.5, l: 3, L: 12, T: 20, g: 18.5, Cc: 0.2, e: 0.9 }, answers: ['400', '39.2', '153'] },

  status: 'verified',
  bank_version: null,
};
