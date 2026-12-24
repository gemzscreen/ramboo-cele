// HGE-PERM-DITCHES-001 — field between two ditches in steady rain: highest water, flow into a ditch, distance that keeps soil dry.
// Situation. Original scenario and wording (ROADMAP §3).
import { ditchRow } from '../../../js/models/ditchRow.js';
import { figDitchRow } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-DITCHES-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Field between two ditches in steady rain: highest water, flow into a ditch, distance that keeps soil dry',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 20, max: 80, step: 2, unit: 'm' },
    N: { min: 3, max: 15, step: 1, unit: 'mm/day' },
    k: { min: 0.5, max: 5, step: 0.5, unit: 'm/day' },
    H: { min: 0.4, max: 1.2, step: 0.1, unit: 'm' },
    G: { min: 2.5, max: 4, step: 0.1, unit: 'm' },
    t: { min: 0.8, max: 1.2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the water stays below the ground and rises clearly', test: (v) => { let r; try { r = ditchRow(v); } catch { return false; } return r.h <= v.G - 0.3 && r.h >= 1.3 * v.H; } },
    { rule: 'the wanted distance is sensible', test: (v) => { let r; try { r = ditchRow(v); } catch { return false; } return r.Lm >= 12 && r.Lm <= 120 && Math.abs(r.Lm - v.L) >= 0.08 * v.L; } },
    { rule: 'the ditches lie far apart', test: (v) => v.L >= 8 * v.G },
  ],

  stem: 'A field lies on level, tight clay, {G} m below the ground. Long parallel ditches, {L} m apart, reach down to the clay, and the water in them is kept {H} m deep. The soil has a permeability of {k} m/day. In the wet season {N} mm of rain seeps in every day, at a steady rate, and all of it leaves through the ditches. The flow is nearly level (Dupuit).',

  figure: figDitchRow,
  model: ditchRow,
  live: null,

  items: [
    {
      ask: 'How high above the clay does the water stand halfway between two ditches?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutDitch', value: (v, r) => Math.sqrt(r.h ** 2 - v.H ** 2) },
        { name: 'fullDistance', value: (v, r) => Math.sqrt(4 * r.h ** 2 - 3 * v.H ** 2) },
        { name: 'addedDepth', value: (v, r) => v.H + Math.sqrt(r.h ** 2 - v.H ** 2) },
        { name: 'halfRain', value: (v, r) => Math.sqrt((r.h ** 2 + v.H ** 2) / 2) },
        { name: 'doubleRain', value: (v, r) => Math.sqrt(2 * r.h ** 2 - v.H ** 2) },
        { name: 'ditchLevel', value: (v, r) => v.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'How much water does a ditch in the middle of the field collect each day for each meter of its length?',
      pick: 'q', unit: 'L', sig: 3,
      distractors: [
        { name: 'oneSide', value: (v, r) => r.q / 2 },
        { name: 'threeSides', value: (v, r) => 2 * r.q },
        { name: 'quarter', value: (v, r) => r.q / 4 },
        { name: 'timesDepth', value: (v, r) => r.q * v.H },
        { name: 'timesPermeability', value: (v, r) => r.q * v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'What is the largest distance between the ditches that keeps the upper {t} m of soil dry everywhere, with the same rain and the same water in the ditches?',
      pick: 'Lm', unit: 'm', sig: 3,
      distractors: [
        { name: 'half', value: (v, r) => r.Lm / 2 },
        { name: 'leftOutDitch', value: (v, r) => 2 * (v.G - v.t) * Math.sqrt((1000 * v.k) / v.N) },
        { name: 'usedDry', value: (v, r) => 2 * Math.sqrt(Math.abs(v.G ** 2 - v.t ** 2 - v.H ** 2) * ((1000 * v.k) / v.N)) },
        { name: 'toGround', value: (v, r) => 2 * Math.sqrt(((v.G ** 2 - v.H ** 2) * 1000 * v.k) / v.N) },
        { name: 'difference', value: (v, r) => 2 * (v.G - v.t - v.H) * Math.sqrt((1000 * v.k) / v.N) },
        { name: 'straight', value: (v, r) => (v.L * (v.G - v.t - v.H)) / (r.h - v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Lm) >= 0.03 * r.Lm,
    },
  ],

  solution: (v, r) => [
    `N = ${v.N / 1000} m/day. By symmetry no water crosses the line halfway. At a distance x from it, kh(−dh/dx) = Nx, which gives h² = H² + (N/k)(L/2)² = ${v.H}² + (${v.N / 1000}/${v.k})(${v.L / 2})² = ${g(r.h ** 2)}. So h = ${say(r.h)} m.`,
    `Each ditch gets the rain from half a strip on both sides, together one full strip: ${v.N / 1000}(${v.L})(1) = ${g(r.q / 1000)} m³ a day, or ${say(r.q)} L.`,
    `The water may stand ${v.G} − ${v.t} = ${g(v.G - v.t)} m above the clay. (L/2)² = (k/N)(h² − H²) = (${v.k}/${v.N / 1000})(${g((v.G - v.t) ** 2)} − ${g(v.H ** 2)}) = ${g(r.Lm ** 2 / 4)}, so L = 2√${g(r.Lm ** 2 / 4)} = ${say(r.Lm)} m.`,
  ],

  refs: ['Geotechnical engineering: Dupuit flow with recharge, land drainage'],

  // Hand-solved: h2 = 1 + 0.005(400) = 3.
  reference_instance: { vars: { L: 40, N: 10, k: 2, H: 1, G: 3, t: 1 }, answers: ['1.73', '400', '49.0'] },

  status: 'verified',
  bank_version: null,
};
