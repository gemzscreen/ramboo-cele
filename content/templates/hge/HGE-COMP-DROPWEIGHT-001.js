// HGE-COMP-DROPWEIGHT-001 — loose sand packed by a falling weight: height of the fall, energy on each square metre, lowering of the ground.
// Situation. Original scenario and wording (ROADMAP §3).
import { dropWeight } from '../../../js/models/dropWeight.js';
import { figDropWeight } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-DROPWEIGHT-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.field-compaction',
  archetype: 'Loose sand packed by a falling weight: height of the fall, energy on each square metre, lowering of the ground',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 8, max: 20, step: 1, unit: 't' },
    z: { min: 4, max: 9, step: 0.5, unit: 'm' },
    n: { min: 0.4, max: 0.6, step: 0.05, unit: '' },
    s: { min: 3, max: 6, step: 0.5, unit: 'm' },
    N: { min: 5, max: 14, step: 1, unit: 'drops' },
    G: { min: 2, max: 12, step: 0.5, unit: 'm³' },
  },
  constraints: [
    { rule: 'a height that a crane can reach', test: (v) => { let r; try { r = dropWeight(v); } catch { return false; } return r.h >= 8 && r.h <= 25; } },
    { rule: 'a common energy', test: (v) => { let r; try { r = dropWeight(v); } catch { return false; } return r.E >= 120 * v.z && r.E <= 360 * v.z; } },
    { rule: 'a common lowering', test: (v) => { let r; try { r = dropWeight(v); } catch { return false; } return r.S >= 0.03 * 1000 * v.z && r.S <= 0.11 * 1000 * v.z; } },
  ],

  stem: 'A crane lifts a steel weight of {W} t and lets it fall freely on loose sand to make it denser. The sand is improved to a depth of n√(Wh) in metres, with W in tonnes and the height of the fall h in metres. For this sand n is {n}. The points that are struck form a square pattern, {s} m apart.',

  figure: figDropWeight,
  model: dropWeight,
  live: null,

  items: [
    {
      ask: 'From what height must the weight fall, to improve the sand to a depth of {z} m?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'factorNotSquared', value: (v, r) => (v.z * v.z) / (v.n * v.W) },
        { name: 'factorLeftOut', value: (v, r) => (v.z * v.z) / v.W },
        { name: 'timesFactor', value: (v, r) => (v.z * v.z * v.n) / v.W },
        { name: 'halfHeight', value: (v, r) => r.h / 2 },
        { name: 'oneAndHalf', value: (v, r) => 1.5 * r.h },
        { name: 'rootKept', value: (v, r) => v.z / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'Each point gets {N} drops from this height. How much energy is given to each square metre of the ground?',
      pick: 'E', unit: 'kJ/m²', sig: 3,
      distractors: [
        { name: 'oneDrop', value: (v, r) => r.E / v.N },
        { name: 'spacingNotSquared', value: (v, r) => r.E * v.s },
        { name: 'circle', value: (v, r) => (4 * r.E) / Math.PI },
        { name: 'twoPasses', value: (v, r) => 2 * r.E },
        { name: 'triangle', value: (v, r) => r.E / 0.866 },
        { name: 'halfSquare', value: (v, r) => r.E / 2 },
        { name: 'perCubicMetre', value: (v, r) => r.E / v.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
    {
      ask: 'After the drops, each hole holds {G} m³, measured up to the ground beside it. The ground is then levelled by pushing sand from between the holes into them, with none brought in. How much lower is the level ground than before the drops? Take the ground between the holes as still at its old level.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'spacingNotSquared', value: (v, r) => (1000 * v.G) / v.s },
        { name: 'circle', value: (v, r) => (4 * r.S) / Math.PI },
        { name: 'twoHoles', value: (v, r) => 2 * r.S },
        { name: 'halfHole', value: (v, r) => r.S / 2 },
        { name: 'triangle', value: (v, r) => r.S / 0.866 },
        { name: 'triangleBig', value: (v, r) => r.S * 1.5 },
        { name: 'oneThird', value: (v, r) => r.S / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `√(Wh) = ${v.z}/${v.n} = ${g(v.z / v.n)}, so Wh = ${g((v.z / v.n) ** 2)} and h = ${g((v.z / v.n) ** 2)}/${v.W} = ${say(r.h)} m.`,
    `One drop: ${v.W}(9.81)(${g(r.h)}) = ${g(v.W * 9.81 * r.h)} kJ. Each point stands for ${v.s}(${v.s}) = ${g(v.s * v.s)} m² of ground. E = ${v.N}(${g(v.W * 9.81 * r.h)})/${g(v.s * v.s)} = ${say(r.E)} kJ/m².`,
    `The holes hold ${v.G} m³ for each ${g(v.s * v.s)} m² of ground. Spread over it, that is ${v.G}/${g(v.s * v.s)} = ${g(r.S / 1000)} m = ${say(r.S)} mm. On average the upper ${v.z} m is now about ${formatSig(r.S / 10 / v.z, 2)}% thinner, so the sand is denser.`,
  ],

  refs: ['Ground improvement: dynamic compaction'],

  // Hand-solved: 14 squared = 196, /12 = 16.33333; 12(9.81)(196)/25 = 922.9248; 8/25 = 0.32.
  reference_instance: { vars: { W: 12, z: 7, n: 0.5, s: 5, N: 12, G: 8 }, answers: ['16.3', '923', '320'] },

  status: 'verified',
  bank_version: null,
};
