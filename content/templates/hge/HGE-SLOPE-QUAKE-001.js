// HGE-SLOPE-QUAKE-001 — long slope in an earthquake: safety before it, safety while it shakes, shaking that starts a slide.
// Situation. Original scenario and wording (ROADMAP §3).
import { shakenSlope } from '../../../js/models/shakenSlope.js';
import { figShakenSlope } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-QUAKE-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.infinite-slopes',
  archetype: 'Long slope in an earthquake: safety before it, safety while it shakes, shaking that starts a slide',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 12, max: 24, step: 1, unit: '°' },
    q: { min: 22, max: 32, step: 1, unit: '°' },
    c: { min: 3, max: 12, step: 1, unit: 'kPa' },
    g: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    H: { min: 3, max: 6, step: 0.5, unit: 'm' },
    k: { min: 0.1, max: 0.25, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the slope is safe at rest and close to sliding in the earthquake', test: (v) => { let r; try { r = shakenSlope(v); } catch { return false; } return r.F0 >= 1.4 && r.F0 <= 2.6 && r.F >= 0.8 && r.F <= 1.4 && Math.abs(r.ky - v.k) >= 0.015; } },
  ],

  stem: 'A long, even hillside slopes at {b}°. Soil {H} m deep, measured vertically, lies on a layer of firm rock parallel to the surface. The soil has c′ = {c} kPa, φ′ = {q}° and a unit weight of {g} kN/m³, and there is no groundwater. A slide would run along the top of the rock. An earthquake is taken as a horizontal force on the soil of {k} times its weight, pointing down the hill, with no vertical shaking.',

  figure: figShakenSlope,
  model: shakenSlope,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety before the earthquake.',
      pick: 'F0', unit: '', sig: 3,
      distractors: [
        { name: 'noCohesion', value: (v, r) => Math.tan((v.q * Math.PI) / 180) / Math.tan((v.b * Math.PI) / 180) },
        { name: 'cohesionNoSlope', value: (v, r) => v.c / (v.g * v.H) + Math.tan((v.q * Math.PI) / 180) / Math.tan((v.b * Math.PI) / 180) },
        { name: 'cohesionTwice', value: (v, r) => (2 * v.c) / (v.g * v.H * Math.sin((v.b * Math.PI) / 180) * Math.cos((v.b * Math.PI) / 180)) + Math.tan((v.q * Math.PI) / 180) / Math.tan((v.b * Math.PI) / 180) },
        { name: 'cohesionOnly', value: (v, r) => v.c / (v.g * v.H * Math.sin((v.b * Math.PI) / 180) * Math.cos((v.b * Math.PI) / 180)) },
        { name: 'angles', value: (v, r) => v.q / v.b + v.c / (v.g * v.H) },
        { name: 'upsideDown', value: (v, r) => 1 + Math.tan((v.b * Math.PI) / 180) / Math.tan((v.q * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F0) >= 0.03 * r.F0,
    },
    {
      ask: 'Determine the factor of safety during the earthquake.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'beforeIt', value: (v, r) => r.F0 },
        { name: 'timesRest', value: (v, r) => r.F0 * (1 - v.k) },
        { name: 'normalAdded', value: (v, r) => (v.c / (v.g * v.H * Math.cos((v.b * Math.PI) / 180)) + (Math.cos((v.b * Math.PI) / 180) + v.k * Math.sin((v.b * Math.PI) / 180)) * Math.tan((v.q * Math.PI) / 180)) / (Math.sin((v.b * Math.PI) / 180) + v.k * Math.cos((v.b * Math.PI) / 180)) * 1.02 },
        { name: 'noCohesion', value: (v, r) => ((Math.cos((v.b * Math.PI) / 180) - v.k * Math.sin((v.b * Math.PI) / 180)) * Math.tan((v.q * Math.PI) / 180)) / (Math.sin((v.b * Math.PI) / 180) + v.k * Math.cos((v.b * Math.PI) / 180)) },
        { name: 'subtractedShaking', value: (v, r) => r.F0 - v.k },
        { name: 'alongWithSine', value: (v, r) => (r.F0 * Math.sin((v.b * Math.PI) / 180)) / (Math.sin((v.b * Math.PI) / 180) * (1 + v.k)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What horizontal force, as a fraction of the weight, would just start a slide?',
      pick: 'ky', unit: '', sig: 3,
      distractors: [
        { name: 'restOfSafety', value: (v, r) => (r.F0 - 1) * Math.sin((v.b * Math.PI) / 180) * 1.25 },
        { name: 'scaled', value: (v, r) => v.k * r.F * 1.1 },
        { name: 'angleDifference', value: (v, r) => Math.tan(((v.q - v.b) * Math.PI) / 180) },
        { name: 'safetyLessOne', value: (v, r) => r.F0 - 1 },
        { name: 'tangents', value: (v, r) => Math.tan((v.q * Math.PI) / 180) - Math.tan((v.b * Math.PI) / 180) },
        { name: 'halfOnly', value: (v, r) => r.ky / 2 },
        { name: 'givenShaking', value: (v, r) => v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ky) >= 0.03 * r.ky,
    },
  ],

  solution: (v, r) => [
    `For a strip of soil 1 m wide along the slope, W = γH cos β = ${g(v.g * v.H * Math.cos((v.b * Math.PI) / 180))} kN. FS = c′/(γH sin β cos β) + tan φ′/tan β = ${g(v.c / (v.g * v.H * Math.sin((v.b * Math.PI) / 180) * Math.cos((v.b * Math.PI) / 180)))} + ${g(Math.tan((v.q * Math.PI) / 180) / Math.tan((v.b * Math.PI) / 180))} = ${say(r.F0)}.`,
    `The horizontal force kW adds kW cos β down the slope and takes kW sin β from the force that presses on the rock. FS = [c′/W + (cos β − k sin β)tan φ′]/(sin β + k cos β) = ${say(r.F)}.`,
    `Set FS = 1: k = (c′/W + cos β tan φ′ − sin β)/(cos β + sin β tan φ′) = ${say(r.ky)}. The real shaking swings back and forth. When it goes above this value for a moment, the soil moves a little and stops again.`,
  ],

  refs: ['Slope stability: infinite slope, level earthquake force'],

  // Hand-solved: see model check.
  reference_instance: { vars: { b: 20, q: 25, c: 6, g: 18, H: 4, k: 0.15 }, answers: ['1.54', '1.04', '0.168'] },

  status: 'verified',
  bank_version: null,
};
