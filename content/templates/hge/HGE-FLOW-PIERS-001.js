// HGE-FLOW-PIERS-001 — canal that narrows between bridge walls: specific energy, narrowest passage, depth in the passage.
// Situation. Original scenario and wording (ROADMAP §3).
import { narrowPassage } from '../../../js/models/narrowPassage.js';
import { figNarrowPassage } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-PIERS-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Canal that narrows between bridge walls: specific energy, narrowest passage, depth in the passage',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 12, max: 40, step: 1, unit: 'm³/s' },
    B: { min: 8, max: 14, step: 0.5, unit: 'm' },
    b: { min: 5, max: 10, step: 0.5, unit: 'm' },
    y: { min: 1.6, max: 2.8, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the passage is clearly narrower but does not choke', test: (v) => { let r; try { r = narrowPassage(v); } catch { return false; } return v.b >= 1.12 * r.bm && v.b <= 0.75 * v.B; } },
    { rule: 'the water drops at least 80 mm', test: (v) => { let r; try { r = narrowPassage(v); } catch { return false; } return v.y - r.y2 >= 0.08; } },
  ],

  stem: 'A level rectangular canal {B} m wide carries {Q} m³/s at a depth of {y} m. At a bridge, smooth curved walls narrow it to {b} m. Leave out all losses.',

  figure: figNarrowPassage,
  model: narrowPassage,
  live: null,

  items: [
    {
      ask: 'Determine the specific energy of the flow before the bridge.',
      pick: 'E', unit: 'm', sig: 3,
      distractors: [
        { name: 'depthOnly', value: (v, r) => v.y },
        { name: 'leftOutTwo', value: (v, r) => v.y + (2 * r.V * r.V) / 19.62 },
        { name: 'usedPassage', value: (v, r) => v.y + (v.Q / (v.b * v.y)) ** 2 / 19.62 },
        { name: 'headOnly', value: (v, r) => (r.V * r.V) / 19.62 },
        { name: 'subtracted', value: (v, r) => v.y - (r.V * r.V) / 19.62 },
        { name: 'speedAdded', value: (v, r) => v.y + r.V / 19.62 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.012,
    },
    {
      ask: 'What is the narrowest passage that would not raise the water before the bridge?',
      pick: 'bm', unit: 'm', sig: 3,
      distractors: [
        { name: 'depthAsCritical', value: (v, r) => v.Q / Math.sqrt(9.81 * v.y ** 3) },
        { name: 'energyAsCritical', value: (v, r) => v.Q / Math.sqrt(9.81 * r.E ** 3) },
        { name: 'criticalOfCanal', value: (v, r) => v.Q / (v.y * Math.sqrt(9.81 * v.y)) / 0.8 },
        { name: 'twoThirdsWidth', value: (v, r) => (2 * v.B) / 3 },
        { name: 'halfDepth', value: (v, r) => v.Q / Math.sqrt(9.81 * (r.E / 2) ** 3) },
        { name: 'speedKept', value: (v, r) => (v.B * r.bm) / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.bm) >= 0.03 * r.bm,
    },
    {
      ask: 'Determine the depth of the water in the passage of {b} m.',
      pick: 'y2', unit: 'm', sig: 3,
      distractors: [
        { name: 'sameDepth', value: (v, r) => v.y },
        { name: 'criticalDepth', value: (v, r) => (2 * r.E) / 3 },
        { name: 'criticalInPassage', value: (v, r) => Math.cbrt((v.Q / v.b) ** 2 / 9.81) },
        { name: 'risesInstead', value: (v, r) => 2 * v.y - r.y2 },
        { name: 'byWidth', value: (v, r) => (v.y * v.B) / v.b },
        { name: 'firstStep', value: (v, r) => r.E - (v.Q / (v.b * v.y)) ** 2 / 19.62 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y2) >= 0.02 * r.y2,
    },
  ],

  solution: (v, r) => [
    `V = ${v.Q}/[${v.B}(${v.y})] = ${g(r.V)} m/s. E = ${v.y} + ${g(r.V)}²/[2(9.81)] = ${say(r.E)} m.`,
    `In the narrowest passage the flow is critical and y<sub>c</sub> = (2/3)(${g(r.E)}) = ${g((2 * r.E) / 3)} m. The flow for each meter of width is then √(9.81 × ${g((2 * r.E) / 3)}³) = ${g(v.Q / r.bm)} m²/s, so b = ${v.Q}/${g(v.Q / r.bm)} = ${say(r.bm)} m.`,
    `The passage of ${v.b} m is wider than ${g(r.bm)} m, so it does not raise the water before the bridge. The energy stays the same: y + [${v.Q}/(${v.b}y)]²/[2(9.81)] = ${g(r.E)}. The larger root, which belongs to slow flow, is y = ${say(r.y2)} m. The water is lower between the walls, not higher, because it moves faster there.`,
  ],

  refs: ['Open channels: specific energy, contraction'],

  // Hand-solved: 2.11; 4.58; root.
  reference_instance: { vars: { Q: 24, B: 8, b: 6, y: 2 }, answers: ['2.11', '4.58', '1.89'] },

  status: 'verified',
  bank_version: null,
};
