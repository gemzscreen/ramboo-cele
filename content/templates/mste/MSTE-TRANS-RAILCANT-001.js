// MSTE-TRANS-RAILCANT-001 — railway curve: rise of the outer rail.
// Single item. Original scenario and wording (ROADMAP §3).
import { railCant } from '../../../js/models/railCant.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-RAILCANT-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Railway curve: rise of the outer rail',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 60, max: 120, step: 5, unit: 'km/h' },
    R: { min: 300, max: 1200, step: 20, unit: 'm' },
    G: { min: 1120, max: 1500, step: 380, unit: 'mm' },
    D: { min: 40, max: 80, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the rise is 50 to 150 mm and at most a tenth of the spacing', test: (v) => { let r; try { r = railCant(v); } catch { return false; } return r.e >= 50 && r.e <= 150 && r.e <= 0.1 * v.G; } },
  ],

  stem: 'A commuter train takes a curve with a radius of {R} m at {V} km/h. The centers of the two rails are {G} mm apart. The outer rail is raised, but the rise may be {D} mm less than the value that balances the side push completely. Use the small-angle form, in which the rise divided by the rail spacing equals v²/(gR), with g = 9.81 m/s².',

  figure: null,
  model: railCant,
  live: null,

  items: [
    {
      ask: 'Find the least rise of the outer rail.',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'fullBalance', value: (v, r) => r.E },
        { name: 'addedShortage', value: (v, r) => r.E + v.D },
        { name: 'halfBalance', value: (v, r) => r.E / 2 },
        { name: 'shortageOnly', value: (v, r) => v.D },
        { name: 'wrongGravity', value: (v, r) => (v.G * r.v ** 2) / (9.81 * v.R * 2) + v.D },
        { name: 'shortageTwice', value: (v, r) => r.E - 2 * v.D },
        { name: 'halfShortage', value: (v, r) => r.E - v.D / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.04 * r.e,
    },
  ],

  solution: (v, r) => [
    `Speed: ${v.V}/3.6 = ${g(r.v)} m/s.`,
    `Rise for full balance: ${v.G}(${g(r.v)})²/[9.81(${v.R})] = ${g(r.E)} mm.`,
    `Least rise: ${g(r.E)} − ${v.D} = ${say(r.e)} mm. A smaller rise than for full balance suits slower trains that share the track.`,
  ],

  refs: ['Transportation: railway curves, cant and cant deficiency'],

  // Hand-solved: 191.1 - 75.
  reference_instance: { vars: { V: 90, R: 500, G: 1500, D: 75 }, answers: ['116'] },

  status: 'verified',
  bank_version: null,
};
