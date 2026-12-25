// HGE-HYDRO-FLOODPANEL-001 — l-shaped flood barrier held down by the water on its base: push of the water, safety against sliding, base for a wanted safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { floodPanel } from '../../../js/models/floodPanel.js';
import { figFloodPanel } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-FLOODPANEL-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'L-shaped flood barrier held down by the water on its base: push of the water, safety against sliding, base for a wanted safety',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 0.5, max: 1.5, step: 0.1, unit: 'm' },
    B: { min: 0.8, max: 3.5, step: 0.1, unit: 'm' },
    G: { min: 0.3, max: 1.5, step: 0.1, unit: 'kN/m' },
    u: { min: 0.35, max: 0.65, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'a barrier that nearly holds or holds', test: (v) => { let r; try { r = floodPanel(v); } catch { return false; } return r.S >= 0.7 && r.S <= 2.2; } },
    { rule: 'a safety that is not the wanted one already', test: (v) => { let r; try { r = floodPanel(v); } catch { return false; } return Math.abs(r.S - 1.5) >= 0.1; } },
  ],

  stem: 'A flood barrier has the shape of an L. Its plate stands upright and holds back water that is {H} m deep. Its base lies flat on a street on the wet side and is {B} m long, measured from the plate. The barrier weighs {G} kN for each meter of its length, and the friction factor under the base is {u}. Water seeps below the base. The uplift is the full water pressure at the wet end of the base and falls evenly to zero below the plate.',

  figure: figFloodPanel,
  model: floodPanel,
  live: null,

  items: [
    {
      ask: 'What is the push of the water on 1 m of the barrier?',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullPressure', value: (v, r) => 2 * r.F },
        { name: 'withoutWeight', value: (v, r) => (v.H * v.H) / 2 },
        { name: 'withDepthOnly', value: (v, r) => 9.81 * v.H },
        { name: 'third', value: (v, r) => (9.81 * v.H * v.H) / 3 },
        { name: 'onTheBase', value: (v, r) => 9.81 * v.H * v.B },
        { name: 'half', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What is the factor of safety against sliding?',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'upliftLeftOut', value: (v, r) => (v.u * (9.81 * v.H * v.B + v.G)) / r.F },
        { name: 'weightOnly', value: (v, r) => (v.u * v.G) / r.F },
        { name: 'barrierLeftOut', value: (v, r) => (v.u * v.B) / v.H },
        { name: 'frictionLeftOut', value: (v, r) => r.S / v.u },
        { name: 'half', value: (v, r) => r.S / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.S },
        { name: 'inverted', value: (v, r) => 1 / r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'How long must the base be for a factor of safety of 1.5?',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'upliftLeftOut', value: (v, r) => ((1.5 * r.F) / v.u - v.G) / (9.81 * v.H) },
        { name: 'barrierLeftOut', value: (v, r) => (1.5 * v.H) / v.u },
        { name: 'safetyOne', value: (v, r) => (r.F / v.u - v.G) / (4.905 * v.H) },
        { name: 'barrierAdded', value: (v, r) => ((1.5 * r.F) / v.u + v.G) / (4.905 * v.H) },
        { name: 'frictionLeftOut', value: (v, r) => (1.5 * r.F - v.G) / (4.905 * v.H) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
  ],

  solution: (v, r) => [
    `F = γH²/2 = 9.81(${v.H})²/2 = ${say(r.F)} kN on each meter.`,
    `The water on the base presses down with 9.81(${v.H})(${v.B}) = ${g(9.81 * v.H * v.B)} kN. The uplift takes half of this away. With the barrier, ${g(4.905 * v.H * v.B)} + ${v.G} = ${g(4.905 * v.H * v.B + v.G)} kN press on the street. Safety: ${v.u}(${g(4.905 * v.H * v.B + v.G)})/${g(r.F)} = ${say(r.S)}.`,
    `For 1.5 the net force down on the street must be 1.5(${g(r.F)})/${v.u} = ${g((1.5 * r.F) / v.u)} kN. Base: (${g((1.5 * r.F) / v.u)} − ${v.G})/[9.81(${v.H})/2] = ${say(r.b)} m. A seal along the wet end of the base keeps the uplift small and helps a lot. Tipping about the dry side must be checked too.`,
  ],

  refs: ['Hydrostatics: force on plane surfaces'],

  // Hand-solved: 4.905(0.81) = 3.97305; 0.5(8.829 + 0.6)/3.97305 = 1.18662; (11.91915 - 0.6)/4.4145 = 2.56409.
  reference_instance: { vars: { H: 0.9, B: 2, G: 0.6, u: 0.5 }, answers: ['3.97', '1.19', '2.56'] },

  status: 'verified',
  bank_version: null,
};
