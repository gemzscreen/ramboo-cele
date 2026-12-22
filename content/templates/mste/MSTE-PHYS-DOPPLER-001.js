// MSTE-PHYS-DOPPLER-001 — pitch of a siren on an approaching vehicle.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { dopplerApproach } from '../../../js/models/dopplerApproach.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-PHYS-DOPPLER-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Doppler effect: frequency heard from an approaching source',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    f: { min: 400, max: 1200, step: 20, unit: 'Hz' },
    u: { min: 60, max: 130, step: 5, unit: 'km/h' },
  },
  constraints: [],

  stem: 'An ambulance drives at {u} km/h straight toward a flagman standing at a road work zone. Its siren sends out a steady tone of {f} Hz. There is no wind and sound travels at 343 m/s.',

  figure: null,
  model: dopplerApproach,
  live: null,

  items: [
    {
      ask: 'What frequency does the flagman hear?',
      pick: 'heard', unit: 'Hz', sig: 3,
      distractors: [
        { name: 'treatedAsMovingAway', value: (v, r) => r.away },
        { name: 'gaveSourceFrequency', value: (v, r) => v.f },
        { name: 'forgotToConvertSpeed', value: (v, r) => (v.f * 343) / (343 - v.u) },
        { name: 'movingAwayAndUnconverted', value: (v, r) => (v.f * 343) / (343 + v.u) },
      ],
    },
  ],

  solution: (v, r) => [
    `Speed of the ambulance: ${v.u}/3.6 = ${g(r.us)} m/s.`,
    'Each wave is sent from a point closer to the flagman than the one before, so the waves are squeezed together.',
    `f′ = f · v/(v − u) = ${v.f}(343)/(343 − ${g(r.us)}) = ${f(r.heard)} Hz.`,
    `After the ambulance passes, the tone drops to ${f(r.away)} Hz.`,
  ],

  refs: ['Physics: Doppler effect, moving source, f′ = f v/(v ∓ u)'],

  // Hand-solved: 90/3.6 = 25; 600(343)/318 = 647.17.
  reference_instance: { vars: { f: 600, u: 90 }, answers: ['647'] },

  status: 'verified',
  bank_version: null,
};
