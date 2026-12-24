// HGE-FLOW-CANALBEND-001 — bend of a canal: difference of level across it, height of the outside wall, least radius.
// Situation. Original scenario and wording (ROADMAP §3).
import { canalBend } from '../../../js/models/canalBend.js';
import { figCanalBend } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CANALBEND-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Bend of a canal: difference of level across it, height of the outside wall, least radius',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 3, max: 30, step: 0.5, unit: 'm³/s' },
    b: { min: 2, max: 5, step: 0.5, unit: 'm' },
    y: { min: 1, max: 2.4, step: 0.1, unit: 'm' },
    R: { min: 6, max: 25, step: 1, unit: 'm' },
    F: { min: 0.2, max: 0.5, step: 0.05, unit: 'm' },
    D: { min: 60, max: 200, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'slow flow with a visible rise', test: (v) => { let r; try { r = canalBend(v); } catch { return false; } return r.Fr <= 0.7 && r.d >= 0.08 && r.d <= 0.35 && Math.abs(r.Rm - v.R) >= 0.08 * v.R && r.Rm >= 2 * v.b; } },
    { rule: 'a common bend', test: (v) => v.R >= 2.5 * v.b && v.R <= 6 * v.b },
  ],

  stem: 'A rectangular concrete canal {b} m wide carries {Q} m³/s with a mean depth of {y} m. It goes around a bend with a radius of {R} m to the center line. The flow is subcritical, and the velocity is taken as the same everywhere in the section. Then the difference of the water level between the two sides is V²b/(gR). It is spread evenly, half above and half below the mean level.',

  figure: figCanalBend,
  model: canalBend,
  live: null,

  items: [
    {
      ask: 'How much higher does the water stand at the outside wall than at the inside wall?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'halfOfIt', value: (v, r) => r.d / 2 },
        { name: 'velocityHead', value: (v, r) => (r.V * r.V) / 19.62 },
        { name: 'usedDepth', value: (v, r) => (r.V * r.V * v.y) / (9.81 * v.R) },
        { name: 'insideRadius', value: (v, r) => (r.V * r.V * v.b) / (9.81 * (v.R - v.b / 2)) },
        { name: 'outsideRadius', value: (v, r) => (r.V * r.V * v.b) / (9.81 * (v.R + v.b / 2)) },
        { name: 'leftOutWidth', value: (v, r) => (r.V * r.V) / (9.81 * v.R) },
        { name: 'notSquared', value: (v, r) => (r.V * v.b) / (9.81 * v.R) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'How high must the outside wall be in the bend to leave a freeboard of {F} m above the water?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'wholeRise', value: (v, r) => v.y + r.d + v.F },
        { name: 'noRise', value: (v, r) => v.y + v.F },
        { name: 'noFreeboard', value: (v, r) => v.y + r.d / 2 },
        { name: 'insideWall', value: (v, r) => v.y - r.d / 2 + v.F },
        { name: 'riseAndDepth', value: (v, r) => v.y + r.d },
        { name: 'twiceFreeboard', value: (v, r) => v.y + r.d / 2 + 2 * v.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.015 * r.h,
    },
    {
      ask: 'What is the least radius of the center line if the difference of level may not be more than {D} mm?',
      pick: 'Rm', unit: 'm', sig: 3,
      distractors: [
        { name: 'halfOfIt', value: (v, r) => r.Rm / 2 },
        { name: 'leftOutWidth', value: (v, r) => (1000 * r.V * r.V) / (9.81 * v.D) },
        { name: 'usedDepth', value: (v, r) => (1000 * r.V * r.V * v.y) / (9.81 * v.D) },
        { name: 'onlyHalfCounts', value: (v, r) => 2 * r.Rm },
        { name: 'invertedProportion', value: (v, r) => (v.R * v.D) / (1000 * r.d) },
        { name: 'rootOfRatio', value: (v, r) => v.R * Math.sqrt((1000 * r.d) / v.D) },
        { name: 'squareOfRatio', value: (v, r) => v.R * ((1000 * r.d) / v.D) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Rm) >= 0.03 * r.Rm,
    },
  ],

  solution: (v, r) => [
    `V = ${v.Q}/(${v.b} × ${v.y}) = ${g(r.V)} m/s. d = V²b/(gR) = ${g(r.V)}²(${v.b})/[9.81(${v.R})] = ${say(r.d)} m. The water leans against the outside wall, which pushes it around the bend.`,
    `At the outside wall the water stands ${g(r.d / 2)} m above the mean level. The wall needs ${v.y} + ${g(r.d / 2)} + ${v.F} = ${say(r.h)} m.`,
    `R = V²b/(gd) = ${g(r.V)}²(${v.b})/[9.81(${v.D / 1000})] = ${say(r.Rm)} m.`,
  ],

  refs: ['Hydraulics: flow in channel bends'],

  // Hand-solved: 9 m^3/s in 3 by 1.5: 2 m/s; 12/(9.81 x 9) = 0.13591; 1.5 + 0.06796 + 0.3; 12/(9.81 x 0.1) = 12.23.
  reference_instance: { vars: { Q: 9, b: 3, y: 1.5, R: 9, F: 0.3, D: 100 }, answers: ['0.136', '1.87', '12.2'] },

  status: 'verified',
  bank_version: null,
};
