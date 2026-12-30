// PSAD-STEEL-TWINCOL-001 — laced column of two channels: spacing, slenderness, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { twinChannels } from '../../../js/models/twinChannels.js';
import { figTwinChannels } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-TWINCOL-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Laced column of two channels: spacing, slenderness, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A: { min: 2800, max: 7200, step: 100, unit: 'mm²' },
    Ix: { min: 30, max: 140, step: 5, unit: '×10⁶ mm⁴' },
    Iy: { min: 1, max: 5, step: 0.2, unit: '×10⁶ mm⁴' },
    x: { min: 14, max: 24, step: 1, unit: 'mm' },
    L: { min: 5, max: 11, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'radius of gyration of a channel from 95 to 150 mm', test: (v) => { const q = Math.sqrt((v.Ix * 1e6) / v.A); return q >= 95 && q <= 150; } },
    { rule: 'weak radius of gyration from 18 to 30 mm', test: (v) => { const q = Math.sqrt((v.Iy * 1e6) / v.A); return q >= 18 && q <= 30; } },
    { rule: 'slenderness ratio from 40 to 110', test: (v) => { let r; try { r = twinChannels(v); } catch { return false; } return r.KLr >= 40 && r.KLr <= 110; } },
  ],

  stem: 'A column {L} m long, pinned at both ends in both directions, is made of two equal channels that stand back to back with a clear space between them, their flanges pointing outward. Lacing makes them act as one member. Each channel has an area of {A} mm², I<sub>x</sub> = {Ix} × 10⁶ mm⁴ about its strong axis and I<sub>y</sub> = {Iy} × 10⁶ mm⁴ about its own weak axis, and its centroid is {x} mm from the back of the web. Use F<sub>y</sub> = 248 MPa, E = 200 GPa and LRFD. Leave out the area of the lacing and its effect on the slenderness.',

  figure: figTwinChannels,
  model: twinChannels,
  live: null,

  items: [
    {
      ask: 'Determine the clear space between the backs of the channels that gives the column the same moment of inertia about both axes.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutCentroid', value: (v, r) => 2 * r.arm },
        { name: 'leftOutOwnInertia', value: (v, r) => 2 * (Math.sqrt((v.Ix * 1e6) / v.A) - v.x) },
        { name: 'gaveHalf', value: (v, r) => r.s / 2 },
        { name: 'addedCentroid', value: (v, r) => 2 * (r.arm + v.x) },
        { name: 'subtractedOnce', value: (v, r) => 2 * r.arm - v.x },
      ],
    },
    {
      ask: 'With that space, determine the slenderness ratio of the column.',
      pick: 'KLr', unit: '', sig: 3,
      distractors: [
        { name: 'usedWeakAxisOfChannel', value: (v, r) => (1000 * v.L) / Math.sqrt((v.Iy * 1e6) / v.A) },
        { name: 'usedHalfLength', value: (v, r) => r.KLr / 2 },
        { name: 'usedOneArea', value: (v, r) => r.KLr / Math.SQRT2 },
        { name: 'usedSevenTenths', value: (v, r) => 0.7 * r.KLr },
        { name: 'doubledArea', value: (v, r) => r.KLr * Math.SQRT2 },
      ],
    },
    {
      ask: 'With that space, determine the design compressive strength of the column.',
      pick: 'Pu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedYieldStress', value: (v, r) => (0.9 * 248 * 2 * v.A) / 1000 },
        { name: 'usedOneChannel', value: (v, r) => r.Pu / 2 },
        { name: 'leftOutFactor', value: (v, r) => r.Pu / 0.9 },
        { name: 'usedEulerFactor', value: (v, r) => 0.877 * r.Pu },
        { name: 'usedAllowable', value: (v, r) => r.Pu / (0.9 * 1.67) },
      ],
    },
  ],

  solution: (v, r) => [
    `About the strong axis of the channels: 2(${v.Ix}) = ${g(2 * v.Ix)} × 10⁶ mm⁴. About the other axis: 2[I<sub>y</sub> + A(s/2 + x)²].`,
    `Equal values need (s/2 + ${v.x})² = (${v.Ix} − ${v.Iy})(10⁶)/${v.A}, so s/2 + ${v.x} = ${g(r.arm)} mm and s = ${say(r.s)} mm.`,
    `r = √(${v.Ix} × 10⁶/${v.A}) = ${g(r.r)} mm, the same for one channel and for two. KL/r = ${g(1000 * v.L)}/${g(r.r)} = ${say(r.KLr)}.`,
    `F<sub>e</sub> = π²(200000)/${g(r.KLr)}² = ${g(r.Fe)} MPa. F<sub>y</sub>/F<sub>e</sub> = ${g(248 / r.Fe)} is below 2.25, so F<sub>cr</sub> = 0.658<sup>${g(248 / r.Fe)}</sup>(248) = ${g(r.Fcr)} MPa.`,
    `φP<sub>n</sub> = 0.90(${g(r.Fcr)})(2)(${v.A})/1000 = ${say(r.Pu)} kN.`,
  ],

  refs: ['NSCP 2015 Section 505.3 — flexural buckling', 'Parallel-axis theorem'],

  // Hand-solved: 2(√12000 − 18) = 183.09; 8000/√12500 = 71.55; Fe 385.53, 0.658^0.64327(248) = 189.46, 0.9(189.46)(8) = 1364.1.
  reference_instance: { vars: { A: 4000, Ix: 50, Iy: 2, x: 18, L: 8 }, answers: ['183', '71.6', '1360'] },

  status: 'verified',
  bank_version: null,
};
