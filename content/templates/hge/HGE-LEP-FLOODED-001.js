// HGE-LEP-FLOODED-001 — wall with a blocked drain: thrust when drained, when flooded, and with water part way up.
// Situation. Original scenario and wording (ROADMAP §3).
import { floodedWall } from '../../../js/models/floodedWall.js';
import { figFloodedWall } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-FLOODED-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Wall with a blocked drain: thrust when drained, when flooded, and with water part way up',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 9, step: 0.5, unit: 'm' },
    y: { min: 16, max: 18.5, step: 0.5, unit: 'kN/m³' },
    ys: { min: 19, max: 21, step: 0.5, unit: 'kN/m³' },
    q: { min: 28, max: 38, step: 1, unit: '°' },
    z: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the moist sand weighs at least its dry weight', test: (v) => v.y >= (2.65 * (v.ys - 9.81)) / 1.65 },
    { rule: 'the water covers 30 to 70% of the wall', test: (v) => v.z >= 0.3 * v.H && v.z <= 0.7 * v.H },
  ],

  stem: 'A smooth vertical wall {H} m high holds back sand with a level surface. The sand weighs {y} kN/m³ above the water table and {ys} kN/m³ when saturated, and its friction angle is {q}°. In the dry season the drain behind the wall works and there is no water table behind the wall. Later the drain is blocked. Use Rankine active pressure and the same friction angle in all cases, and find the total horizontal force for 1 m of wall. Water weighs 9.81 kN/m³.',

  figure: figFloodedWall,
  model: floodedWall,
  live: null,

  items: [
    {
      ask: 'Determine the force on the wall when the drain works.',
      pick: 'P1', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.P1 },
        { name: 'usedSaturated', value: (v, r) => (r.Ka * v.ys * v.H ** 2) / 2 },
        { name: 'usedAtRest', value: (v, r) => ((1 - Math.sin((v.q * Math.PI) / 180)) * v.y * v.H ** 2) / 2 },
        { name: 'leftOutCoefficient', value: (v, r) => (v.y * v.H ** 2) / 2 },
        { name: 'usedSubmerged', value: (v, r) => r.soil },
        { name: 'usedRootOfCoefficient', value: (v, r) => (Math.sqrt(r.Ka) * v.y * v.H ** 2) / 2 },
      ],
    },
    {
      ask: 'Determine the force when the water behind the wall reaches the ground surface.',
      pick: 'P2', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutSoil', value: (v, r) => r.full },
        { name: 'leftOutBuoyancy', value: (v, r) => (r.Ka * v.ys * v.H ** 2) / 2 + r.full },
        { name: 'usedCoefficientOnWater', value: (v, r) => (r.Ka * v.ys * v.H ** 2) / 2 },
        { name: 'usedMoist', value: (v, r) => r.P1 + r.full },
        { name: 'subtractedSoil', value: (v, r) => r.full - r.soil },
        { name: 'gaveSoilOnly', value: (v, r) => r.soil },
      ],
    },
    {
      ask: 'Determine the force when the water stands {z} m below the ground surface.',
      pick: 'P3', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutBlock', value: (v, r) => r.P3 - r.block },
        { name: 'leftOutWater', value: (v, r) => r.P3 - r.water },
        { name: 'addedDrainedForce', value: (v, r) => r.P1 + r.water },
        { name: 'mixedByHeight', value: (v, r) => (r.P1 * v.z + r.P2 * r.h) / v.H },
        { name: 'swappedHeights', value: (v, r) => (r.Ka * (v.y * r.h ** 2 + 2 * v.y * r.h * v.z + r.yb * v.z ** 2) + 9.81 * v.z ** 2) / 2 },
        { name: 'leftOutUpperPart', value: (v, r) => r.P3 - r.upper },
        { name: 'usedSaturatedBelow', value: (v, r) => r.P3 + (r.Ka * 9.81 * r.h ** 2) / 2 },
        { name: 'gaveFlooded', value: (v, r) => r.P2 },
      ],
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.q}°/2) = ${g(r.Ka)}.`,
    `Drained: P = ½(${g(r.Ka)})(${v.y})(${v.H})² = ${say(r.P1)} kN/m.`,
    `Flooded: the sand pushes with its submerged weight, ${v.ys} − 9.81 = ${g(r.yb)} kN/m³, and the water pushes in full. P = ½(${g(r.Ka)})(${g(r.yb)})(${v.H})² + ½(9.81)(${v.H})² = ${g(r.soil)} + ${g(r.full)} = ${say(r.P2)} kN/m.`,
    `Water ${v.z} m down, so ${g(r.h)} m deep at the wall. Moist sand above it: ½(${g(r.Ka)})(${v.y})(${v.z})² = ${g(r.upper)}.`,
    `Its weight on the lower part: ${g(r.Ka)}(${v.y})(${v.z})(${g(r.h)}) = ${g(r.block)}. Submerged sand: ½(${g(r.Ka)})(${g(r.yb)})(${g(r.h)})² = ${g(r.sub)}. Water: ½(9.81)(${g(r.h)})² = ${g(r.water)}.`,
    `Sum: ${say(r.P3)} kN/m.`,
  ],

  refs: ['Geotechnical engineering: Rankine active pressure with a water table behind the wall'],

  // Hand-solved: (1/3)(17)(36)/2 = 102; 61.14 + 176.58 = 238; 25.5 + 51 + 15.285 + 44.145 = 136.
  reference_instance: { vars: { H: 6, y: 17, ys: 20, q: 30, z: 3 }, answers: ['102', '238', '136'] },

  status: 'verified',
  bank_version: null,
};
