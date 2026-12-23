// HGE-FP-RING-001 — wire ring lifted from a liquid: force to break the film, surface tension, rise in a tube.
// Situation. Original scenario and wording (ROADMAP §3).
import { ringPull } from '../../../js/models/ringPull.js';
import { figRingPull } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-RING-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.surface-tension',
  archetype: 'Wire ring lifted from a liquid: force to break the film, surface tension, rise in a tube',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 20, max: 60, step: 2, unit: 'mm' },
    m: { min: 0.5, max: 2, step: 0.1, unit: 'g' },
    F: { min: 12, max: 40, step: 0.5, unit: 'mN' },
    d: { min: 0.5, max: 1.5, step: 0.25, unit: 'mm' },
  },
  constraints: [
    { rule: 'the second liquid has a surface tension of 22 to 60 mN/m', test: (v) => { let r; try { r = ringPull(v); } catch { return false; } return r.s >= 22 && r.s <= 60; } },
    { rule: 'the film pulls with 30% of the weight of the ring or more', test: (v) => { let r; try { r = ringPull(v); } catch { return false; } return v.F - r.W >= 0.3 * r.W; } },
  ],

  stem: 'A thin wire ring with a mean diameter of {D} mm and a mass of {m} g hangs level from a balance. It is dipped in a liquid and slowly lifted. A film clings to the ring and pulls down along both its inner and its outer edge until it breaks. At that moment the film hangs straight down. Water has a surface tension of 72.8 mN/m. With a second liquid the balance shows {F} mN when the film breaks. Neglect the weight of the film. Take g = 9.81 m/s².',

  figure: figRingPull,
  model: ringPull,
  live: null,

  items: [
    {
      ask: 'What force does the balance show when the film of water breaks?',
      pick: 'Fw', unit: 'mN', sig: 3,
      distractors: [
        { name: 'leftOutInnerEdge', value: (v, r) => r.W + r.film / 2 },
        { name: 'leftOutWeight', value: (v, r) => r.film },
        { name: 'subtractedWeight', value: (v, r) => Math.abs(r.film - r.W) },
        { name: 'usedRadius', value: (v, r) => r.W + r.film / 4 },
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'usedFourEdges', value: (v, r) => r.W + 2 * r.film },
      ],
      valid: (x) => x > 2,
    },
    {
      ask: 'Determine the surface tension of the second liquid.',
      pick: 's', unit: 'mN/m', sig: 3,
      distractors: [
        { name: 'leftOutInnerEdge', value: (v, r) => 2 * r.s },
        { name: 'leftOutWeight', value: (v, r) => v.F / r.len },
        { name: 'usedRatioOfForces', value: (v, r) => (72.8 * v.F) / r.Fw },
        { name: 'addedWeight', value: (v, r) => (v.F + r.W) / r.len },
        { name: 'usedMassAsWeight', value: (v, r) => (v.F - v.m) / r.len },
        { name: 'usedRatioToFilm', value: (v, r) => (72.8 * (v.F - r.W)) / r.Fw },
        { name: 'tookFourEdges', value: (v, r) => r.s / 2 },
      ],
    },
    {
      ask: 'A clean glass tube with a bore of {d} mm stands in the second liquid. The liquid wets the glass fully and has the same unit weight as water. How high does it rise in the tube?',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedDiameterAsRadius', value: (v, r) => r.h / 2 },
        { name: 'usedWater', value: (v, r) => (4 * 72.8) / (9.81 * v.d) },
        { name: 'usedRadiusInFormula', value: (v, r) => 2 * r.h },
        { name: 'usedOneOverD', value: (v, r) => r.h / 4 },
        { name: 'leftOutWeightOfRing', value: (v, r) => (4 * v.F) / (r.len * 9.81 * v.d) },
        { name: 'leftOutPi', value: (v, r) => r.h / Math.PI },
      ],
    },
  ],

  solution: (v, r) => [
    `Weight of the ring: ${v.m}(9.81) = ${g(r.W)} mN.`,
    `The film has two sides, so it pulls along 2πD = 2π(${v.D / 1000}) = ${g(r.len)} m.`,
    `In water: ${g(r.W)} + 72.8(${g(r.len)}) = ${say(r.Fw)} mN.`,
    `Second liquid: σ = (${v.F} − ${g(r.W)})/${g(r.len)} = ${say(r.s)} mN/m.`,
    `Rise: h = 4σ/(γd) = 4(${g(r.s / 1000)})/[9810(${v.d / 1000})] = ${g(r.h / 1000)} m = ${say(r.h)} mm.`,
  ],

  refs: ['Fluid mechanics: surface tension by the ring method, capillary rise'],

  // Hand-solved: 14.715 + 72.8(0.25133) = 33.0; (23 − 14.715)/0.25133 = 33.0; 4(0.032965)/[9810(0.001)] = 13.4 mm.
  reference_instance: { vars: { D: 40, m: 1.5, F: 23, d: 1 }, answers: ['33.0', '33.0', '13.4'] },

  status: 'verified',
  bank_version: null,
};
