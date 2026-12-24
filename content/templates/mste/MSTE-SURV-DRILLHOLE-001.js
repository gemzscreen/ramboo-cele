// MSTE-SURV-DRILLHOLE-001 — drill hole from the ground to a point in a tunnel: angle below the horizontal.
// Single item. Original scenario and wording (ROADMAP §3).
import { drillHole } from '../../../js/models/drillHole.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-DRILLHOLE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Drill hole from the ground to a point in a tunnel: angle below the horizontal',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 12, max: 60, step: 1, unit: 'm' },
    N: { min: 12, max: 60, step: 1, unit: 'm' },
    z: { min: 15, max: 60, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the point is not in a corner direction', test: (v) => v.E !== v.N && Math.max(v.E, v.N) <= 3 * Math.min(v.E, v.N) },
    { rule: 'a common angle', test: (v) => { let r; try { r = drillHole(v); } catch { return false; } return r.q >= 18 && r.q <= 65 && Math.abs(r.q - 45) >= 2; } },
  ],

  stem: 'A straight hole for a cable must be drilled from a point on the ground to a point in the roof of a tunnel. From the coordinates of the two points, the tunnel point is {E} m to the east and {N} m to the north of the drill, and it is {z} m lower.',

  figure: null,
  model: drillHole,
  live: null,

  items: [
    {
      ask: 'At what angle below the horizontal must the drill be set?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'eastOnly', value: (v, r) => (Math.atan(v.z / v.E) * 180) / Math.PI },
        { name: 'northOnly', value: (v, r) => (Math.atan(v.z / v.N) * 180) / Math.PI },
        { name: 'fromVertical', value: (v, r) => 90 - r.q },
        { name: 'sumOfSides', value: (v, r) => (Math.atan(v.z / (v.E + v.N)) * 180) / Math.PI },
        { name: 'bearing', value: (v, r) => (Math.atan(v.E / v.N) * 180) / Math.PI },
        { name: 'slopeLength', value: (v, r) => (Math.atan(v.z / r.L) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `The level distance is √(${v.E}² + ${v.N}²) = ${g(r.h)} m.`,
    `tan θ = ${v.z}/${g(r.h)} = ${g(v.z / r.h)}.`,
    `θ = ${say(r.q)}° below the horizontal. The hole is √(${g(r.h)}² + ${v.z}²) = ${g(r.L)} m long.`,
  ],

  refs: ['Surveying: coordinates in three dimensions, setting out'],

  // Hand-solved: 30, 40: 50; 36: tan = 0.72: 35.754.
  reference_instance: { vars: { E: 30, N: 40, z: 36 }, answers: ['35.8'] },

  status: 'verified',
  bank_version: null,
};
