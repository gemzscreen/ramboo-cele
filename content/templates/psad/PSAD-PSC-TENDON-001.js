// PSAD-PSC-TENDON-001 — beam with a parabolic tendon: load balanced, moment left at midspan, bottom stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { parabolicTendon } from '../../../js/models/parabolicTendon.js';
import { figParabolicTendon } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-TENDON-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Beam with a parabolic tendon: load balanced, moment left at midspan, bottom stress',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    h: { min: 500, max: 800, step: 50, unit: 'mm' },
    L: { min: 9, max: 15, step: 1, unit: 'm' },
    P: { min: 500, max: 1300, step: 50, unit: 'kN' },
    e: { min: 120, max: 300, step: 10, unit: 'mm' },
    w: { min: 10, max: 32, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'tendon at least 80 mm above the bottom', test: (v) => v.e <= v.h / 2 - 80 },
    { rule: 'the tendon carries 35% to 80% of the load', test: (v) => { const wb = (8 * v.P * v.e) / 1000 / v.L ** 2; return wb >= 0.35 * v.w && wb <= 0.8 * v.w; } },
    { rule: 'bottom fiber in tension, 0.5 to 3.5 MPa', test: (v) => { const s = parabolicTendon(v).bottom; return s >= 0.5 && s <= 3.5; } },
  ],

  stem: 'A simply supported prestressed beam is {b} mm wide and {h} mm deep and spans {L} m. Its tendon follows a parabola. It is at the centroid of the section at both ends and {e} mm below the centroid at midspan. The effective prestress is {P} kN; take it as horizontal and constant. The total uniform load, with the weight of the beam, is {w} kN/m. The section is uncracked.',

  figure: figParabolicTendon,
  model: parabolicTendon,
  live: null,

  items: [
    {
      ask: 'Determine the uniform load that the tendon balances.',
      pick: 'wb', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedFourForEight', value: (v, r) => (4 * v.P * v.e) / 1000 / v.L ** 2 },
        { name: 'usedFixedEndMoment', value: (v, r) => (12 * v.P * v.e) / 1000 / v.L ** 2 },
        { name: 'usedCantileverFormula', value: (v, r) => (2 * v.P * v.e) / 1000 / v.L ** 2 },
        { name: 'gaveLoadLeft', value: (v, r) => v.w - r.wb },
      ],
    },
    {
      ask: 'Determine the moment at midspan from the load that is not balanced.',
      pick: 'Mnet', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedTotalLoad', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'gaveBalancedMoment', value: (v, r) => (v.P * v.e) / 1000 },
        { name: 'addedBalancedLoad', value: (v, r) => ((v.w + r.wb) * v.L ** 2) / 8 },
        { name: 'usedFixedEndFormula', value: (v, r) => ((v.w - r.wb) * v.L ** 2) / 12 },
        { name: 'usedPointLoadMoment', value: (v, r) => ((v.w - r.wb) * v.L ** 2) / 4 },
      ],
    },
    {
      ask: 'Determine the tensile stress in the bottom fiber at midspan.',
      pick: 'bottom', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutAxialStress', value: (v, r) => (r.Mnet * 1e6) / r.S },
        { name: 'leftOutTendonMoment', value: (v, r) => (v.w * v.L ** 2 * 1e6) / 8 / r.S - r.axial },
        { name: 'gaveAxialStress', value: (v, r) => r.axial },
        { name: 'gaveTopStress', value: (v, r) => -r.top },
        { name: 'usedHalfAxialStress', value: (v, r) => (r.Mnet * 1e6) / r.S - r.axial / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Load balanced: w<sub>b</sub> = 8Pe/L² = 8(${v.P})(${v.e / 1000})/${v.L}² = ${say(r.wb)} kN/m, upward.`,
    `Load left: ${v.w} − ${g(r.wb)} = ${g(v.w - r.wb)} kN/m. Moment: ${g(v.w - r.wb)}(${v.L})²/8 = ${say(r.Mnet)} kN·m.`,
    `Stresses: P/A = ${v.P}(10³)/(${v.b} × ${v.h}) = ${g(r.axial)} MPa of compression. With S = ${v.b}(${v.h})²/6 = ${g(r.S / 1e6)} × 10⁶ mm³, M/S = ${g((r.Mnet * 1e6) / r.S)} MPa.`,
    `Bottom fiber: ${g((r.Mnet * 1e6) / r.S)} − ${g(r.axial)} = ${say(r.bottom)} MPa of tension.`,
  ],

  refs: ['Load balancing for a parabolic tendon: w = 8Pe/L²', 'Service stresses of an uncracked section: P/A ± M/S'],

  // Hand-solved: 8(800)(0.2)/144 = 8.889; (15 - 8.889)(18) = 110; 110e6/18e6 - 800/180 = 6.111 - 4.444 = 1.667.
  reference_instance: { vars: { b: 300, h: 600, L: 12, P: 800, e: 200, w: 15 }, answers: ['8.89', '110', '1.67'] },

  status: 'verified',
  bank_version: null,
};
