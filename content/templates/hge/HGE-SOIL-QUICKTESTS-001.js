// HGE-SOIL-QUICKTESTS-001 — quick triaxial tests on saturated clay: undrained strength, axial stress in a third test, highest upright cut.
// Situation. Original scenario and wording (ROADMAP §3).
import { quickTests } from '../../../js/models/quickTests.js';
import { figQuickTests } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-QUICKTESTS-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Quick triaxial tests on saturated clay: undrained strength, axial stress in a third test, highest upright cut',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 50, max: 150, step: 10, unit: 'kPa' },
    q: { min: 40, max: 160, step: 2, unit: 'kPa' },
    t: { min: 160, max: 260, step: 10, unit: 'kPa' },
    r: { min: 40, max: 160, step: 2, unit: 'kPa' },
    p: { min: 270, max: 400, step: 10, unit: 'kPa' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the two tests give nearly the same strength', test: (v) => Math.abs(v.q - v.r) >= 2 && Math.abs(v.q - v.r) <= 0.08 * v.q },
    { rule: 'a cut of a usual size', test: (v) => { let r; try { r = quickTests(v); } catch { return false; } return r.H >= 3 && r.H <= 14; } },
  ],

  stem: 'Samples of a saturated clay are tested in a triaxial cell without any drainage, neither while the cell pressure is applied nor while the axial stress is raised. Sample 1 fails at a cell pressure of {s} kPa when an axial stress of {q} kPa is added. Sample 2 fails at a cell pressure of {t} kPa when {r} kPa is added. The unit weight of the clay is {g} kN/m³. Use the mean of the two tests.',

  figure: figQuickTests,
  model: quickTests,
  live: null,

  items: [
    {
      ask: 'Determine the undrained shear strength of the clay.',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'diameter', value: (v, r) => 2 * r.c },
        { name: 'withCell', value: (v, r) => (v.s + v.q + v.t + v.r) / 4 },
        { name: 'quarter', value: (v, r) => r.c / 2 },
        { name: 'cell', value: (v, r) => (v.s + v.t) / 4 },
        { name: 'oneAndQuarter', value: (v, r) => v.r },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'Sample 3 is tested in the same way at a cell pressure of {p} kPa. What is its total axial stress at failure?',
      pick: 'A', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedOnly', value: (v, r) => 2 * r.c },
        { name: 'oneStrength', value: (v, r) => v.p + r.c },
        { name: 'growsWithCell', value: (v, r) => v.p * (1 + (v.q + v.r) / (v.s + v.t)) },
        { name: 'cellOnly', value: (v, r) => v.p },
        { name: 'fourStrengths', value: (v, r) => v.p + 4 * r.c },
        { name: 'deducted', value: (v, r) => Math.abs(v.p - 2 * r.c) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'How high could an upright cut in this clay stand for a short time in theory, by the earth pressure of Rankine and without cracks?',
      pick: 'H', unit: 'm', sig: 3,
      distractors: [
        { name: 'crackDepth', value: (v, r) => r.H / 2 },
        { name: 'oneStrength', value: (v, r) => r.c / v.g },
        { name: 'diameter', value: (v, r) => 2 * r.H },
        { name: 'threeStrengths', value: (v, r) => (3 * r.c) / v.g },
        { name: 'submerged', value: (v, r) => (4 * r.c) / (v.g - 9.81) },
        { name: 'bearing', value: (v, r) => (5.14 * r.c) / v.g },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
  ],

  solution: (v, r) => [
    `Without drainage the added stress at failure hardly depends on the cell pressure: the pore water takes the whole increase. Mean: (${v.q} + ${v.r})/2 = ${g(2 * r.c)} kPa. The strength is the radius of the circle: ${say(r.c)} kPa.`,
    `The circle keeps its size and only moves: ${v.p} + ${g(2 * r.c)} = ${say(r.A)} kPa.`,
    `The pressure of the clay on the wall is γz − 2s<sub>u</sub>. Its sum over the height is zero at H = 4s<sub>u</sub>/γ = 4(${g(r.c)})/${v.g} = ${say(r.H)} m. Real cuts must be far lower or supported, because cracks open at the top and the clay takes up water with time.`,
  ],

  refs: ['Soil strength: unconsolidated-undrained triaxial test; Rankine'],

  // Hand-solved: 100 with 78, 200 with 82, 300 kPa, 16 kN/m3: 40; 380; 10.
  reference_instance: { vars: { s: 100, q: 78, t: 200, r: 82, p: 300, g: 16 }, answers: ['40.0', '380', '10.0'] },

  status: 'verified',
  bank_version: null,
};
