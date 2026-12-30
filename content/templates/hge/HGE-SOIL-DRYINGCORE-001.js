// HGE-SOIL-DRYINGCORE-001 — clay core that dries and gets smaller: void ratio, degree of saturation, unit weight after.
// Situation. Original scenario and wording (ROADMAP §3).
import { dryingCore } from '../../../js/models/dryingCore.js';
import { figDryingCore } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-DRYINGCORE-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Clay core that dries and gets smaller: void ratio, degree of saturation, unit weight after',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    w0: { min: 32, max: 58, step: 1, unit: '%' },
    w1: { min: 12, max: 34, step: 1, unit: '%' },
    p: { min: 6, max: 24, step: 1, unit: '%' },
    G: { min: 2.66, max: 2.76, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'air has entered, but not much', test: (v) => { let r; try { r = dryingCore(v); } catch { return false; } return r.S1 >= 78 && r.S1 <= 96 && r.e1 >= 0.4; } },
    { rule: 'the core loses a clear part of its water', test: (v) => v.w0 - v.w1 >= 8 },
  ],

  stem: 'A clay core comes out of the ground with all its voids full of water and a water content of {w0}%. On the way to the laboratory it dries to a water content of {w1}%, and its volume becomes {p}% smaller. The specific gravity of the grains is {G}.',

  figure: figDryingCore,
  model: dryingCore,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio of the core after it has dried.',
      pick: 'e1', unit: '', sig: 3,
      distractors: [
        { name: 'voidsOnly', value: (v, r) => r.e0 * (1 - v.p / 100) },
        { name: 'fullVoids', value: (v, r) => (v.w1 * v.G) / 100 },
        { name: 'before', value: (v, r) => r.e0 },
        { name: 'gained', value: (v, r) => (1 + r.e0) / (1 - v.p / 100) - 1 },
        { name: 'noOne', value: (v, r) => r.e0 - v.p / 100 },
        { name: 'lossOfNew', value: (v, r) => (1 + r.e0) / (1 + v.p / 100) - 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e1) >= 0.02 * r.e1,
    },
    {
      ask: 'Determine its degree of saturation then.',
      pick: 'S1', unit: '%', sig: 3,
      distractors: [
        { name: 'oldVoids', value: (v, r) => (v.w1 * v.G) / r.e0 },
        { name: 'waterRatio', value: (v, r) => (100 * v.w1) / v.w0 },
        { name: 'noGravity', value: (v, r) => v.w1 / r.e1 },
        { name: 'voidsOnly', value: (v, r) => (v.w1 * v.G) / (r.e0 * (1 - v.p / 100)) },
        { name: 'lossTakenOff', value: (v, r) => 100 - v.p },
        { name: 'full', value: (v, r) => 100 },
        { name: 'ofVolume', value: (v, r) => (v.w1 * v.G * (1 + r.e1)) / (1 + r.e0) / r.e1 },
      ],
      valid: (x, v, r) => x > 0 && x <= 100 && Math.abs(x - r.S1) >= 0.02 * r.S1,
    },
    {
      ask: 'Determine its unit weight then.',
      pick: 'g1', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'before', value: (v, r) => (9.81 * v.G * (1 + v.w0 / 100)) / (1 + r.e0) },
        { name: 'dry', value: (v, r) => (9.81 * v.G) / (1 + r.e1) },
        { name: 'fullVoids', value: (v, r) => (9.81 * (v.G + r.e1)) / (1 + r.e1) },
        { name: 'oldVolume', value: (v, r) => (9.81 * v.G * (1 + v.w1 / 100)) / (1 + r.e0) },
        { name: 'oldWater', value: (v, r) => (9.81 * v.G * (1 + v.w0 / 100)) / (1 + r.e1) },
        { name: 'drySoilBefore', value: (v, r) => (9.81 * v.G) / (1 + r.e0) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.g1) >= 0.015 * r.g1,
    },
  ],

  solution: (v, r) => [
    `Before: S = 100%, so e<sub>0</sub> = wG = ${v.w0 / 100}(${v.G}) = ${g(r.e0)}. For a unit volume of grains the whole core had a volume of 1 + e<sub>0</sub> = ${g(1 + r.e0)}.`,
    `After: 1 + e<sub>1</sub> = ${g(1 + r.e0)}(1 − ${v.p / 100}) = ${g(1 + r.e1)}, so e<sub>1</sub> = ${say(r.e1)}. The loss counts for the whole volume, not for the voids alone.`,
    `S<sub>1</sub> = w<sub>1</sub>G/e<sub>1</sub> = ${v.w1 / 100}(${v.G})/${g(r.e1)} = ${g(r.S1 / 100)}, or ${say(r.S1)}%. Air has entered the voids, because the core lost more water than volume.`,
    `γ = 9.81(${v.G})(1 + ${v.w1 / 100})/${g(1 + r.e1)} = ${say(r.g1)} kN/m³. A core that arrives like this no longer shows the state of the clay in the ground. That is why samples are sealed with wax on the site.`,
  ],

  refs: ['Soil properties: phase relations, shrinkage'],

  // Hand-solved: 40%, 22%, 20%, 2.7: 0.664; 59.4/0.664 = 89.4578; 9.81(3.294)/1.664 = 19.4196.
  reference_instance: { vars: { w0: 40, w1: 22, p: 20, G: 2.7 }, answers: ['0.664', '89.5', '19.4'] },

  status: 'verified',
  bank_version: null,
};
