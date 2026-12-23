// HGE-LEP-COULOMB-001 — rough vertical wall: Coulomb coefficient, active thrust, horizontal part.
// Situation. Original scenario and wording (ROADMAP §3).
import { coulombWall } from '../../../js/models/coulombWall.js';
import { figCoulombWall } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-COULOMB-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.coulomb',
  archetype: 'Rough vertical wall: Coulomb coefficient, active thrust, horizontal part',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 8, step: 0.5, unit: 'm' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    phi: { min: 28, max: 38, step: 1, unit: 'deg' },
    delta: { min: 14, max: 24, step: 1, unit: 'deg' },
  },
  constraints: [
    { rule: 'wall friction from 0.5 to 0.7 of the sand', test: (v) => v.delta >= 0.5 * v.phi && v.delta <= 0.7 * v.phi },
  ],

  stem: 'A retaining wall {H} m high has a vertical back and holds dry sand with a level surface. The sand weighs {g} kN/m³ and has an angle of internal friction of {phi}°. The back of the wall is rough, with an angle of wall friction of {delta}°. Use Coulomb’s theory for the active case.',

  figure: figCoulombWall,
  model: coulombWall,
  live: null,

  items: [
    {
      ask: 'Determine the active earth pressure coefficient.',
      pick: 'Ka', unit: '', sig: 3,
      distractors: [
        { name: 'usedRankine', value: (v, r) => r.rankine },
        { name: 'leftOutCosine', value: (v, r) => r.Ka * Math.cos((v.delta * Math.PI) / 180) },
        { name: 'gavePassiveRankine', value: (v, r) => 1 / r.rankine },
        { name: 'usedAtRest', value: (v, r) => 1 - Math.sin((v.phi * Math.PI) / 180) },
        { name: 'leftOutSquare', value: (v, r) => Math.cos((v.phi * Math.PI) / 180) ** 2 / (Math.cos((v.delta * Math.PI) / 180) * (1 + r.root)) },
      ],
    },
    {
      ask: 'Determine the active thrust on each meter of the wall.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedRankine', value: (v, r) => (r.P * r.rankine) / r.Ka },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.P },
        { name: 'usedAtRest', value: (v, r) => (r.P * (1 - Math.sin((v.phi * Math.PI) / 180))) / r.Ka },
        { name: 'leftOutSquareOfHeight', value: (v, r) => r.P / v.H },
        { name: 'usedFluidPressure', value: (v, r) => 0.5 * v.g * v.H ** 2 },
      ],
    },
    {
      ask: 'Determine the horizontal part of this thrust.',
      pick: 'PH', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWallFriction', value: (v, r) => r.P },
        { name: 'gaveVerticalPart', value: (v, r) => r.P * Math.sin((v.delta * Math.PI) / 180) },
        { name: 'usedSandFriction', value: (v, r) => r.P * Math.cos((v.phi * Math.PI) / 180) },
        { name: 'usedTangent', value: (v, r) => r.P * Math.tan((v.delta * Math.PI) / 180) },
      ],
    },
  ],

  solution: (v, r) => [
    `Vertical back and level fill: K<sub>a</sub> = cos²φ/{cos δ[1 + √(sin(φ + δ)sin φ/cos δ)]²}.`,
    `The root is √(sin ${v.phi + v.delta}° sin ${v.phi}°/cos ${v.delta}°) = ${g(r.root)}. K<sub>a</sub> = cos²${v.phi}°/[cos ${v.delta}°(${g(1 + r.root)})²] = ${say(r.Ka)}.`,
    `Active thrust: 0.5(${g(r.Ka)})(${v.g})(${v.H})² = ${say(r.P)} kN for each meter. It acts at ${v.delta}° below the horizontal toward the wall, since the sand moves down along it.`,
    `Horizontal part: ${g(r.P)} cos ${v.delta}° = ${say(r.PH)} kN.`,
  ],

  refs: ['Coulomb’s active earth pressure theory'],

  // Hand-solved: root = √(0.76604(0.5)/0.93969) = 0.63844; 0.75/(0.93969 × 2.68449) = 0.2973; 0.5(0.2973)(17)(36) = 90.98; × cos 20° = 85.49.
  reference_instance: { vars: { H: 6, g: 17, phi: 30, delta: 20 }, answers: ['0.297', '91.0', '85.5'] },

  status: 'verified',
  bank_version: null,
};
