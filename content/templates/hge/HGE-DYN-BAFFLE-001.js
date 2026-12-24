// HGE-DYN-BAFFLE-001 — hydraulic jump held by concrete blocks: depth without them, force, head lost.
// Situation. Original scenario and wording (ROADMAP §3).
import { baffleBlocks } from '../../../js/models/baffleBlocks.js';
import { figBaffle } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-BAFFLE-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Hydraulic jump held by concrete blocks: depth without them, force, head lost',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q: { min: 2, max: 8, step: 0.1, unit: 'm²/s' },
    y1: { min: 0.25, max: 0.7, step: 0.05, unit: 'm' },
    y2: { min: 1.2, max: 4, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a strong jump', test: (v) => { let r; try { r = baffleBlocks(v); } catch { return false; } return r.F1 >= 4 && r.F1 <= 8; } },
    { rule: 'the blocks replace a part of the depth', test: (v) => { let r; try { r = baffleBlocks(v); } catch { return false; } return v.y2 >= 0.76 * r.ys && v.y2 <= 0.93 * r.ys; } },
  ],

  stem: 'Below a spillway, water {y1} m deep rushes over a level concrete floor with {q} m³/s on each meter of width. The river below is not deep enough for a free jump, so a row of concrete blocks stands on the floor. The jump then forms at the blocks, and the depth after it is {y2} m, the same as in the river. Neglect the friction of the floor. Use γ = 9.81 kN/m³.',

  figure: figBaffle,
  model: baffleBlocks,
  live: null,

  items: [
    {
      ask: 'How deep would the water below have to be for the jump to form without the blocks?',
      pick: 'ys', unit: 'm', sig: 3,
      distractors: [
        { name: 'withBlocks', value: (v, r) => v.y2 },
        { name: 'leftOutOne', value: (v, r) => (v.y1 / 2) * Math.sqrt(1 + 8 * r.F1 * r.F1) },
        { name: 'noHalf', value: (v, r) => 2 * r.ys },
        { name: 'critical', value: (v, r) => Math.cbrt((v.q * v.q) / 9.81) },
        { name: 'froudeTimesDepth', value: (v, r) => r.F1 * v.y1 },
        { name: 'eightNotUsed', value: (v, r) => (v.y1 / 2) * (Math.sqrt(1 + 4 * r.F1 * r.F1) - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ys) >= 0.03 * r.ys,
    },
    {
      ask: 'Determine the horizontal force on the blocks per meter of width.',
      pick: 'F', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'noPressure', value: (v, r) => v.q * (r.V1 - r.V2) },
        { name: 'pressureOnly', value: (v, r) => 4.905 * (v.y2 ** 2 - v.y1 ** 2) },
        { name: 'leftOutVelocityAfter', value: (v, r) => r.F + v.q * r.V2 },
        { name: 'leftOutFirstPressure', value: (v, r) => r.F - 4.905 * v.y1 ** 2 },
        { name: 'pressureNotHalved', value: (v, r) => v.q * (r.V1 - r.V2) - 9.81 * (v.y2 ** 2 - v.y1 ** 2) },
        { name: 'pressureAdded', value: (v, r) => v.q * (r.V1 - r.V2) + 4.905 * (v.y2 ** 2 - v.y1 ** 2) },
        { name: 'missingDepth', value: (v, r) => 4.905 * (r.ys ** 2 - v.y2 ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * r.F,
    },
    {
      ask: 'How much head does the water lose in this jump with the blocks?',
      pick: 'dE', unit: 'm', sig: 3,
      distractors: [
        { name: 'freeJump', value: (v, r) => (r.ys - v.y1) ** 3 / (4 * r.ys * v.y1) },
        { name: 'freeJumpFormula', value: (v, r) => (v.y2 - v.y1) ** 3 / (4 * v.y2 * v.y1) },
        { name: 'velocityHeads', value: (v, r) => (r.V1 ** 2 - r.V2 ** 2) / 19.62 },
        { name: 'leftOutVelocityAfter', value: (v, r) => r.dE + r.V2 ** 2 / 19.62 },
        { name: 'depths', value: (v, r) => v.y2 - v.y1 },
        { name: 'leftOutTwo', value: (v, r) => v.y1 - v.y2 + (r.V1 ** 2 - r.V2 ** 2) / 9.81 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dE) >= 0.03 * r.dE,
    },
  ],

  solution: (v, r) => [
    `V<sub>1</sub> = ${v.q}/${v.y1} = ${g(r.V1)} m/s and F<sub>1</sub> = ${g(r.V1)}/√(9.81 × ${v.y1}) = ${g(r.F1)}. y<sub>2</sub> = (y<sub>1</sub>/2)[√(1 + 8F<sub>1</sub>²) − 1] = ${say(r.ys)} m. The river is only ${v.y2} m deep.`,
    `V<sub>2</sub> = ${v.q}/${v.y2} = ${g(r.V2)} m/s. The pressure and the momentum before the jump are 9.81(${v.y1})²/2 + ${v.q}(${g(r.V1)}) = ${g(r.M1)} kN/m. After it they are 9.81(${v.y2})²/2 + ${v.q}(${g(r.V2)}) = ${g(r.M2)} kN/m. The blocks push back on the water with the difference, and the water pushes on the blocks with the same force: F = ${say(r.F)} kN/m.`,
    `E<sub>1</sub> = ${v.y1} + ${g((r.V1 * r.V1) / 19.62)} = ${g(v.y1 + (r.V1 * r.V1) / 19.62)} m and E<sub>2</sub> = ${v.y2} + ${g((r.V2 * r.V2) / 19.62)} = ${g(v.y2 + (r.V2 * r.V2) / 19.62)} m. The loss is ${say(r.dE)} m. The short formula (y<sub>2</sub> − y<sub>1</sub>)³/(4y<sub>1</sub>y<sub>2</sub>) holds only for a jump without blocks.`,
  ],

  refs: ['Hydraulics: momentum in open channels, stilling basins'],

  // Hand-solved: 4 m^2/s on 0.4 m: 10 m/s, F = 5.048: 0.2(14.3133 - 1) = 2.6627; 40.7848 - 31.0129 = 9.7719; 5.49684 - 2.36849 = 3.1283.
  reference_instance: { vars: { q: 4, y1: 0.4, y2: 2.2 }, answers: ['2.66', '9.77', '3.13'] },

  status: 'verified',
  bank_version: null,
};
