// HGE-CLASS-ALINE-001 — clay on the plasticity chart: height above the A-line, liquidity index, activity.
// Situation. Original scenario and wording (ROADMAP §3).
import { plasticityChart } from '../../../js/models/plasticityChart.js';
import { figPlasticity } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CLASS-ALINE-001',
  subject: 'HGE',
  topic: 'Soils Classification',
  topic_id: 'hge.soils-classification',
  subtopic_id: 'hge.soils-classification.uscs',
  archetype: 'Clay on the plasticity chart: height above the A-line, liquidity index, activity',
  format: 'situation',
  board_frequency: '2/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    w: { min: 24, max: 60, step: 1, unit: '%' },
    LL: { min: 45, max: 85, step: 1, unit: '%' },
    PL: { min: 18, max: 32, step: 1, unit: '%' },
    c: { min: 25, max: 60, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the soil lies clearly above the A-line', test: (v) => { let r; try { r = plasticityChart(v); } catch { return false; } return r.up >= 3 && r.PI <= 0.9 * (v.LL - 8) - 1; } },
    { rule: 'the soil is stiff to soft', test: (v) => { let r; try { r = plasticityChart(v); } catch { return false; } return r.LI >= 0.15 && r.LI <= 0.85; } },
    { rule: 'the activity is common', test: (v) => { let r; try { r = plasticityChart(v); } catch { return false; } return r.A >= 0.6 && r.A <= 1.6; } },
  ],

  stem: 'A clay has a natural water content of {w}%, a liquid limit of {LL}% and a plastic limit of {PL}%. By weight, {c}% of it is finer than 0.002 mm. The A-line of the plasticity chart is PI = 0.73(LL − 20).',

  figure: figPlasticity,
  model: plasticityChart,
  live: null,

  items: [
    {
      ask: 'The plasticity index of this soil is how many percentage points above the A-line value at the same liquid limit?',
      pick: 'up', unit: '%', sig: 3,
      distractors: [
        { name: 'indexOnly', value: (v, r) => r.PI },
        { name: 'lineOnly', value: (v, r) => r.a },
        { name: 'forgotTwenty', value: (v, r) => Math.abs(r.PI - 0.73 * v.LL) },
        { name: 'uLine', value: (v, r) => 0.9 * (v.LL - 8) - r.PI },
        { name: 'usedPlastic', value: (v, r) => Math.abs(v.PL - r.a) },
        { name: 'halfOnly', value: (v, r) => r.up / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.up },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.up) >= 0.03 * r.up,
    },
    {
      ask: 'Determine the liquidity index.',
      pick: 'LI', unit: '', sig: 3,
      distractors: [
        { name: 'consistency', value: (v, r) => (v.LL - v.w) / r.PI },
        { name: 'ratioToLiquid', value: (v, r) => v.w / v.LL },
        { name: 'overLiquid', value: (v, r) => (v.w - v.PL) / v.LL },
        { name: 'ofPlastic', value: (v, r) => (v.w - v.PL) / v.PL },
        { name: 'waterOverIndex', value: (v, r) => v.w / r.PI },
        { name: 'halfOnly', value: (v, r) => r.LI / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.LI) >= 0.03 * r.LI,
    },
    {
      ask: 'Determine the activity of the clay.',
      pick: 'A', unit: '', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => v.c / r.PI },
        { name: 'liquidLimit', value: (v, r) => v.LL / v.c },
        { name: 'plasticLimit', value: (v, r) => v.PL / v.c },
        { name: 'withWater', value: (v, r) => v.w / v.c },
        { name: 'lessTen', value: (v, r) => r.PI / (v.c - 10) },
        { name: 'lineForIndex', value: (v, r) => r.a / v.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
  ],

  solution: (v, r) => [
    `PI = ${v.LL} − ${v.PL} = ${r.PI}. The A-line at this liquid limit is 0.73(${v.LL} − 20) = ${g(r.a)}. The soil plots ${r.PI} − ${g(r.a)} = ${say(r.up)} above it, so it is a clay (C) and not a silt. Its liquid limit is ${v.LL >= 50 ? 'not below 50, so its plasticity is high (H): CH' : 'below 50, so its plasticity is low (L): CL'}.`,
    `LI = (w − PL)/PI = (${v.w} − ${v.PL})/${r.PI} = ${say(r.LI)}. At 0 the soil is at its plastic limit and at 1 at its liquid limit.`,
    `A = PI/clay = ${r.PI}/${v.c} = ${say(r.A)}. ${r.A < 0.75 ? 'Below 0.75 a clay is called inactive.' : r.A <= 1.25 ? 'Between 0.75 and 1.25 a clay is called normal.' : 'Above 1.25 a clay is called active. It swells and shrinks more than others.'}`,
  ],

  refs: ['Soil mechanics: Unified Soil Classification System, plasticity chart, activity'],

  // Hand-solved: 10.8; 0.4; 0.8.
  reference_instance: { vars: { w: 36, LL: 60, PL: 20, c: 48 }, answers: ['10.8', '0.400', '0.833'] },

  status: 'verified',
  bank_version: null,
};
