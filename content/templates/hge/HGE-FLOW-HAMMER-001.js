// HGE-FLOW-HAMMER-001 — water hammer in a steel pipe: speed of the wave, rise of pressure, closing time.
// Situation. Original scenario and wording (ROADMAP §3).
import { waterHammer } from '../../../js/models/waterHammer.js';
import { figValvePipe } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-HAMMER-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.pipe-systems',
  archetype: 'Water hammer in a steel pipe: speed of the wave, rise of pressure, closing time',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 200, max: 900, step: 50, unit: 'mm' },
    t: { min: 6, max: 16, step: 1, unit: 'mm' },
    V: { min: 0.8, max: 3, step: 0.1, unit: 'm/s' },
    L: { min: 300, max: 2500, step: 50, unit: 'm' },
  },
  constraints: [
    { rule: 'the wall is 1/80 to 1/30 of the diameter', test: (v) => v.D >= 30 * v.t && v.D <= 80 * v.t },
    { rule: 'the hoop stress from the rise stays below 120 MPa', test: (v) => { let r; try { r = waterHammer(v); } catch { return false; } return r.s <= 120; } },
  ],

  stem: 'A steel pipe {L:comma} m long carries water from a reservoir to a valve. It is {D} mm in inside diameter, its wall is {t} mm thick, and the water moves at {V} m/s. The valve shuts at once. The bulk modulus of water is K = 2.2 GPa and its density is 1000 kg/m³. For steel E = 200 GPa. The speed of the pressure wave is a = √(K/ρ)/√[1 + KD/(Et)].',

  figure: figValvePipe,
  model: waterHammer,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the pressure wave.',
      pick: 'a', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutPipe', value: (v, r) => Math.sqrt(2.2e6) },
        { name: 'leftOutRoot', value: (v, r) => Math.sqrt(2.2e6) / (1 + r.k) },
        { name: 'usedRadius', value: (v, r) => Math.sqrt(2.2e6 / (1 + r.k / 2)) },
        { name: 'leftOutOne', value: (v, r) => Math.sqrt(2.2e6 / r.k) },
        { name: 'multipliedByFactor', value: (v, r) => Math.sqrt(2.2e6 * (1 + r.k)) },
        { name: 'addedOneOutsideRoot', value: (v, r) => Math.sqrt(2.2e6) / (1 + Math.sqrt(r.k)) },
      ],
    },
    {
      ask: 'By how much does the pressure at the valve rise?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutPipe', value: (v, r) => Math.sqrt(2.2e6) * v.V },
        { name: 'tookHalf', value: (v, r) => r.p / 2 },
        { name: 'doubledRise', value: (v, r) => 2 * r.p },
        { name: 'leftOutRoot', value: (v, r) => (Math.sqrt(2.2e6) / (1 + r.k)) * v.V },
        { name: 'usedRadius', value: (v, r) => Math.sqrt(2.2e6 / (1 + r.k / 2)) * v.V },
      ],
      valid: (x, v) => x > 20 * v.V * v.V,
    },
    {
      ask: 'What is the longest closing time of the valve that still gives this full rise?',
      pick: 'T', unit: 's', sig: 3,
      distractors: [
        { name: 'tookOneWay', value: (v, r) => v.L / r.a },
        { name: 'usedSpeedInOpenWater', value: (v, r) => (2 * v.L) / Math.sqrt(2.2e6) },
        { name: 'tookFourLengths', value: (v, r) => (4 * v.L) / r.a },
        { name: 'usedSoundInAir', value: (v, r) => (2 * v.L) / 340 },
        { name: 'leftOutRoot', value: (v, r) => (2 * v.L * (1 + r.k)) / Math.sqrt(2.2e6) },
        { name: 'tookOneWayInOpenWater', value: (v, r) => v.L / Math.sqrt(2.2e6) },
      ],
    },
  ],

  solution: (v, r) => [
    `Effect of the stretch of the pipe wall: KD/(Et) = 2.2(${v.D})/[200(${v.t})] = ${g(r.k)}.`,
    `Speed in water alone: √(2.2 × 10⁹/1000) = 1483.2 m/s. In the pipe: 1483.2/√${g(1 + r.k)} = ${say(r.a)} m/s.`,
    `Rise of pressure: Δp = ρaV = 1000(${g(r.a)})(${v.V})/1000 = ${say(r.p)} kPa.`,
    `The relief comes back from the reservoir after the wave has gone up and down the pipe: 2(${v.L})/${g(r.a)} = ${say(r.T)} s. A valve that shuts within this time gives the full rise; a slower one gives less.`,
  ],

  refs: ['Fluid mechanics: water hammer (Joukowsky)'],

  // Hand-solved: 2.2(500)/2000 = 0.55; 1483.24/1.24499 = 1190; 1191.4(2) = 2380; 1200/1191.4 = 1.01.
  reference_instance: { vars: { D: 500, t: 10, V: 2, L: 600 }, answers: ['1190', '2380', '1.01'] },

  status: 'verified',
  bank_version: null,
};
