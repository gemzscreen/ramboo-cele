// HGE-HYDRO-THREEBEAMS-001 — gate held by three level beams with equal loads: load, depth of the top beam and of the lowest beam.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeBeamGate } from '../../../js/models/threeBeamGate.js';
import { figThreeBeamGate } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-THREEBEAMS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Gate held by three level beams with equal loads: load, depth of the top beam and of the lowest beam',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 3, max: 7.5, step: 0.1, unit: 'm' },
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'An upright gate {H} m high and {b} m wide holds back water that reaches its top edge. Its plate rests on three horizontal beams, placed so that each of them carries the same load. Each beam is placed at the center of pressure of its own part of the plate. Take water at 9.81 kN/m³.',

  figure: figThreeBeamGate,
  model: threeBeamGate,
  live: null,

  items: [
    {
      ask: 'Determine the load on each beam.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveTotalForce', value: (v, r) => 3 * r.F },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.F },
        { name: 'usedThirdOfHeight', value: (v, r) => r.F / 3 },
        { name: 'leftOutWidth', value: (v, r) => r.F / v.b },
        { name: 'usedHalf', value: (v, r) => 1.5 * r.F },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.F) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * Math.abs(r.F),
    },
    {
      ask: 'How far below the water surface is the highest beam?',
      pick: 'y1', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveEndOfPart', value: (v, r) => r.d1 },
        { name: 'splitHeightEqually', value: (v, r) => (2 * v.H) / 9 },
        { name: 'usedMiddleOfPart', value: (v, r) => r.d1 / 2 },
        { name: 'usedThirdOfHeight', value: (v, r) => v.H / 3 },
        { name: 'gaveSecondBeam', value: (v, r) => r.y2 },
        { name: 'usedMiddleOfEqualParts', value: (v, r) => v.H / 6 },
        { name: 'usedQuarter', value: (v, r) => v.H / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y1) >= 0.05 * Math.abs(r.y1),
    },
    {
      ask: 'How far below the water surface is the lowest beam?',
      pick: 'y3', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedMiddleOfEqualParts', value: (v, r) => (5 * v.H) / 6 },
        { name: 'gaveStartOfPart', value: (v, r) => r.d2 },
        { name: 'gaveSecondBeam', value: (v, r) => r.y2 },
        { name: 'usedCenterOfWhole', value: (v, r) => (2 * v.H) / 3 },
        { name: 'usedTwoThirdsOfPart', value: (v, r) => r.d2 + (2 * (v.H - r.d2)) / 3 },
        { name: 'usedThreeQuarters', value: (v, r) => (3 * v.H) / 4 },
      ],
      valid: (x, v, r) => x > 0 && x < v.H && Math.abs(x - r.y3) >= 0.02 * r.y3,
    },
  ],

  solution: (v, r) => [
    `Total force: ½(9.81)(${v.H})²(${v.b}) = ${g(3 * r.F)} kN. Each beam carries a third: ${say(r.F)} kN.`,
    `The force on the plate down to a depth d grows with d². A third of it lies above d<sub>1</sub> = ${v.H}√(1/3) = ${g(r.d1)} m. This part is a triangle of pressure, so the beam is at 2d<sub>1</sub>/3 = ${say(r.y1)} m.`,
    `Two thirds of it lie above d<sub>2</sub> = ${v.H}√(2/3) = ${g(r.d2)} m. For the lowest part the center of pressure is y = (2/3)(${v.H}³ − ${g(r.d2)}³)/(${v.H}² − ${g(r.d2)}²) = ${say(r.y3)} m.`,
  ],

  refs: ['Hydrostatics: center of pressure on parts of a plane surface'],

  // Hand-solved: 132; 1.73; 4.10.
  reference_instance: { vars: { H: 4.5, b: 4 }, answers: ['132', '1.73', '4.10'] },

  status: 'verified',
  bank_version: null,
};
