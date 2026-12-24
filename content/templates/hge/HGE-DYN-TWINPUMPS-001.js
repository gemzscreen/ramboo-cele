// HGE-DYN-TWINPUMPS-001 — two equal pumps side by side on one main: discharge of one, of both, power given to the water.
// Situation. Original scenario and wording (ROADMAP §3).
import { twinPumps } from '../../../js/models/twinPumps.js';
import { figTwinPumps } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-TWINPUMPS-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.pumps-turbines',
  archetype: 'Two equal pumps side by side on one main: discharge of one, of both, power given to the water',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H0: { min: 40, max: 80, step: 2, unit: 'm' },
    Hs: { min: 14, max: 34, step: 2, unit: 'm' },
    a: { min: 0.002, max: 0.01, step: 0.001, unit: '' },
    k: { min: 0.001, max: 0.006, step: 0.001, unit: '' },
  },
  constraints: [
    { rule: 'one pump gives 40 to 120 L/s', test: (v) => { let r; try { r = twinPumps(v); } catch { return false; } return v.Hs <= 0.6 * v.H0 && r.Q1 >= 40 && r.Q1 <= 120; } },
  ],

  stem: 'A pumping station lifts water {Hs} m from a sump to a tank through one long main. The head lost in the main is {k}Q², where Q is the whole flow in L/s and the head is in meters. Each of the two equal pumps gives a head of {H0} − {a}q² meters when it pumps q liters per second. The pumps stand side by side and feed the same main. The losses in the short pipes at the pumps are left out.',

  figure: figTwinPumps,
  model: twinPumps,
  live: null,

  items: [
    {
      ask: 'Determine the discharge when only one pump runs.',
      pick: 'Q1', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'leftOutMain', value: (v, r) => Math.sqrt((v.H0 - v.Hs) / v.a) },
        { name: 'leftOutLift', value: (v, r) => Math.sqrt(v.H0 / (v.a + v.k)) },
        { name: 'leftOutPump', value: (v, r) => Math.sqrt((v.H0 - v.Hs) / v.k) },
        { name: 'bothPumps', value: (v, r) => r.Q2 },
        { name: 'halfOfBoth', value: (v, r) => r.Q2 / 2 },
        { name: 'subtractedCurves', value: (v, r) => Math.sqrt((v.H0 - v.Hs) / Math.abs(v.a - v.k + 1e-9)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q1) >= 0.03 * r.Q1,
    },
    {
      ask: 'Determine the discharge when both pumps run.',
      pick: 'Q2', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'doubled', value: (v, r) => 2 * r.Q1 },
        { name: 'usedHalf', value: (v, r) => Math.sqrt((v.H0 - v.Hs) / (v.a / 2 + v.k)) },
        { name: 'noChange', value: (v, r) => r.Q1 },
        { name: 'usedDoubleCurve', value: (v, r) => Math.sqrt((v.H0 - v.Hs) / (2 * v.a + v.k)) },
        { name: 'leftOutPump', value: (v, r) => Math.sqrt((v.H0 - v.Hs) / v.k) },
        { name: 'doubledHead', value: (v, r) => Math.sqrt((2 * v.H0 - v.Hs) / (v.a + v.k)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q2) >= 0.03 * r.Q2,
    },
    {
      ask: 'Determine the power that the two pumps together give to the water.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'usedLiftOnly', value: (v, r) => (9.81 * r.Q2 * v.Hs) / 1000 },
        { name: 'onePump', value: (v, r) => (9.81 * r.Q1 * r.H1) / 1000 },
        { name: 'usedHeadAtNoFlow', value: (v, r) => (9.81 * r.Q2 * v.H0) / 1000 },
        { name: 'halfPower', value: (v, r) => r.P / 2 },
        { name: 'headsAdded', value: (v, r) => 2 * r.P },
        { name: 'usedMainOnly', value: (v, r) => (9.81 * r.Q2 * (r.H2 - v.Hs)) / 1000 },
        { name: 'twiceOnePump', value: (v, r) => (19.62 * r.Q1 * r.H1) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The head of the pump must equal the need of the main: ${v.H0} − ${v.a}Q² = ${v.Hs} + ${v.k}Q². Q = √[${v.H0 - v.Hs}/${g(v.a + v.k)}] = ${say(r.Q1)} L/s.`,
    `Side by side, each pump gives half of the flow at the same head: ${v.H0} − ${v.a}(Q/2)² = ${v.Hs} + ${v.k}Q². Q = √[${v.H0 - v.Hs}/(${g(v.a / 4)} + ${v.k})] = ${say(r.Q2)} L/s. This is only ${(r.Q2 / r.Q1).toFixed(2)} times the flow of one pump, because the main loses more head at a larger flow.`,
    `Head: ${v.Hs} + ${v.k}(${g(r.Q2)})² = ${g(r.H2)} m. Power: 9.81(${g(r.Q2 / 1000)})(${g(r.H2)}) = ${say(r.P)} kW. The motors need more, because the pumps lose some.`,
  ],

  refs: ['Hydraulic machines: pumps in parallel, operating point'],

  // Hand-solved: √4000; √8000; 9.81(0.08944)(40).
  reference_instance: { vars: { H0: 50, Hs: 20, a: 0.005, k: 0.0025 }, answers: ['63.2', '89.4', '35.1'] },

  status: 'verified',
  bank_version: null,
};
