// HGE-PERM-PACKERTEST-001 — water pressed into rock below a packer: head, permeability, Lugeon value.
// Situation. Original scenario and wording (ROADMAP §3).
import { packerTest } from '../../../js/models/packerTest.js';
import { figPacker } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-PACKERTEST-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Water pressed into rock below a packer: head, permeability, Lugeon value',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 6, max: 60, step: 1, unit: 'L/min' },
    p: { min: 100, max: 500, step: 25, unit: 'kPa' },
    hw: { min: 4, max: 18, step: 0.5, unit: 'm' },
    L: { min: 3, max: 6, step: 0.5, unit: 'm' },
    d: { min: 60, max: 100, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the Lugeon value is 3 to 60', test: (v) => { let r; try { r = packerTest(v); } catch { return false; } return r.Lu >= 3 && r.Lu <= 60; } },
  ],

  stem: 'For the foundation of a dam, water is pressed into rock through a drill hole with a diameter of {d} mm. A rubber packer closes the hole, so that only a length of {L} m below it takes water. All of this length lies below the groundwater level. The pump delivers a steady {Q} L/min. The gauge at the top of the pipe shows {p} kPa and stands {hw} m above the groundwater level. Neglect friction in the pipe.',

  figure: figPacker,
  model: packerTest,
  live: null,

  items: [
    {
      ask: 'What head drives the water into the rock?',
      pick: 'H', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaugeOnly', value: (v, r) => v.p / 9.81 },
        { name: 'subtracted', value: (v, r) => v.p / 9.81 - v.hw },
        { name: 'levelOnly', value: (v, r) => v.hw },
        { name: 'addedLength', value: (v, r) => r.H + v.L },
        { name: 'addedHalf', value: (v, r) => r.H + v.L / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the permeability of the rock with k = Q ln(L/r)/(2πLH), where r is the radius of the hole.',
      pick: 'k', unit: '×10⁻⁶ m/s', sig: 3,
      distractors: [
        { name: 'usedDiameter', value: (v, r) => (r.k * (r.ln - Math.LN2)) / r.ln },
        { name: 'commonLog', value: (v, r) => r.k / Math.LN10 },
        { name: 'gaugeOnly', value: (v, r) => (r.k * r.H * 9.81) / v.p },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.k },
        { name: 'leftOutLog', value: (v, r) => r.k / r.ln },
        { name: 'levelOnly', value: (v, r) => (r.k * r.H) / v.hw },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
    {
      ask: 'The Lugeon value is the flow in liters per minute for each meter of hole when the pressure in the tested part is 1000 kPa above that of the groundwater. Determine it for this rock.',
      pick: 'Lu', unit: '', sig: 3,
      distractors: [
        { name: 'gaugeOnly', value: (v, r) => (1000 * v.Q) / (v.L * v.p) },
        { name: 'leftOutLength', value: (v, r) => (1000 * v.Q) / (9.81 * r.H) },
        { name: 'noScale', value: (v, r) => v.Q / v.L },
        { name: 'tooMuchPressure', value: (v, r) => (1000 * v.Q) / (v.L * (v.p + 9.81 * (v.hw + v.L))) },
        { name: 'multiplied', value: (v, r) => (v.Q * 9.81 * r.H) / (1000 * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Lu) >= 0.03 * r.Lu,
    },
  ],

  solution: (v, r) => [
    `The gauge pressure is worth ${v.p}/9.81 = ${g(v.p / 9.81)} m. The column of water from the gauge down to the groundwater level adds ${v.hw} m. Below that level, the water outside the hole balances the water inside. H = ${g(v.p / 9.81)} + ${v.hw} = ${say(r.H)} m.`,
    `Q = ${v.Q}/60 000 = ${g((v.Q / 60000) * 1e6)} × 10⁻⁶ m³/s. ln(L/r) = ln(${v.L}/${v.d / 2000}) = ${g(r.ln)}. k = ${g((v.Q / 60000) * 1e6)} × 10⁻⁶(${g(r.ln)})/[2π(${v.L})(${g(r.H)})] = ${say(r.k)} × 10⁻⁶ m/s.`,
    `The pressure in the tested part is 9.81(${g(r.H)}) = ${g(9.81 * r.H)} kPa above that of the groundwater. The Lugeon value is (${v.Q}/${v.L})(1000/${g(9.81 * r.H)}) = ${say(r.Lu)}. ${r.Lu < 5 ? 'Such rock is fairly tight.' : r.Lu < 15 ? 'Water finds some open joints here.' : 'The joints are open, and grout is pressed into such rock below a dam.'}`,
  ],

  refs: ['Geotechnical engineering: field permeability tests in rock'],

  // Hand-solved: 200/9.81 + 9.5 = 29.887; 30 L/min: 500 x 10^-6; ln(5/0.04) = 4.828314; /(298.87 pi); 6(1000/293.195).
  reference_instance: { vars: { Q: 30, p: 200, hw: 9.5, L: 5, d: 80 }, answers: ['29.9', '2.57', '20.5'] },

  status: 'verified',
  bank_version: null,
};
