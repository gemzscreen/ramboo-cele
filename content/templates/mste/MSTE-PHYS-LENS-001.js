// MSTE-PHYS-LENS-001 — converging lens: distance from a mark to its sharp image on a screen.
// Single item. Original scenario and wording (ROADMAP §3).
import { lensOnBench } from '../../../js/models/lensOnBench.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-LENS-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Converging lens: distance from a mark to its sharp image on a screen',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    f: { min: 10, max: 25, step: 1, unit: 'cm' },
    d: { min: 14, max: 70, step: 1, unit: 'cm' },
  },
  constraints: [
    { rule: 'the image is real and not too far', test: (v) => v.d >= 1.2 * v.f && v.d <= 3.2 * v.f && Math.abs(v.d - 2 * v.f) >= 0.1 * v.f },
  ],

  stem: 'In a test of a surveying instrument, a lighted mark stands {d} cm in front of a thin converging lens with a focal length of {f} cm. A screen on the other side is moved until the image of the mark is sharp.',

  figure: null,
  model: lensOnBench,
  live: null,

  items: [
    {
      ask: 'How far is the screen from the mark?',
      pick: 'D', unit: 'cm', sig: 3,
      distractors: [
        { name: 'fromLens', value: (v, r) => r.i },
        { name: 'usedFourFocal', value: (v, r) => 4 * v.f },
        { name: 'addedFocal', value: (v, r) => v.d + v.f },
        { name: 'usedSumInFormula', value: (v, r) => v.d + (v.f * v.d) / (v.d + v.f) },
        { name: 'subtracted', value: (v, r) => Math.abs(v.d - r.i) },
        { name: 'addedFocalToImage', value: (v, r) => r.i + v.f },
        { name: 'usedTwiceDistance', value: (v, r) => 2 * v.d },
        { name: 'allThree', value: (v, r) => r.D + v.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `Lens equation: 1/${v.f} = 1/${v.d} + 1/i.`,
    `i = ${v.f}(${v.d})/(${v.d} − ${v.f}) = ${g(r.i)} cm behind the lens.`,
    `From the mark to the screen: ${v.d} + ${g(r.i)} = ${say(r.D)} cm. The image is upside down and ${g(r.M)} times as large as the mark.`,
  ],

  refs: ['Physics: thin lenses'],

  // Hand-solved: 30 + 60 = 90.
  reference_instance: { vars: { f: 20, d: 30 }, answers: ['90.0'] },

  status: 'verified',
  bank_version: null,
};
