// HGE-SOIL-MIXSOILS-001 — wet clay made drier with sand: dry mass, sand to add, water to dry out without sand.
// Situation. Original scenario and wording (ROADMAP §3).
import { mixSoils } from '../../../js/models/mixSoils.js';
import { figClayAndSand } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-MIXSOILS-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Wet clay made drier with sand: dry mass, sand to add, water to dry out without sand',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 8, max: 20, step: 0.5, unit: 't' },
    a: { min: 28, max: 42, step: 1, unit: '%' },
    b: { min: 3, max: 8, step: 1, unit: '%' },
    c: { min: 16, max: 26, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'a mix that is possible on a site', test: (v) => { let r; try { r = mixSoils(v); } catch { return false; } return v.a - v.c >= 6 && r.S >= 0.25 * v.M && r.S <= 1.2 * v.M; } },
  ],

  stem: 'A truck brings {M} t of wet clay with a water content of {a}% for a road embankment. It is too wet, so it shall be mixed with sand from the site, which has a water content of {b}%. The mix must have a water content of {c}%. Water contents are given in percent of the dry mass.',

  figure: figClayAndSand,
  model: mixSoils,
  live: null,

  items: [
    {
      ask: 'Determine the dry mass of the clay on the truck.',
      pick: 'd', unit: 't', sig: 3,
      distractors: [
        { name: 'ofWetMass', value: (v, r) => v.M * (1 - v.a / 100) },
        { name: 'wet', value: (v, r) => v.M },
        { name: 'water', value: (v, r) => r.w },
        { name: 'added', value: (v, r) => v.M * (1 + v.a / 100) },
        { name: 'wantedWater', value: (v, r) => v.M / (1 + v.c / 100) },
        { name: 'waterTwice', value: (v, r) => v.M / (1 + v.a / 100) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'What mass of the moist sand must be mixed in?',
      pick: 'S', unit: 't', sig: 3,
      distractors: [
        { name: 'dryOnly', value: (v, r) => r.m },
        { name: 'wetMasses', value: (v, r) => (v.M * (v.a - v.c)) / (v.c - v.b) },
        { name: 'drySand', value: (v, r) => (r.d * (v.a - v.c)) / v.c },
        { name: 'turned', value: (v, r) => (r.d * (v.c - v.b)) / (v.a - v.c) },
        { name: 'shareOfAll', value: (v, r) => (v.M * (v.a - v.c)) / (v.a - v.b) },
        { name: 'ratioOfWater', value: (v, r) => (v.M * (v.a - v.c)) / v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'Without sand, what mass of water would have to dry out of the clay to bring it to {c}%?',
      pick: 'x', unit: 't', sig: 3,
      distractors: [
        { name: 'ofWetMass', value: (v, r) => (v.M * (v.a - v.c)) / 100 },
        { name: 'allWater', value: (v, r) => r.w },
        { name: 'waterLeft', value: (v, r) => (r.d * v.c) / 100 },
        { name: 'toTheSand', value: (v, r) => (r.d * (v.a - v.b)) / 100 },
        { name: 'afterDrying', value: (v, r) => (v.M * (v.a - v.c)) / (100 + v.c) },
        { name: 'half', value: (v, r) => r.x / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `Dry mass: ${v.M}/(1 + ${v.a / 100}) = ${say(r.d)} t. The clay holds ${g(r.w)} t of water.`,
    `With m as the dry mass of the sand: ${g(r.w)} + ${v.b / 100}m = ${v.c / 100}(${g(r.d)} + m). m = ${g(r.d)}(${v.a} − ${v.c})/(${v.c} − ${v.b}) = ${g(r.m)} t. With its own water the sand weighs ${g(r.m)}(1 + ${v.b / 100}) = ${say(r.S)} t.`,
    `Water to lose: ${g(r.d)}(${v.a} − ${v.c})/100 = ${say(r.x)} t. In the rainy season this can take days of plowing and turning. A mix with sand also compacts differently from the clay alone, so it needs its own compaction test.`,
  ],

  refs: ['Soil properties: water content, mixing of soils'],

  // Hand-solved: 13 t at 30%, sand 4%, mix 20%: 10; 6.5; 1.
  reference_instance: { vars: { M: 13, a: 30, b: 4, c: 20 }, answers: ['10.0', '6.50', '1.00'] },

  status: 'verified',
  bank_version: null,
};
