// PSAD-STEEL-SLIP-001 — slip-critical bracket: strength of a bolt, number of bolts, strength left under a pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { slipBolts } from '../../../js/models/slipBolts.js';
import { figBracketBolts } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-SLIP-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Slip-critical bracket: strength of a bolt, number of bolts, strength left under a pull',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    u: { min: 0.3, max: 0.5, step: 0.2, unit: '' },
    T: { min: 91, max: 267, step: 1, unit: 'kN' },
    ns: { min: 1, max: 1, step: 1, unit: 'planes' },
    P: { min: 200, max: 900, step: 10, unit: 'kN' },
    N: { min: 60, max: 400, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the bolt tension is that of a real bolt size, M16 to M27', test: (v) => [91, 142, 176, 205, 267].includes(v.T) },
    { rule: '4 to 12 bolts, not close to a whole number', test: (v) => { let r; try { r = slipBolts(v); } catch { return false; } return r.n >= 4 && r.n <= 12 && r.x % 1 >= 0.1 && r.x % 1 <= 0.92; } },
    { rule: 'the pull takes 10 to 45% of the grip', test: (v) => { let r; try { r = slipBolts(v); } catch { return false; } return r.k >= 0.55 && r.k <= 0.9; } },
  ],

  stem: 'A bracket is bolted to the flange of a column with one slip plane. The connection must not slip. The bolts are in standard holes and are tightened to a minimum pretension of {T} kN each. The friction coefficient of the surfaces is {u}. By NSCP 2015 the design slip strength of a bolt is φμD<sub>u</sub>h<sub>f</sub>T<sub>b</sub>n<sub>s</sub>, with φ = 1.00, D<sub>u</sub> = 1.13 and h<sub>f</sub> = 1.0. The factored force along the flange is {P} kN. Neglect the eccentricity of the forces. The figure does not show all bolts.',

  figure: figBracketBolts,
  model: slipBolts,
  live: null,

  items: [
    {
      ask: 'Determine the design slip strength of one bolt.',
      pick: 'one', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutDu', value: (v, r) => v.u * v.T },
        { name: 'usedShearFactor', value: (v, r) => 0.75 * r.one },
        { name: 'countedTwoPlanes', value: (v, r) => 2 * r.one },
        { name: 'leftOutFriction', value: (v, r) => 1.13 * v.T },
        { name: 'dividedByDu', value: (v, r) => (v.u * v.T) / 1.13 },
        { name: 'usedOversizeFactor', value: (v, r) => 0.85 * r.one },
      ],
    },
    {
      ask: 'How many bolts are needed for this force alone?',
      pick: 'n', unit: 'bolts', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => r.n - 1 },
        { name: 'countedTwoPlanes', value: (v, r) => Math.ceil(v.P / (2 * r.one)) },
        { name: 'usedShearFactor', value: (v, r) => Math.ceil(v.P / (0.75 * r.one)) },
        { name: 'leftOutFriction', value: (v, r) => Math.ceil(v.P / (1.13 * v.T)) },
        { name: 'addedTwoBolts', value: (v, r) => r.n + 2 },
        { name: 'usedServiceFactor', value: (v, r) => Math.ceil((1.5 * v.P) / r.one) },
      ],
      valid: (x) => x >= 1,
    },
    {
      ask: 'With this number of bolts, a factored pull of {N} kN then acts at the same time, away from the column, shared equally by the bolts. The slip strength is reduced by the factor 1 − T<sub>u</sub>/(D<sub>u</sub>T<sub>b</sub>n<sub>b</sub>), where T<sub>u</sub> is the whole pull and n<sub>b</sub> is the number of bolts. Determine the design slip strength of the whole group.',
      pick: 'left', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPull', value: (v, r) => r.all },
        { name: 'subtractedPull', value: (v, r) => Math.abs(r.all - v.N) },
        { name: 'leftOutDuInFactor', value: (v, r) => r.all * (1 - v.N / (v.T * r.n)) },
        { name: 'gaveShareLost', value: (v, r) => r.all * (1 - r.k) },
        { name: 'usedOneBoltFewer', value: (v, r) => (r.left * (r.n - 1)) / r.n },
        { name: 'combinedBySquares', value: (v, r) => Math.sqrt(Math.abs(r.all * r.all - v.N * v.N)) },
        { name: 'squaredFactor', value: (v, r) => r.all * r.k * r.k },
      ],
      valid: (x, v, r) => x > 10 && Math.abs(x - r.left) >= 0.05 * r.left,
    },
  ],

  solution: (v, r) => [
    `One bolt: 1.00(${v.u})(1.13)(1.0)(${v.T})(1) = ${say(r.one)} kN.`,
    `Bolts: ${v.P}/${g(r.one)} = ${g(r.x)}, so ${r.n} bolts.`,
    `Factor for the pull: 1 − ${v.N}/[1.13(${v.T})(${r.n})] = ${g(r.k)}. The pull loosens the grip but does not reduce the tension that was put into the bolts.`,
    `Group: ${r.n}(${g(r.one)})(${g(r.k)}) = ${say(r.left)} kN. ${r.left < v.P ? `This is less than ${v.P} kN, so more bolts are needed when both forces act.` : `This is still enough for ${v.P} kN.`}`,
  ],

  refs: ['NSCP 2015 Sections 510.3.8 and 510.3.9: slip-critical bolts, shear with tension'],

  // Hand-solved: 0.3(1.13)(142) = 48.1; 230/48.138 = 4.78, 5 bolts; 5(48.138)[1 − 200/802.3] = 181.
  reference_instance: { vars: { u: 0.3, T: 142, ns: 1, P: 230, N: 200 }, answers: ['48.1', '5', '181'] },

  status: 'verified',
  bank_version: null,
};
