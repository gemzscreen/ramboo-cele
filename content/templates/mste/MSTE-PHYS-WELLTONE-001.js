// MSTE-PHYS-WELLTONE-001 — steel casing that sounds loud at certain tones: depth of the water in it.
// Single item. Original scenario and wording (ROADMAP §3).
import { wellTone } from '../../../js/models/wellTone.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-WELLTONE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Steel casing that sounds loud at certain tones: depth of the water in it',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 15, max: 38, step: 1, unit: '°C' },
    d: { min: 5, max: 60, step: 1, unit: 'Hz' },
  },
  constraints: [
  ],

  stem: 'A loudspeaker stands above the open top of a deep steel casing with water at its bottom. While the frequency is raised slowly, the casing sounds loud again and again, each time after a rise of {d} Hz. The air in the casing is at {T}°C, and the speed of sound in m/s is 331 + 0.6 times the temperature in °C.',

  figure: null,
  model: wellTone,
  live: null,

  items: [
    {
      ask: 'How deep is the water surface below the top? Neglect the end correction.',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'quarterWave', value: (v, r) => r.c / (4 * v.d) },
        { name: 'wholeWave', value: (v, r) => r.c / v.d },
        { name: 'coldAir', value: (v, r) => 331 / (2 * v.d) },
        { name: 'threeQuarters', value: (v, r) => (3 * r.c) / (4 * v.d) },
        { name: 'echoTwice', value: (v, r) => (2 * r.c) / v.d },
        { name: 'eighth', value: (v, r) => r.c / (8 * v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `Speed of sound: 331 + 0.6(${v.T}) = ${g(r.c)} m/s.`,
    `A tube that is open at the top and closed at the bottom sounds loud when its length is 1/4, 3/4, 5/4, … of the wavelength: f = c/(4L), 3c/(4L), 5c/(4L), … From one to the next, the frequency rises by c/(2L).`,
    `L = c/(2Δf) = ${g(r.c)}/[2(${v.d})] = ${say(r.L)} m.`,
  ],

  refs: ['Physics: standing waves in a tube closed at one end'],

  // Hand-solved: 349/24 = 14.5417.
  reference_instance: { vars: { T: 30, d: 12 }, answers: ['14.5'] },

  status: 'verified',
  bank_version: null,
};
