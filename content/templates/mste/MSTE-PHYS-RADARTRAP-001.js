// MSTE-PHYS-RADARTRAP-001 — radar beside a road: speed of a car from the change of frequency.
// Single item. Original scenario and wording (ROADMAP §3).
import { radarSpeed } from '../../../js/models/radarSpeed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-RADARTRAP-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Radar beside a road: speed of a car from the change of frequency',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    f: { min: 10, max: 35, step: 0.5, unit: 'GHz' },
    D: { min: 1.2, max: 7, step: 0.1, unit: 'kHz' },
    a: { min: 15, max: 35, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'a speed that is seen on a road', test: (v) => { let r; try { r = radarSpeed(v); } catch { return false; } return r.V >= 45 && r.V <= 130; } },
  ],

  stem: 'A radar beside a road sends waves of {f} GHz toward a car that comes nearer. The beam makes an angle of {a}° with the road. The waves that come back from the car differ by {D} kHz from those sent out. Radar waves travel at 3 × 10⁸ m/s.',

  figure: null,
  model: radarSpeed,
  live: null,

  items: [
    {
      ask: 'How fast is the car?',
      pick: 'V', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'noAngle', value: (v, r) => 3.6 * r.u },
        { name: 'noTwo', value: (v, r) => 2 * r.V },
        { name: 'cosineTimes', value: (v, r) => 3.6 * r.u * Math.cos((v.a * Math.PI) / 180) },
        { name: 'sine', value: (v, r) => (3.6 * r.u) / Math.sin((v.a * Math.PI) / 180) },
        { name: 'metersPerSecond', value: (v, r) => r.V / 3.6 },
        { name: 'half', value: (v, r) => r.V / 2 },
        { name: 'cosineTwice', value: (v, r) => (3.6 * r.u) / Math.cos((v.a * Math.PI) / 180) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `The wave changes twice, once when it meets the moving car and once when the car sends it back: Δf = 2uf/c, where u is the speed along the beam.`,
    `u = ${g(1000 * v.D)}(3 × 10⁸)/[2(${v.f} × 10⁹)] = ${g(r.u)} m/s.`,
    `The speed on the road is u/cos ${v.a}° = ${g(r.V / 3.6)} m/s = ${say(r.V)} km/h. A radar that is not set for its angle reads too little, never too much.`,
  ],

  refs: ['Physics: Doppler effect'],

  // Hand-solved: 24 GHz, 3.2 kHz, 20 degrees: 76.621.
  reference_instance: { vars: { f: 24, D: 3.2, a: 20 }, answers: ['76.6'] },

  status: 'verified',
  bank_version: null,
};
