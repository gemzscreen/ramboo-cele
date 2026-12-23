// HGE-PERM-SHEET-001 — sand beside a sheet pile: seepage uplift, safety against heave, gravel needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { sheetPileHeave } from '../../../js/models/sheetPileHeave.js';
import { figSheetHeave } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-SHEET-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.seepage-stress',
  archetype: 'Sand beside a sheet pile: seepage uplift, safety against heave, gravel needed',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 3, max: 7, step: 0.5, unit: 'm' },
    D: { min: 2.5, max: 6, step: 0.5, unit: 'm' },
    m: { min: 30, max: 42, step: 1, unit: '%' },
    gs: { min: 18.5, max: 20.5, step: 0.5, unit: 'kN/m³' },
    F: { min: 2, max: 3, step: 0.5, unit: '' },
    gf: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'without gravel the safety is 1.1 to 1.9', test: (v) => { let r; try { r = sheetPileHeave(v); } catch { return false; } return r.FS >= 1.1 && r.FS <= 1.9; } },
    { rule: 'the gravel is 0.2 to 2 m thick', test: (v) => { let r; try { r = sheetPileHeave(v); } catch { return false; } return r.t >= 0.2 && r.t <= 2; } },
  ],

  stem: 'A row of sheet piles keeps a river out of a pit in sand. The water in the river stands {H} m above the water in the pit, which is pumped down to the bottom of the pit. The piles reach {D} m below the bottom of the pit. Heave is checked for a block of sand in the pit beside the piles, {D} m deep and half as wide. A flow net shows that the mean excess head at the bottom of this block is {m}% of the difference of the water levels. The saturated unit weight of the sand is {gs} kN/m³. Work with a wall 1 m long.',

  figure: figSheetHeave,
  model: sheetPileHeave,
  live: null,

  items: [
    {
      ask: 'Determine the upward seepage force on the block.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedFullHead', value: (v, r) => (9.81 * v.H * v.D) / 2 },
        { name: 'usedFullWidth', value: (v, r) => 2 * r.U },
        { name: 'usedHalfHead', value: (v, r) => (9.81 * v.H * v.D) / 4 },
        { name: 'usedDepthAsHead', value: (v, r) => (9.81 * v.D * v.D) / 2 },
        { name: 'tookAverageOverDepth', value: (v, r) => r.U / 2 },
      ],
    },
    {
      ask: 'Determine the factor of safety of the block against heave.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'usedSaturatedWeight', value: (v, r) => (v.gs * v.D * v.D) / 2 / r.U },
        { name: 'inverted', value: (v, r) => r.U / r.W },
        { name: 'usedFullHead', value: (v, r) => (r.FS * v.m) / 100 },
        { name: 'usedCriticalOfOne', value: (v, r) => v.D / ((v.m / 100) * v.H) },
      ],
    },
    {
      ask: 'Gravel that lets the water through is laid on the bottom of the pit and kept above the water. It weighs {gf} kN/m³. What thickness raises the factor of safety to {F}?',
      pick: 't', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedSubmergedGravel', value: (v, r) => (r.t * v.gf) / (v.gf - 9.81) },
        { name: 'leftOutHalfWidth', value: (v, r) => r.t / 2 },
        { name: 'supportedWholeUplift', value: (v, r) => (v.F * r.U) / ((v.gf * v.D) / 2) },
        { name: 'scaledDepth', value: (v, r) => v.D * (v.F / r.FS - 1) },
        { name: 'dividedBySafety', value: (v, r) => r.t / v.F },
      ],
    },
  ],

  solution: (v, r) => [
    `Mean excess head at the bottom of the block: ${v.m / 100}(${v.H}) = ${g((v.m * v.H) / 100)} m.`,
    `The block is ${v.D / 2} m wide: U = 9.81(${g((v.m * v.H) / 100)})(${v.D / 2}) = ${say(r.U)} kN.`,
    `Submerged weight: (${v.gs} − 9.81)(${v.D})(${v.D / 2}) = ${g(r.W)} kN.`,
    `Factor of safety: ${g(r.W)}/${g(r.U)} = ${say(r.FS)}.`,
    `With gravel: ${g(r.W)} + ${v.gf}t(${v.D / 2}) = ${v.F}(${g(r.U)}), so t = ${say(r.t)} m.`,
  ],

  refs: ['Seepage: Terzaghi’s check of heave beside sheet piles'],

  // Hand-solved: 9.81(2.4)(2) = 47.1; 9.69(8) = 77.52, /47.088 = 1.65; (117.72 − 77.52)/36 = 1.12.
  reference_instance: { vars: { H: 6, D: 4, m: 40, gs: 19.5, F: 2.5, gf: 18 }, answers: ['47.1', '1.65', '1.12'] },

  status: 'verified',
  bank_version: null,
};
