// MSTE-PHYS-UNDERWATER-001 — lamp under water: bright circle on the surface.
// Single item. Original scenario and wording (ROADMAP §3).
import { lampUnderWater } from '../../../js/models/lampUnderWater.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-UNDERWATER-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Lamp under water: bright circle on the surface',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 1, max: 6, step: 0.1, unit: 'm' },
    n: { min: 1.33, max: 1.34, step: 0.01, unit: '' },
  },
  constraints: [
  ],

  stem: 'A small lamp for night divers hangs {h} m below the calm surface of a deep reservoir and shines in all directions. The refractive index of the water is {n}. Seen from above, light comes out of the water only inside a circle.',

  figure: null,
  model: lampUnderWater,
  live: null,

  items: [
    {
      ask: 'What is the diameter of this circle?',
      pick: 'D', unit: 'm', sig: 3,
      distractors: [
        { name: 'radiusOnly', value: (v, r) => r.r },
        { name: 'usedIndex', value: (v, r) => 2 * v.h * v.n },
        { name: 'dividedByIndex', value: (v, r) => (2 * v.h) / v.n },
        { name: 'fortyFive', value: (v, r) => 2 * v.h },
        { name: 'sineForTangent', value: (v, r) => (4 * v.h) / v.n },
        { name: 'rootOfIndex', value: (v, r) => 2 * v.h * Math.sqrt(v.n * v.n - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `Light that meets the surface at more than the critical angle from the vertical is totally reflected. At the limit the ray outside runs along the surface: sin θ = 1/${v.n}, so θ = ${g(r.a)}° from the vertical.`,
    `Radius: ${v.h} tan ${g(r.a)}° = ${g(r.r)} m. Diameter: ${say(r.D)} m.`,
  ],

  refs: ['Physics: refraction, total reflection'],

  // Hand-solved: 2(3)/sqrt(1.33^2 - 1).
  reference_instance: { vars: { h: 3, n: 1.33 }, answers: ['6.84'] },

  status: 'verified',
  bank_version: null,
};
