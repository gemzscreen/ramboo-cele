// HGE-FLOW-RIVERSTONES-001 — stones on a river bed: shear stress of the water, smallest stone that stays, depth that moves a given stone.
// Situation. Original scenario and wording (ROADMAP §3).
import { riverStones } from '../../../js/models/riverStones.js';
import { figRiverBed } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-RIVERSTONES-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Stones on a river bed: shear stress of the water, smallest stone that stays, depth that moves a given stone',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y: { min: 1.2, max: 4.5, step: 0.1, unit: 'm' },
    S: { min: 1, max: 8, step: 0.5, unit: 'm/km' },
    G: { min: 2.55, max: 2.75, step: 0.05, unit: '' },
    d: { min: 40, max: 450, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the stone used differs from the smallest one', test: (v) => { let r; try { r = riverStones(v); } catch { return false; } return v.d >= 1.2 * r.dm && v.d <= 2 * r.dm && r.dm >= 25; } },
  ],

  stem: 'A river is very wide compared with its depth of {y} m in a flood. Its bed falls {S} m in each kilometer, and the flow is uniform. The bed near a bridge will be covered with loose stones with a specific gravity of {G}. A stone starts to move when the shear stress on the bed reaches 0.047(G − 1)γd, where γ is the unit weight of water and d is the size of the stone.',

  figure: figRiverBed,
  model: riverStones,
  live: null,

  items: [
    {
      ask: 'Determine the shear stress of the water on the bed.',
      pick: 't', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'bestSectionRadius', value: (v, r) => r.t / 2 },
        { name: 'leftOutGravity', value: (v, r) => 1000 * v.y * (v.S / 1000) },
        { name: 'slopeAsPercent', value: (v, r) => 10 * r.t },
        { name: 'stoneWeight', value: (v, r) => r.t * v.G },
        { name: 'submerged', value: (v, r) => r.t * (v.G - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'What is the smallest stone that stays in place?',
      pick: 'dm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noBuoyancy', value: (v, r) => (v.y * v.S) / (0.047 * v.G) },
        { name: 'onlyWater', value: (v, r) => (v.y * v.S) / 0.047 },
        { name: 'coefficientSix', value: (v, r) => (v.y * v.S) / (0.06 * (v.G - 1)) },
        { name: 'bestSectionRadius', value: (v, r) => r.dm / 2 },
        { name: 'extraG', value: (v, r) => (v.y * v.S * v.G) / (0.047 * (v.G - 1)) },
        { name: 'leftOutCoefficient', value: (v, r) => (v.y * v.S) / (v.G - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dm) >= 0.03 * r.dm,
    },
    {
      ask: 'Stones of {d} mm are used. At what depth of the river would they start to move?',
      pick: 'ym', unit: 'm', sig: 3,
      distractors: [
        { name: 'noBuoyancy', value: (v, r) => (0.047 * v.G * v.d) / v.S },
        { name: 'onlyWater', value: (v, r) => (0.047 * v.d) / v.S },
        { name: 'inverted', value: (v, r) => (v.y * r.dm) / v.d },
        { name: 'sameDepth', value: (v, r) => v.y },
        { name: 'root', value: (v, r) => v.y * Math.sqrt(v.d / r.dm) },
        { name: 'coefficientSix', value: (v, r) => (0.06 * (v.G - 1) * v.d) / v.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ym) >= 0.03 * r.ym,
    },
  ],

  solution: (v, r) => [
    `For a wide river the hydraulic radius is close to the depth. τ = γyS = 9810(${v.y})(${v.S / 1000}) = ${say(r.t)} Pa.`,
    `0.047(${v.G} − 1)(9810)d = ${g(r.t)}, so d = ${g(r.dm / 1000)} m = ${say(r.dm)} mm. In design a larger stone is chosen, since the water near a bridge pier swirls.`,
    `With equal slope the shear stress grows with the depth. γyS = 0.047(G − 1)γd, and γ cancels. y = 0.047(${v.G} − 1)(${v.d / 1000})/${v.S / 1000} = ${say(r.ym)} m.`,
  ],

  refs: ['Hydraulics: tractive force, start of bed movement'],

  // Hand-solved: 9810(2.5)(0.003) = 73.575; 7.5/(0.047 x 1.65) = 96.712; 0.07755(130)/3 = 3.3605.
  reference_instance: { vars: { y: 2.5, S: 3, G: 2.65, d: 130 }, answers: ['73.6', '96.7', '3.36'] },

  status: 'verified',
  bank_version: null,
};
