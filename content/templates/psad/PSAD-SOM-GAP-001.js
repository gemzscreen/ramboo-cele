// PSAD-SOM-GAP-001 — two heated bars with a gap between walls: closing temperature, force, stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { barsWithGap } from '../../../js/models/barsWithGap.js';
import { figBarsGap } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-GAP-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Two heated bars with a gap between walls: closing temperature, force, stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Ls: { min: 300, max: 900, step: 50, unit: 'mm' },
    As: { min: 1000, max: 3000, step: 100, unit: 'mm²' },
    La: { min: 300, max: 900, step: 50, unit: 'mm' },
    Aa: { min: 1000, max: 3600, step: 100, unit: 'mm²' },
    gap: { min: 0.1, max: 0.5, step: 0.05, unit: 'mm' },
    dT: { min: 40, max: 90, step: 5, unit: '°C' },
  },
  constraints: [
    { rule: 'the gap closes at 15 to 60% of the rise', test: (v) => { let r; try { r = barsWithGap(v); } catch { return false; } return r.close >= 0.15 * v.dT && r.close <= 0.6 * v.dT; } },
    { rule: 'stress in the bars from 20 to 130 MPa', test: (v) => { let r; try { r = barsWithGap(v); } catch { return false; } return Math.min(r.steel, r.alum) >= 20 && Math.max(r.steel, r.alum) <= 130; } },
    { rule: 'the stresses in the two bars differ by at least 10%', test: (v) => { let r; try { r = barsWithGap(v); } catch { return false; } return Math.abs(v.As / v.Aa - 1) >= 0.1; } },
  ],

  stem: 'A steel bar {Ls} mm long with an area of {As} mm² and an aluminum bar {La} mm long with an area of {Aa} mm² lie end to end on one axis between two rigid walls. Each bar is fixed to its own wall, and a gap of {gap} mm is left between their free ends. Both bars are then warmed by {dT} °C. For steel use E = 200 GPa and 11.7 × 10⁻⁶ per °C. For aluminum use E = 70 GPa and 23 × 10⁻⁶ per °C. The bars do not buckle or yield.',

  figure: figBarsGap,
  model: barsWithGap,
  live: null,

  items: [
    {
      ask: 'Determine the rise in temperature that just closes the gap.',
      pick: 'close', unit: '°C', sig: 3,
      distractors: [
        { name: 'usedSteelOnly', value: (v, r) => v.gap / (11.7e-6 * v.Ls) },
        { name: 'usedAluminumOnly', value: (v, r) => v.gap / (23e-6 * v.La) },
        { name: 'usedAverageCoefficient', value: (v, r) => v.gap / (17.35e-6 * (v.Ls + v.La)) },
        { name: 'tookRestOfRise', value: (v, r) => v.dT - r.close },
        { name: 'swappedCoefficients', value: (v, r) => v.gap / (23e-6 * v.Ls + 11.7e-6 * v.La) },
      ],
    },
    {
      ask: 'Determine the force between the bars after the full rise.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutGap', value: (v, r) => r.free / r.give },
        { name: 'addedGap', value: (v, r) => (r.free + v.gap) / r.give },
        { name: 'leftOutSteelStrain', value: (v, r) => (r.free - v.gap) / (v.La / (v.Aa * 70)) },
        { name: 'usedSteelModulus', value: (v, r) => (r.free - v.gap) / (v.Ls / (v.As * 200) + v.La / (v.Aa * 200)) },
        { name: 'gaveForceOfGap', value: (v, r) => v.gap / r.give },
      ],
    },
    {
      ask: 'Determine the compressive stress in the aluminum bar after the full rise.',
      pick: 'alum', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveSteelStress', value: (v, r) => r.steel },
        { name: 'usedBothAreas', value: (v, r) => (1000 * r.F) / (v.As + v.Aa) },
        { name: 'heldFully', value: (v, r) => 70000 * 23e-6 * v.dT },
        { name: 'leftOutGap', value: (v, r) => (1000 * r.free) / (r.give * v.Aa) },
      ],
    },
  ],

  solution: (v, r) => [
    `For each degree the bars grow by 11.7 × 10⁻⁶(${v.Ls}) + 23 × 10⁻⁶(${v.La}) = ${g(r.per)} mm. The gap closes at ${v.gap}/${g(r.per)} = ${say(r.close)} °C.`,
    `After ${v.dT} °C the free growth would be ${g(r.free)} mm, which is ${g(r.free - v.gap)} mm more than the gap. The force between the bars must take this back.`,
    `A force F (kN) shortens the bars by F[${v.Ls}/(${v.As} × 200) + ${v.La}/(${v.Aa} × 70)] = ${g(r.give)}F mm.`,
    `F = ${g(r.free - v.gap)}/${g(r.give)} = ${say(r.F)} kN, the same in both bars.`,
    `Stress in the aluminum: ${g(1000 * r.F)}/${v.Aa} = ${say(r.alum)} MPa.`,
  ],

  refs: ['Thermal deformation αLΔT and axial deformation PL/(AE)'],

  // Hand-solved: 0.3/0.01622 = 18.50; (0.811 − 0.3)/0.00438095 = 116.64; 116640/2400 = 48.60.
  reference_instance: { vars: { Ls: 600, As: 1500, La: 400, Aa: 2400, gap: 0.3, dT: 50 }, answers: ['18.5', '117', '48.6'] },

  status: 'verified',
  bank_version: null,
};
