// MSTE-TRANS-SKIDCRASH-001 — speed before a skid that ended in a crash.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { skidSpeed } from '../../../js/models/skidSpeed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-SKIDCRASH-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Speed before a skid that ended in a crash',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    s: { min: 15, max: 55, step: 1, unit: 'm' },
    f: { min: 0.4, max: 0.75, step: 0.05, unit: '' },
    G: { min: 3, max: 8, step: 0.5, unit: '%' },
    V: { min: 25, max: 60, step: 5, unit: 'km/h' },
  },
  constraints: [
    { rule: 'the speed is realistic', test: (v) => { let r; try { r = skidSpeed(v); } catch { return false; } return r.U >= 55 && r.U <= 110; } },
  ],

  stem: 'A car braked with locked wheels on a road that climbs at {G}%. It left skid marks {s} m long and then hit a parked truck. The damage shows that it still moved at {V} km/h when it hit the truck. The friction coefficient between the tires and the road is {f}.',

  figure: null,
  model: skidSpeed,
  live: null,

  items: [
    {
      ask: 'How fast was the car when the skid began?',
      pick: 'U', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'leftOutCrashSpeed', value: (v, r) => r.stop },
        { name: 'addedSpeeds', value: (v, r) => r.stop + v.V },
        { name: 'subtractedCrashSpeed', value: (v, r) => Math.sqrt(r.lost - v.V * v.V) },
        { name: 'usedDownhill', value: (v, r) => Math.sqrt(v.V * v.V + 254 * v.s * (v.f - v.G / 100)) },
        { name: 'usedHalfFactor', value: (v, r) => Math.sqrt(v.V * v.V + r.lost / 2) },
        { name: 'leftOutUnits', value: (v, r) => Math.sqrt(v.V * v.V + r.lost / 12.96) },
        { name: 'doubledFactor', value: (v, r) => Math.sqrt(v.V * v.V + 2 * r.lost) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.05 * r.U,
    },
  ],

  solution: (v, r) => [
    `Braking distance: s = (V<sub>1</sub>² − V<sub>2</sub>²)/[254(f + G)], with the speeds in km/h and G as a decimal, positive uphill. The number 254 is 2(9.81)(3.6²), rounded.`,
    `V<sub>1</sub>² = ${v.V}² + 254(${v.s})(${v.f} + ${v.G / 100}) = ${v.V * v.V} + ${g(r.lost)} = ${g(r.U * r.U)}.`,
    `V<sub>1</sub> = ${say(r.U)} km/h. The speeds do not add up directly. Their squares do, because energy grows with the square of the speed.`,
  ],

  refs: ['Transportation engineering: speed from skid marks'],

  // Hand-solved: 2025 + 254(30)(0.65) = 6978; √6978 = 83.5.
  reference_instance: { vars: { s: 30, f: 0.6, G: 5, V: 45 }, answers: ['83.5'] },

  status: 'verified',
  bank_version: null,
};
