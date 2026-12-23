// HGE-PERM-FILTER-001 — filter layer behind a wall: size limits against clogging, flow it can carry.
// Situation. Original scenario and wording (ROADMAP §3).
import { filterLayer } from '../../../js/models/filterLayer.js';
import { figFilterLayer } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-FILTER-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.seepage-stress',
  archetype: 'Filter layer behind a wall: size limits against clogging, flow it can carry',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D85: { min: 0.3, max: 1.2, step: 0.05, unit: 'mm' },
    D15: { min: 0.04, max: 0.16, step: 0.01, unit: 'mm' },
    D10: { min: 0.2, max: 0.8, step: 0.05, unit: 'mm' },
    t: { min: 200, max: 500, step: 50, unit: 'mm' },
    i: { min: 0.02, max: 0.1, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the soil is graded widely enough', test: (v) => v.D85 >= 3 * v.D15 && v.D85 <= 12 * v.D15 },
    { rule: 'the filter lies between the limits', test: (v) => v.D10 >= 4 * v.D15 && v.D10 <= 2.4 * v.D85 },
  ],

  stem: 'A layer of clean filter sand is placed between a wall and the soil behind it. The soil has D<sub>85</sub> = {D85} mm and D<sub>15</sub> = {D15} mm. The filter is chosen by two rules. To hold the soil back, D<sub>15</sub> of the filter must be at most 4 times D<sub>85</sub> of the soil. To let the water pass, D<sub>15</sub> of the filter must be at least 4 times D<sub>15</sub> of the soil. The filter that is used has D<sub>10</sub> = {D10} mm and is {t} mm thick. The layer stays full because its outlet is partly closed, and the water flows down it at a hydraulic gradient of {i}. Its permeability in cm/s is taken as D<sub>10</sub>², with D<sub>10</sub> in mm.',

  figure: figFilterLayer,
  model: filterLayer,
  live: null,

  items: [
    {
      ask: 'What is the largest D<sub>15</sub> that the filter may have?',
      pick: 'top', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedFineSize', value: (v, r) => r.low },
        { name: 'usedFive', value: (v, r) => 5 * v.D85 },
        { name: 'leftOutFactor', value: (v, r) => v.D85 },
        { name: 'usedSumOfSizes', value: (v, r) => 4 * (v.D85 + v.D15) },
        { name: 'usedDifference', value: (v, r) => 4 * (v.D85 - v.D15) },
        { name: 'usedHalfFactor', value: (v, r) => 2 * v.D85 },
      ],
    },
    {
      ask: 'What is the smallest D<sub>15</sub> that the filter may have?',
      pick: 'low', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedCoarseSize', value: (v, r) => r.top },
        { name: 'usedFive', value: (v, r) => 5 * v.D15 },
        { name: 'leftOutFactor', value: (v, r) => v.D15 },
        { name: 'tookCoarseSize', value: (v, r) => v.D85 },
        { name: 'usedHalfFactor', value: (v, r) => 2 * v.D15 },
      ],
    },
    {
      ask: 'How much water does the layer carry for each meter of the wall?',
      pick: 'q', unit: 'm³/day', sig: 3,
      distractors: [
        { name: 'leftOutSquare', value: (v, r) => r.q / v.D10 },
        { name: 'gaveFlowPerHour', value: (v, r) => r.q / 24 },
        { name: 'usedCubed', value: (v, r) => r.q * v.D10 },
        { name: 'leftOutThickness', value: (v, r) => (1000 * r.q) / v.t },
        { name: 'leftOutGradient', value: (v, r) => r.q / v.i },
        { name: 'dividedByThickness', value: (v, r) => (r.q * 1e6) / v.t ** 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Against washing out of the soil: 4(${v.D85}) = ${say(r.top)} mm at most.`,
    `For free flow of the water: 4(${v.D15}) = ${say(r.low)} mm at least.`,
    `Hazen: k = 1.0(${v.D10})² = ${g(100 * r.k)} cm/s = ${g(r.k)} m/s.`,
    `Darcy, on ${v.t / 1000} m² for each meter of the wall: q = ${g(r.k)}(${v.i})(${v.t / 1000})(86,400) = ${say(r.q)} m³/day.`,
  ],

  refs: ['Soil mechanics: filter rules after Terzaghi, the Hazen formula, Darcy’s law'],

  // Hand-solved: 4(0.6) = 2.40; 4(0.08) = 0.320; 0.0025(0.05)(0.3)(86400) = 3.24.
  reference_instance: { vars: { D85: 0.6, D15: 0.08, D10: 0.5, t: 300, i: 0.05 }, answers: ['2.40', '0.320', '3.24'] },

  status: 'verified',
  bank_version: null,
};
