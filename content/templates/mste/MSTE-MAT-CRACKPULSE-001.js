// MSTE-MAT-CRACKPULSE-001 — crack in concrete measured with an ultrasonic pulse: depth.
// Single item. Original scenario and wording (ROADMAP §3).
import { crackPulse } from '../../../js/models/crackPulse.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-CRACKPULSE-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Crack in concrete measured with an ultrasonic pulse: depth',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x: { min: 80, max: 200, step: 10, unit: 'mm' },
    tc: { min: 45, max: 140, step: 1, unit: 'µs' },
    ts: { min: 35, max: 105, step: 1, unit: 'µs' },
  },
  constraints: [
    { rule: 'the pulse runs at 3.6 to 4.6 km/s', test: (v) => { let r; try { r = crackPulse(v); } catch { return false; } return r.v >= 3.6 && r.v <= 4.6; } },
    { rule: 'a crack of 30 to 250 mm', test: (v) => { let r; try { r = crackPulse(v); } catch { return false; } return r.h >= 30 && r.h <= 250 && r.h >= 0.35 * v.x && r.h <= 1.6 * v.x && Math.abs(r.h - v.x) >= 0.05 * v.x; } },
  ],

  stem: 'A crack runs straight down from the surface of a concrete beam. Two probes stand on the surface, one on each side, each {x} mm from the crack. A sound pulse goes around the tip of the crack and needs {tc} µs from one probe to the other. On sound concrete, with the probes at the same distance from each other, it needs {ts} µs. The crack is dry, and no bars are near.',

  figure: null,
  model: crackPulse,
  live: null,

  items: [
    {
      ask: 'How deep is the crack?',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'extraPath', value: (v, r) => v.x * (v.tc / v.ts - 1) },
        { name: 'noOne', value: (v, r) => (v.x * v.tc) / v.ts },
        { name: 'fullDistance', value: (v, r) => 2 * r.h },
        { name: 'halfDistance', value: (v, r) => r.h / 2 },
        { name: 'noRoot', value: (v, r) => v.x * ((v.tc / v.ts) ** 2 - 1) },
        { name: 'ratioRoot', value: (v, r) => v.x * Math.sqrt(v.tc / v.ts - 1) },
        { name: 'timeDifference', value: (v, r) => v.x * Math.sqrt(1 - (v.ts / v.tc) ** 2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `In sound concrete the pulse runs 2x = ${2 * v.x} mm in ${v.ts} µs, at ${g(r.v)} km/s.`,
    `Across the crack it runs down to the tip and up again: 2√(x² + h²) = ${g(r.v)}(${v.tc}) = ${g(r.v * v.tc)} mm.`,
    `So h = x√[(t<sub>c</sub>/t<sub>s</sub>)² − 1] = ${v.x}√[(${v.tc}/${v.ts})² − 1] = ${say(r.h)} mm. Water or dirt in the crack would let the pulse pass and make the crack look shallower.`,
  ],

  refs: ['Construction materials: ultrasonic pulse test of concrete'],

  // Hand-solved: 100 sqrt(1.5^2 - 1) = 111.80.
  reference_instance: { vars: { x: 100, tc: 75, ts: 50 }, answers: ['112'] },

  status: 'verified',
  bank_version: null,
};
