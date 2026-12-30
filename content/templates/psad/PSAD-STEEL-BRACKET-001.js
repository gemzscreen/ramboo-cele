// PSAD-STEEL-BRACKET-001 — bracket on six bolts with an eccentric load: elastic method.
// Situation. Original scenario and wording (ROADMAP §3).
import { eccentricBolts } from '../../../js/models/eccentricBolts.js';
import { figBoltedBracket } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BRACKET-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Bracket on six bolts with an eccentric load: elastic method',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 60, max: 200, step: 5, unit: 'kN' },
    e: { min: 120, max: 300, step: 10, unit: 'mm' },
    g: { min: 100, max: 180, step: 10, unit: 'mm' },
    p: { min: 70, max: 100, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the load is outside the bolts', test: (v) => v.e >= v.g / 2 + 50 },
    { rule: 'resultant on a bolt from 20 to 120 kN', test: (v) => { let r; try { r = eccentricBolts(v); } catch { return false; } return r.R >= 20 && r.R <= 120; } },
  ],

  stem: 'A steel bracket is bolted to the flange of a column with six equal bolts in two vertical lines of three. The lines are {g} mm apart, and the bolts in each line are {p} mm apart. The bracket carries a vertical factored load of {P} kN, in the plane of the bolts, at {e} mm to the right of the center of the bolt group. Use the elastic method.',

  figure: figBoltedBracket,
  model: eccentricBolts,
  live: null,

  items: [
    {
      ask: 'Determine the sum of the squares of the distances of the bolts from the center of the group.',
      pick: 'J', unit: '×10³ mm²', sig: 3,
      distractors: [
        { name: 'usedOnlyVertical', value: (v, r) => (4 * v.p ** 2) / 1000 },
        { name: 'usedOnlyHorizontal', value: (v, r) => (6 * (v.g / 2) ** 2) / 1000 },
        { name: 'usedFullGage', value: (v, r) => (6 * v.g ** 2 + 4 * v.p ** 2) / 1000 },
        { name: 'countedSixInVertical', value: (v, r) => (6 * (v.g / 2) ** 2 + 6 * v.p ** 2) / 1000 },
        { name: 'countedTwoInVertical', value: (v, r) => (6 * (v.g / 2) ** 2 + 2 * v.p ** 2) / 1000 },
      ],
    },
    {
      ask: 'Determine the horizontal force on the most loaded bolt.',
      pick: 'fx', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveVerticalPart', value: (v, r) => r.fy },
        { name: 'usedFullHeight', value: (v, r) => 2 * r.fx },
        { name: 'gaveWholeTurningForce', value: (v, r) => r.turn },
        { name: 'gaveDirectShare', value: (v, r) => r.direct },
        { name: 'dividedMomentByBolts', value: (v, r) => r.M / (6 * v.p) },
      ],
    },
    {
      ask: 'Determine the resultant force on the most loaded bolt.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutDirectShare', value: (v, r) => r.turn },
        { name: 'addedAllParts', value: (v, r) => r.fx + r.fy + r.direct },
        { name: 'subtractedDirectShare', value: (v, r) => Math.hypot(r.fx, r.fy - r.direct) },
        { name: 'leftOutVerticalTurningPart', value: (v, r) => Math.hypot(r.fx, r.direct) },
        { name: 'gaveDirectShare', value: (v, r) => r.direct },
      ],
    },
  ],

  solution: (v, r) => [
    `Six bolts are ${v.g / 2} mm to the side, and four are ${v.p} mm above or below: Σ(x² + y²) = 6(${v.g / 2})² + 4(${v.p})² = ${g(1000 * r.J)} mm², or ${formatSig(r.J, 3)} × 10³ mm².`,
    `Moment on the group: ${v.P}(${v.e}) = ${g(r.M)} kN·mm. Direct share: ${v.P}/6 = ${g(r.direct)} kN, downward.`,
    `The most loaded bolts are the two on the side of the load, at the top and the bottom. Horizontal: My/Σ = ${g(r.M)}(${v.p})/${g(1000 * r.J)} = ${say(r.fx)} kN.`,
    `Vertical, from the moment: Mx/Σ = ${g(r.M)}(${v.g / 2})/${g(1000 * r.J)} = ${g(r.fy)} kN, also downward on that side.`,
    `Resultant: √[${g(r.fx)}² + (${g(r.direct)} + ${g(r.fy)})²] = ${say(r.R)} kN.`,
  ],

  refs: ['Eccentrically loaded bolt group, elastic (vector) method'],

  // Hand-solved: 6(4900) + 4(6400) = 55000; 18000(80)/55000 = 26.18; 18000(70)/55000 = 22.91; √(26.18² + 42.91²) = 50.27.
  reference_instance: { vars: { P: 120, e: 150, g: 140, p: 80 }, answers: ['55.0', '26.2', '50.3'] },

  status: 'verified',
  bank_version: null,
};
