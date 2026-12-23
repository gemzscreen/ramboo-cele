// HGE-SLOPE-NUMBER-001 — cut in clay by the stability number: critical height, safety, safety under water.
// Situation. Original scenario and wording (ROADMAP §3).
import { stabilityNumberCut } from '../../../js/models/stabilityNumberCut.js';
import { figClayCutNumber } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-NUMBER-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.finite-slopes',
  archetype: 'Cut in clay by the stability number: critical height, safety, safety under water',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 3, max: 9, step: 0.5, unit: 'm' },
    c: { min: 20, max: 60, step: 2, unit: 'kPa' },
    y: { min: 16.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
    m: { min: 0.18, max: 0.26, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the safety factor is 1.2 to 2', test: (v) => { let r; try { r = stabilityNumberCut(v); } catch { return false; } return r.FS >= 1.2 && r.FS <= 2; } },
  ],

  stem: 'A cut {H} m high is dug quickly in uniform saturated clay with a unit weight of {y} kN/m³ and an undrained shear strength of {c} kPa. For this slope, with φ = 0, Taylor’s chart gives a stability number of {m}. The number is c/(γH), with the cohesion that is just enough to hold a slope of height H. There is no crack at the top. Later the cut is flooded, until the water stands level with the top of the slope, and the strength of the clay does not change. Water weighs 9.81 kN/m³.',

  figure: figClayCutNumber,
  model: stabilityNumberCut,
  live: null,

  items: [
    {
      ask: 'Determine the critical height of a cut with this slope, before the flood.',
      pick: 'Hc', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutNumber', value: (v, r) => v.c / v.y },
        { name: 'usedVerticalCut', value: (v, r) => (4 * v.c) / v.y },
        { name: 'usedBuoyant', value: (v, r) => v.c / (v.m * (v.y - 9.81)) },
        { name: 'usedVerticalCutWithTwo', value: (v, r) => (2 * v.c) / v.y },
        { name: 'usedHalfOfIt', value: (v, r) => v.c / (2 * v.m * v.y) },
      ],
    },
    {
      ask: 'Determine the factor of safety of the cut before the flood.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'usedBuoyant', value: (v, r) => r.FSw },
        { name: 'invertedIt', value: (v, r) => 1 / r.FS },
        { name: 'usedVerticalCut', value: (v, r) => (4 * v.c) / (v.y * v.H) },
        { name: 'usedTwiceStrength', value: (v, r) => 2 * r.FS },
        { name: 'usedWaterWeight', value: (v, r) => v.c / (9.81 * v.m * v.H) },
      ],
    },
    {
      ask: 'Determine the factor of safety when the cut is flooded to its top.',
      pick: 'FSw', unit: '', sig: 3,
      distractors: [
        { name: 'keptUnitWeight', value: (v, r) => r.FS },
        { name: 'usedWaterWeight', value: (v, r) => v.c / (9.81 * v.m * v.H) },
        { name: 'addedWaterWeight', value: (v, r) => v.c / (v.m * (v.y + 9.81) * v.H) },
        { name: 'invertedRatio', value: (v, r) => (r.FS * (v.y - 9.81)) / v.y },
        { name: 'doubledIt', value: (v, r) => 2 * r.FSw },
      ],
    },
  ],

  solution: (v, r) => [
    `Critical height: H<sub>c</sub> = c/(mγ) = ${v.c}/[${v.m}(${v.y})] = ${say(r.Hc)} m.`,
    `The cohesion needed at ${v.H} m is ${v.m}(${v.y})(${v.H}) = ${g(v.m * v.y * v.H)} kPa.`,
    `FS = ${v.c}/${g(v.m * v.y * v.H)} = ${say(r.FS)}, which is also H<sub>c</sub>/H.`,
    `Water outside holds up the slope. With water level with the top, only the submerged unit weight drives the slide: ${v.y} − 9.81 = ${g(v.y - 9.81)} kN/m³.`,
    `FS = ${v.c}/[${v.m}(${g(v.y - 9.81)})(${v.H})] = ${say(r.FSw)}. A fast drop of this water would bring the safety factor back to ${say(r.FS)}.`,
  ],

  refs: ['Soil mechanics: Taylor’s stability number for slopes in clay'],

  // Hand-solved: 30/3.6 = 8.33; 30/21.6 = 1.389; 30/[0.2(8.19)(6)] = 3.05.
  reference_instance: { vars: { H: 6, c: 30, y: 18, m: 0.2 }, answers: ['8.33', '1.39', '3.05'] },

  status: 'verified',
  bank_version: null,
};
