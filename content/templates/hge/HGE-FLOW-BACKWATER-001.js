// HGE-FLOW-BACKWATER-001 — backwater above a low dam: specific energy, friction slope, distance by one step.
// Situation. Original scenario and wording (ROADMAP §3).
import { stepCanal } from '../../../js/models/stepCanal.js';
import { figBackwater } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-BACKWATER-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Backwater above a low dam: specific energy, friction slope, distance by one step',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 8, max: 40, step: 1, unit: 'm³/s' },
    b: { min: 4, max: 10, step: 0.5, unit: 'm' },
    n: { min: 0.013, max: 0.025, step: 0.001, unit: '' },
    S: { min: 0.5, max: 2, step: 0.1, unit: 'm per km' },
    y1: { min: 2, max: 4, step: 0.1, unit: 'm' },
    y2: { min: 1.5, max: 3.6, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a step of 10 to 25 percent in depth', test: (v) => v.y1 - v.y2 >= 0.1 * v.y1 && v.y1 - v.y2 <= 0.25 * v.y1 },
    { rule: 'slow flow, deeper than the normal depth', test: (v) => { let r; try { r = stepCanal(v); } catch { return false; } return r.Fr2 <= 0.6 && r.S2 <= 0.75 * v.S && r.Sf >= 0.15 * v.S && r.V2 >= 0.6; } },
  ],

  stem: 'A low dam raises the water in a rectangular canal {b} m wide that carries {Q} m³/s. The bed falls {S} m per kilometer, and Manning\'s n is {n}. The depth is {y1} m at the dam and becomes smaller going upstream. Find how far upstream the depth is {y2} m. Use one step, with the mean of the friction slopes at the two ends.',

  figure: figBackwater,
  model: stepCanal,
  live: null,

  items: [
    {
      ask: 'Determine the specific energy of the flow at the dam.',
      pick: 'E1', unit: 'm', sig: 3,
      distractors: [
        { name: 'depthOnly', value: (v, r) => v.y1 },
        { name: 'leftOutTwo', value: (v, r) => v.y1 + (r.V1 * r.V1) / 9.81 },
        { name: 'otherEnd', value: (v, r) => r.E2 },
        { name: 'noSquare', value: (v, r) => v.y1 + r.V1 / 19.62 },
        { name: 'subtracted', value: (v, r) => v.y1 - (r.V1 * r.V1) / 19.62 },
        { name: 'notDividedByG', value: (v, r) => v.y1 + (r.V1 * r.V1) / 2 },
        { name: 'otherVelocity', value: (v, r) => v.y1 + (r.V2 * r.V2) / 9.81 },
        { name: 'twoG', value: (v, r) => v.y1 + r.V1 / 9.81 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E1) >= 0.01 * r.E1,
    },
    {
      ask: 'Determine the mean friction slope of the reach, in meters per kilometer.',
      pick: 'Sf', unit: 'm/km', sig: 3,
      distractors: [
        { name: 'damOnly', value: (v, r) => r.S1 },
        { name: 'upperOnly', value: (v, r) => r.S2 },
        { name: 'bed', value: (v, r) => v.S },
        { name: 'depthAsRadius', value: (v, r) => (500 * ((v.n * r.V1) / v.y1 ** (2 / 3)) ** 2) + (500 * ((v.n * r.V2) / v.y2 ** (2 / 3)) ** 2) },
        { name: 'difference', value: (v, r) => v.S - r.Sf },
        { name: 'sum', value: (v, r) => r.S1 + r.S2 },
        { name: 'meanWithBed', value: (v, r) => (v.S + r.Sf) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Sf) >= 0.03 * r.Sf,
    },
    {
      ask: 'How far upstream of the dam is the depth {y2} m?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'level', value: (v, r) => (1000 * (v.y1 - v.y2)) / v.S },
        { name: 'noFriction', value: (v, r) => (1000 * (r.E1 - r.E2)) / v.S },
        { name: 'addedSlopes', value: (v, r) => (1000 * (r.E1 - r.E2)) / (v.S + r.Sf) },
        { name: 'depthsOnly', value: (v, r) => (1000 * (v.y1 - v.y2)) / (v.S - r.Sf) },
        { name: 'upperSlopeOnly', value: (v, r) => (1000 * (r.E1 - r.E2)) / (v.S - r.S2) },
        { name: 'damSlopeOnly', value: (v, r) => (1000 * (r.E1 - r.E2)) / (v.S - r.S1) },
        { name: 'frictionOnly', value: (v, r) => (1000 * (r.E1 - r.E2)) / r.Sf },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `V = ${v.Q}/[${v.b}(${v.y1})] = ${g(r.V1)} m/s. E = y + V²/(2g) = ${v.y1} + ${g((r.V1 * r.V1) / 19.62)} = ${say(r.E1)} m.`,
    `S<sub>f</sub> = (nV/R<sup>2/3</sup>)². At the dam R = ${g(v.b * v.y1)}/${g(v.b + 2 * v.y1)} = ${g(r.R1)} m and S<sub>f</sub> = ${g(r.S1)} m/km. At the other end V = ${g(r.V2)} m/s, R = ${g(r.R2)} m and S<sub>f</sub> = ${g(r.S2)} m/km. The mean is ${say(r.Sf)} m/km.`,
    `At a depth of ${v.y2} m, E = ${g(r.E2)} m. Between the two ends the bed falls by Sx, and friction takes S<sub>f</sub>x: x = (E<sub>1</sub> − E<sub>2</sub>)/(S − S<sub>f</sub>) = (${r.E1.toFixed(4)} − ${r.E2.toFixed(4)})/[(${v.S} − ${g(r.Sf)})/1000] = ${say(r.x)} m. A level pool would reach only ${g((1000 * (v.y1 - v.y2)) / v.S)} m.`,
  ],

  refs: ['Hydraulics: gradually varied flow, direct step method'],

  // Hand-solved: 20 m^3/s, 5 m: 1.3333 and 1.6 m/s; 3.09061 and 2.63048; 0.26452 and 0.42777 m/km: 0.34614; 0.46013/0.00065386 = 703.7.
  reference_instance: { vars: { Q: 20, b: 5, n: 0.015, S: 1, y1: 3, y2: 2.5 }, answers: ['3.09', '0.346', '704'] },

  status: 'verified',
  bank_version: null,
};
