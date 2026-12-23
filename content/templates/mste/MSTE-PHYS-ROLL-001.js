// MSTE-PHYS-ROLL-001 — solid ball rolling down a slope: speed at the bottom.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { rollingBall } from '../../../js/models/rollingBall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-PHYS-ROLL-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Solid ball rolling down a slope: speed at the bottom',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
    th: { min: 10, max: 30, step: 1, unit: 'deg' },
  },
  constraints: [
  ],

  stem: 'A solid steel ball starts from rest and rolls without slipping down a plane inclined at {th}° to the horizontal. It rolls {s} m along the plane. The moment of inertia of a solid ball about its center is 2mr²/5. Use g = 9.81 m/s².',

  figure: null,
  model: rollingBall,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the center of the ball at the end of this distance.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutRotation', value: (v, r) => r.slide },
        { name: 'usedDistanceAsDrop', value: (v, r) => Math.sqrt((10 * 9.81 * v.s) / 7) },
        { name: 'usedDisk', value: (v, r) => Math.sqrt((4 * 9.81 * r.h) / 3) },
        { name: 'usedHoop', value: (v, r) => Math.sqrt(9.81 * r.h) },
        { name: 'leftOutRoot', value: (v, r) => (10 * 9.81 * r.h) / 7 },
        { name: 'usedCosine', value: (v, r) => r.v / Math.sqrt(Math.tan((v.th * Math.PI) / 180)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Drop: ${v.s} sin ${v.th}° = ${g(r.h)} m.`,
    `Energy: mgh = mv²/2 + (1/2)(2mr²/5)(v/r)² = 7mv²/10.`,
    `v = √[10(9.81)(${g(r.h)})/7] = ${say(r.v)} m/s.`,
  ],

  refs: ['Conservation of energy for a rolling body'],

  // Hand-solved: h = 1.75; √(24.525) = 4.952.
  reference_instance: { vars: { s: 3.5, th: 30 }, answers: ['4.95'] },

  status: 'verified',
  bank_version: null,
};
