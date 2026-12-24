// HGE-HYDRO-WINDOW-001 — half-sphere window that bulges into an aquarium: level force, upward force, direction of the resultant.
// Situation. Original scenario and wording (ROADMAP §3).
import { bubbleWindow } from '../../../js/models/bubbleWindow.js';
import { figBubbleWindow } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-WINDOW-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Half-sphere window that bulges into an aquarium: level force, upward force, direction of the resultant',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.8, max: 2.4, step: 0.1, unit: 'm' },
    h: { min: 1.2, max: 6, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the window is under water', test: (v) => v.h >= 0.5 * v.D + 0.3 && v.h <= 3 * v.D },
  ],

  stem: 'The upright wall of a sea-water aquarium has a round opening {D} m in diameter. A clear half-sphere of the same diameter covers it and bulges into the water, so that a visitor can put the head inside. The center of the opening is {h} m below the water surface. Sea water weighs 10.05 kN/m³. The other side is open to the air.',

  figure: figBubbleWindow,
  model: bubbleWindow,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal force of the water on the window.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedTop', value: (v, r) => 10.05 * (v.h - v.D / 2) * Math.PI * (v.D / 2) ** 2 },
        { name: 'usedBottom', value: (v, r) => 10.05 * (v.h + v.D / 2) * Math.PI * (v.D / 2) ** 2 },
        { name: 'halfSphereArea', value: (v, r) => 2 * r.H },
        { name: 'freshWater', value: (v, r) => (9.81 * r.H) / 10.05 },
        { name: 'squareArea', value: (v, r) => 10.05 * v.h * v.D * v.D },
        { name: 'usedDiameter', value: (v, r) => 4 * r.H },
        { name: 'halfOfIt', value: (v, r) => r.H / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.02 * r.H,
    },
    {
      ask: 'Determine the vertical force of the water on the window.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholeSphere', value: (v, r) => 2 * r.U },
        { name: 'cylinder', value: (v, r) => (10.05 * Math.PI * v.D ** 3) / 8 },
        { name: 'cone', value: (v, r) => r.U / 2 },
        { name: 'usedDiameter', value: (v, r) => 8 * r.U },
        { name: 'halfCylinder', value: (v, r) => (10.05 * Math.PI * v.D ** 3) / 16 },
        { name: 'upperHalfOnly', value: (v, r) => (r.H - r.U) / 2 },
        { name: 'lowerHalfOnly', value: (v, r) => (r.H + r.U) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'At what angle from the horizontal does the resultant force of the water act?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'fromVertical', value: (v, r) => 90 - r.q },
        { name: 'usedSine', value: (v, r) => (Math.asin(r.U / r.H) * 180) / Math.PI },
        { name: 'wholeSphere', value: (v, r) => (Math.atan((2 * r.U) / r.H) * 180) / Math.PI },
        { name: 'radiusOverDepth', value: (v, r) => (Math.atan(v.D / (2 * v.h)) * 180) / Math.PI },
        { name: 'halfRadius', value: (v, r) => (Math.atan(v.D / (4 * v.h)) * 180) / Math.PI },
        { name: 'cone', value: (v, r) => (Math.atan(r.U / (2 * r.H)) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `The horizontal force equals the force on the flat opening: H = γhA = 10.05(${v.h})(π)(${v.D})²/4 = ${say(r.H)} kN. The shape of the bulge does not change it.`,
    `The water pushes up on the lower half of the bulge more than it pushes down on the upper half. The difference is the weight of the sea water that the half-sphere displaces: 10.05(π)(${v.D})³/12 = ${say(r.U)} kN, upward.`,
    `tan θ = ${g(r.U)}/${g(r.H)} = ${g(r.U / r.H)}, so θ = ${say(r.q)}°. Every pressure on a sphere points to its center, so the resultant passes through the center of the opening.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: D 1.2, h 2: 10.05(2)(1.13097) = 22.733; 10.05 pi(1.728)/12 = 4.5465; tan = 0.2.
  reference_instance: { vars: { D: 1.2, h: 2 }, answers: ['22.7', '4.55', '11.3'] },

  status: 'verified',
  bank_version: null,
};
