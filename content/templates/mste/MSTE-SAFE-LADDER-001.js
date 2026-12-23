// MSTE-SAFE-LADDER-001 — length of an extension ladder set at 4 to 1.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ladderLength } from '../../../js/models/ladderLength.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-SAFE-LADDER-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Safe ladder: length needed at a slope of 4 vertical to 1 horizontal',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 2.4, max: 7.2, step: 0.2, unit: 'm' },
    e: { min: 0.9, max: 1.2, step: 0.1, unit: 'm' },
  },
  constraints: [

  ],

  stem: 'An extension ladder gives access to a landing {H} m above level ground. The safety officer wants the foot of the ladder set 1 m out for every 4 m of height, and the top of the ladder {e} m higher than the landing so that workers have a handhold.',

  figure: null,
  model: ladderLength,
  live: null,

  items: [
    {
      ask: 'Determine the length of ladder needed, measured along its rails.',
      pick: 'len', unit: 'm', sig: 3,
      distractors: [
        { name: 'stoppedAtTheLanding', value: (v, r) => (v.H * Math.sqrt(17)) / 4 },
        { name: 'gaveTheVerticalHeight', value: (v, r) => v.H + v.e },
        { name: 'setOneOutForTwoUp', value: (v, r) => ((v.H + v.e) * Math.sqrt(5)) / 2 },
        { name: 'addedTheBaseDistance', value: (v, r) => v.H + v.e + r.base },
        { name: 'subtractedTheHandhold', value: (v, r) => ((v.H - v.e) * Math.sqrt(17)) / 4 },
      ],
    },
  ],

  solution: (v, r) => [
    `The top of the ladder is ${v.H} + ${v.e} = ${g(r.top)} m above the ground.`,
    `At 4 vertical to 1 horizontal, that top is ${g(r.top)}/4 = ${g(r.base)} m out from the foot, measured horizontally.`,
    `Length = √(${g(r.top)}² + ${g(r.base)}²) = ${f(r.len)} m.`,
  ],

  refs: ['Ladder safety: 1 horizontal to 4 vertical', 'Pythagorean theorem'],

  // Hand-solved: top 6.0, base 1.5; sqrt(36 + 2.25) = 6.1847.
  reference_instance: { vars: { H: 5, e: 1 }, answers: ['6.18'] },

  status: 'verified',
  bank_version: null,
};
