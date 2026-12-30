// PSAD-STEEL-PLUGWELDS-001 — short lap with side welds and filled holes: strength of the fillet welds, of one plug, of the joint.
// Situation. Original scenario and wording (ROADMAP §3).
import { plugWelds } from '../../../js/models/plugWelds.js';
import { figPlugWelds } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-PLUGWELDS-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Short lap with side welds and filled holes: strength of the fillet welds, of one plug, of the joint',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    l: { min: 120, max: 300, step: 10, unit: 'mm' },
    z: { min: 6, max: 10, step: 1, unit: 'mm' },
    d: { min: 20, max: 28, step: 1, unit: 'mm' },
    k: { min: 2, max: 4, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the holes fit in one row, four diameters apart', test: (v) => 4 * v.d * v.k <= v.l },
  ],

  stem: 'A plate laps over another by {l} mm. There is no room for a longer lap. A {z} mm fillet weld runs along each side of the upper plate over the whole lap. The upper plate also has {k} round holes of {d} mm in the lap, which are filled with weld. The electrodes are E70 (F<sub>EXX</sub> = 482 MPa). The strength of a weld in shear is φ(0.60F<sub>EXX</sub>)A with φ = 0.75, where A is the throat area of a fillet weld or the area of a filled hole. The plates are strong enough, and the sizes and spacings of the welds keep the limits of the code.',

  figure: figPlugWelds,
  model: plugWelds,
  live: null,

  items: [
    {
      ask: 'Determine the design strength of the two fillet welds.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneSide', value: (v, r) => r.F / 2 },
        { name: 'noThroat', value: (v, r) => r.F * Math.SQRT2 },
        { name: 'noPhi', value: (v, r) => r.F / 0.75 },
        { name: 'noShear', value: (v, r) => r.F / 0.6 },
        { name: 'noShearNoThroat', value: (v, r) => (r.F * Math.SQRT2) / 0.6 },
        { name: 'throatTwice', value: (v, r) => r.F * Math.SQRT1_2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the design strength of one plug weld.',
      pick: 'G', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.G / 0.75 },
        { name: 'noShear', value: (v, r) => r.G / 0.6 },
        { name: 'square', value: (v, r) => (4 * r.G) / Math.PI },
        { name: 'throat', value: (v, r) => r.G * Math.SQRT1_2 },
        { name: 'radius', value: (v, r) => 4 * r.G },
        { name: 'half', value: (v, r) => r.G / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G) >= 0.03 * r.G,
    },
    {
      ask: 'Determine the design strength of the whole joint.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'filletsOnly', value: (v, r) => r.F },
        { name: 'onePlug', value: (v, r) => r.F + r.G },
        { name: 'oneFewer', value: (v, r) => r.T - r.G },
        { name: 'oneSide', value: (v, r) => r.F / 2 + v.k * r.G },
        { name: 'noPhi', value: (v, r) => r.T / 0.75 },
        { name: 'oneMore', value: (v, r) => r.T + r.G },
        { name: 'plugsOnly', value: (v, r) => v.k * r.G },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `Throat area: 0.7071(${v.z})(2 × ${v.l}) = ${g(Math.SQRT1_2 * v.z * 2 * v.l)} mm². φR<sub>n</sub> = 0.75(0.60)(482)(${g(Math.SQRT1_2 * v.z * 2 * v.l)})/1000 = ${say(r.F)} kN.`,
    `Area of a hole: π(${v.d})²/4 = ${g((Math.PI * v.d * v.d) / 4)} mm². φR<sub>n</sub> = 0.75(0.60)(482)(${g((Math.PI * v.d * v.d) / 4)})/1000 = ${say(r.G)} kN.`,
    `Welds of both kinds act together, so their strengths are added: ${g(r.F)} + ${v.k}(${g(r.G)}) = ${say(r.T)} kN.`,
  ],

  refs: ['NSCP 2015 Section 510.2: fillet welds and plug welds'],

  // Hand-solved: 200 mm, 8 mm, 24 mm, 2: 490.8; 98.12; 687.0.
  reference_instance: { vars: { l: 200, z: 8, d: 24, k: 2 }, answers: ['491', '98.1', '687'] },

  status: 'verified',
  bank_version: null,
};
