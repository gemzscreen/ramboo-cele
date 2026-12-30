// MSTE-SAFE-ROLLINGTOWER-001 — mobile scaffold with a push at its platform: least width of the base.
// Single item. Original scenario and wording (ROADMAP §3).
import { rollingTower } from '../../../js/models/rollingTower.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-ROLLINGTOWER-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Mobile scaffold with a push at its platform: least width of the base',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    G: { min: 3, max: 8, step: 0.2, unit: 'kN' },
    F: { min: 250, max: 500, step: 25, unit: 'N' },
    H: { min: 3, max: 8, step: 0.5, unit: 'm' },
    n: { min: 1.5, max: 2.5, step: 0.25, unit: '' },
  },
  constraints: [
    { rule: 'the width of a real tower', test: (v) => { let r; try { r = rollingTower(v); } catch { return false; } return r.b >= 1 && r.b <= 2.8; } },
  ],

  stem: 'A scaffold tower on lockable wheels weighs {G} kN with the worker and the tools on it. The weight acts midway between the wheels. The worker drills into a wall, and the drill pushes the worker and the tower away from the wall with a level force of {F} N, {H} m above the floor. The wheels are locked and do not slide. The tower should have a safety factor of {n} against tipping about its outer wheels.',

  figure: null,
  model: rollingTower,
  live: null,

  items: [
    {
      ask: 'What is the least distance between the wheels, measured at right angles to the wall?',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'fullWidthArm', value: (v, r) => r.b / 2 },
        { name: 'noSafety', value: (v, r) => r.b / v.n },
        { name: 'safetyLeftWithHalf', value: (v, r) => r.b / 2 / v.n },
        { name: 'safetySquared', value: (v, r) => r.b * v.n },
        { name: 'marginHalved', value: (v, r) => (r.b * (1 + v.n)) / (2 * v.n) },
        { name: 'weightHalved', value: (v, r) => 2 * r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
  ],

  solution: (v, r) => [
    `The push tips the tower with a moment of ${v.F}(${v.H})/1000 = ${g(r.Mo)} kN·m about the outer wheels. The weight holds it back with ${v.G}(b/2).`,
    `${v.G}b/2 = ${v.n}(${g(r.Mo)}) gives b = ${say(r.b)} m. If the tower is too narrow, outriggers on the side away from the wall widen the base. Nobody should stay on the tower while it is moved.`,
  ],

  refs: ['Construction safety: stability of mobile scaffolds'],

  // Hand-solved: 5 kN, 400 N at 5 m, 2: 2 kN m: 8/5 = 1.6.
  reference_instance: { vars: { G: 5, F: 400, H: 5, n: 2 }, answers: ['1.60'] },

  status: 'verified',
  bank_version: null,
};
