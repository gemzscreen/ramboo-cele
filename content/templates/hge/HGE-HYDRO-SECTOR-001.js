// HGE-HYDRO-SECTOR-001 — sector gate with its hinge at the water surface: level force, upward force, resultant.
// Situation. Original scenario and wording (ROADMAP §3).
import { sectorGate } from '../../../js/models/sectorGate.js';
import { figSectorGate } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-SECTOR-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Sector gate with its hinge at the water surface: level force, upward force, resultant',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R: { min: 5, max: 10, step: 0.5, unit: 'm' },
    q: { min: 30, max: 60, step: 5, unit: '°' },
    b: { min: 3, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'The face of a sector gate is an arc of {R} m radius about its hinge, and the gate is {b} m wide. The water surface is level with the hinge. The arc starts at the water surface and ends at the sill, where the radius to the hinge makes an angle of {q}° with the horizontal. The water is on the outer side of the arc. Take water at 9.81 kN/m³.',

  figure: figSectorGate,
  model: sectorGate,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal force of the water on the gate.',
      pick: 'Fh', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedRadiusAsDepth', value: (v, r) => (9.81 * v.R * v.R * v.b) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Fh },
        { name: 'usedCosine', value: (v, r) => (9.81 * (v.R * Math.cos((v.q * Math.PI) / 180)) ** 2 * v.b) / 2 },
        { name: 'usedArcLength', value: (v, r) => (9.81 * r.h * v.b * v.R * ((v.q * Math.PI) / 180)) / 2 },
        { name: 'gaveOneMeter', value: (v, r) => r.Fh / v.b },
        { name: 'usedChord', value: (v, r) => 9.81 * r.h * v.b * v.R * Math.sin((v.q * Math.PI) / 360) },
        { name: 'gaveVertical', value: (v, r) => r.Fv },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fh) >= 0.05 * Math.abs(r.Fh),
    },
    {
      ask: 'Determine the vertical force of the water on the gate.',
      pick: 'Fv', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedSector', value: (v, r) => (9.81 * v.b * v.R * v.R * ((v.q * Math.PI) / 180)) / 2 },
        { name: 'usedTriangle', value: (v, r) => (9.81 * v.b * r.h * v.R * Math.cos((v.q * Math.PI) / 180)) / 2 },
        { name: 'usedRectangle', value: (v, r) => 9.81 * v.b * r.h * v.R * (1 - Math.cos((v.q * Math.PI) / 180)) },
        { name: 'usedStraightSlope', value: (v, r) => (9.81 * v.b * r.h * v.R * (1 - Math.cos((v.q * Math.PI) / 180))) / 2 },
        { name: 'leftOutHalfOfSector', value: (v, r) => 2 * r.Fv },
        { name: 'tookWaterBelow', value: (v, r) => 9.81 * v.b * (r.h * v.R * (1 - Math.cos((v.q * Math.PI) / 180)) - r.A) },
        { name: 'gaveHorizontal', value: (v, r) => r.Fh },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fv) >= 0.05 * Math.abs(r.Fv),
    },
    {
      ask: 'Determine the resultant force of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'addedForces', value: (v, r) => r.Fh + r.Fv },
        { name: 'usedStraightChord', value: (v, r) => 9.81 * r.h * v.b * v.R * Math.sin((v.q * Math.PI) / 360) },
        { name: 'usedArcLength', value: (v, r) => (9.81 * r.h * v.b * v.R * ((v.q * Math.PI) / 180)) },
        { name: 'usedRadiusAsDepth', value: (v, r) => (9.81 * v.R * v.R * v.b) / 2 },
        { name: 'usedAverage', value: (v, r) => r.Fh + r.Fv / 2 },
        { name: 'usedUprightPlusHalf', value: (v, r) => 1.5 * r.Fh },
      ],
      valid: (x, v, r) => x > r.Fh * 0.95 && Math.abs(x - r.F) >= 0.04 * r.F,
    },
  ],

  solution: (v, r) => [
    `Depth at the sill: h = ${v.R} sin ${v.q}° = ${g(r.h)} m. The horizontal force acts as on an upright plate: F<sub>h</sub> = 9.81(${g(r.h)}/2)(${g(r.h)} × ${v.b}) = ${say(r.Fh)} kN.`,
    `The arc curves back under the water surface, so the water pushes the gate up with the weight of the water that would fill the space above the arc. Its area is the sector less the triangle: ½(${v.R})²(${g((v.q * Math.PI) / 180)}) − ½(${v.R} cos ${v.q}°)(${g(r.h)}) = ${g(r.A)} m². F<sub>v</sub> = 9.81(${g(r.A)})(${v.b}) = ${say(r.Fv)} kN, upward.`,
    `Resultant: √(${g(r.Fh)}² + ${g(r.Fv)}²) = ${say(r.F)} kN. Every pressure points to the center of the arc, so the resultant passes through the hinge.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: 648.5; 322.9; 724.5.
  reference_instance: { vars: { R: 8, q: 40, b: 5 }, answers: ['649', '323', '724'] },

  status: 'verified',
  bank_version: null,
};
