// HGE-FP-PLATES-001 — water between two glass plates: rise, rise in a tube of the same bore, force on the plates.
// Situation. Original scenario and wording (ROADMAP §3).
import { glassPlates } from '../../../js/models/glassPlates.js';
import { figGlassPlates } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-PLATES-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.surface-tension',
  archetype: 'Water between two glass plates: rise, rise in a tube of the same bore, force on the plates',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 0.07, max: 0.075, step: 0.001, unit: 'N/m' },
    b: { min: 0.4, max: 1.6, step: 0.1, unit: 'mm' },
    w: { min: 80, max: 250, step: 10, unit: 'mm' },
  },
  constraints: [
  ],

  stem: 'Two clean glass plates, each {w} mm wide, stand upright in a dish of water. They are parallel and {b} mm apart, and the plates are higher than the water rises. The surface tension is {s} N/m, the water wets the glass fully (angle of contact 0°) and weighs 9.81 kN/m³. Leave out what happens at the two open sides.',

  figure: figGlassPlates,
  model: glassPlates,
  live: null,

  items: [
    {
      ask: 'How high does the water rise between the plates?',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'likeTube', value: (v, r) => 2 * r.h },
        { name: 'onePlate', value: (v, r) => r.h / 2 },
        { name: 'radiusForGap', value: (v, r) => 4 * r.h },
        { name: 'ruleOfThumb', value: (v, r) => 30 / v.b * 1.5 },
        { name: 'squared', value: (v, r) => r.h / v.b * 0.8 },
        { name: 'third', value: (v, r) => r.h / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'How high would it rise in a glass tube with an inside diameter equal to this gap?',
      pick: 'ht', unit: 'mm', sig: 3,
      distractors: [
        { name: 'sameAsPlates', value: (v, r) => r.h },
        { name: 'radiusForDiameter', value: (v, r) => 4 * r.h },
        { name: 'halfPlates', value: (v, r) => r.h / 2 },
        { name: 'threeTimes', value: (v, r) => 3 * r.h },
        { name: 'byPi', value: (v, r) => Math.PI * r.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ht) >= 0.03 * r.ht,
    },
    {
      ask: 'The water between the plates is at a lower pressure than the air outside. With what force does the air press each plate toward the other?',
      pick: 'F', unit: 'mN', sig: 3,
      distractors: [
        { name: 'fullSuction', value: (v, r) => 2 * r.F },
        { name: 'tubeRise', value: (v, r) => 4 * r.F },
        { name: 'surfaceOnly', value: (v, r) => v.s * v.w },
        { name: 'twoEdges', value: (v, r) => 2 * v.s * v.w },
        { name: 'halfOnly', value: (v, r) => r.F / 2 },
        { name: 'gapForRise', value: (v, r) => (9810 * r.h * v.b * v.w) / 2e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `The surface pulls along two lines, one at each plate, and carries the raised water: 2σw = γwbh. h = 2σ/(γb) = 2(${v.s})/[9810(${v.b / 1000})] = ${g(r.h / 1000)} m = ${say(r.h)} mm. The width of the plates drops out.`,
    `In a tube, πdσ = γ(πd²/4)h gives h = 4σ/(γd), twice as much: ${say(r.ht)} mm. There the glass surrounds the water on all sides.`,
    `The pressure in the water is zero at the level of the dish and −γh = −${g((9810 * r.h) / 1000)} Pa at the top. The mean is half of it, on an area of ${g(r.h)} by ${v.w} mm: F = ½γh²w = ½(9810)(${g(r.h / 1000)})²(${v.w / 1000}) N = ${say(r.F)} mN. This is why two wet sheets of glass stick together.`,
  ],

  refs: ['Fluid properties: surface tension and capillarity'],

  // Hand-solved: 20; 40; 392.
  reference_instance: { vars: { s: 0.073, b: 1, w: 200 }, answers: ['14.9', '29.8', '217'] },

  status: 'verified',
  bank_version: null,
};
