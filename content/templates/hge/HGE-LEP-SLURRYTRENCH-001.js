// HGE-LEP-SLURRYTRENCH-001 — trench in clay held open by slurry: depth without it, safety, unit weight needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { slurryTrench } from '../../../js/models/slurryTrench.js';
import { figSlurryTrench } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-SLURRYTRENCH-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.braced-cuts',
  archetype: 'Trench in clay held open by slurry: depth without it, safety, unit weight needed',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 20, max: 60, step: 1, unit: 'kPa' },
    g: { min: 16, max: 19, step: 0.1, unit: 'kN/m³' },
    gs: { min: 10.3, max: 11.8, step: 0.1, unit: 'kN/m³' },
    H: { min: 8, max: 25, step: 0.5, unit: 'm' },
    F: { min: 1.5, max: 1.6, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'one safety', test: (v) => v.F === 1.5 },
    { rule: 'deeper than an empty trench can be', test: (v) => { let r; try { r = slurryTrench(v); } catch { return false; } return v.H >= 1.3 * r.Hc; } },
    { rule: 'the safety is not enough yet', test: (v) => { let r; try { r = slurryTrench(v); } catch { return false; } return r.FS >= 1.08 && r.FS <= 1.42 && r.gn <= 12.8; } },
  ],

  stem: 'A long, narrow trench for a concrete wall is dug {H} m deep in clay. It is kept full of bentonite slurry up to the ground surface. The clay has an undrained strength of {c} kPa and a unit weight of {g} kN/m³. The slurry weighs {gs} kN/m³. No load stands beside the trench. Take φ = 0, and take the clay as able to carry the tension near the surface. The safety factor is 1.0 when the total active push of the clay equals the push of the slurry, and it divides the strength of the clay.',

  figure: figSlurryTrench,
  model: slurryTrench,
  live: null,

  items: [
    {
      ask: 'To what depth could the trench stand without slurry or braces?',
      pick: 'Hc', unit: 'm', sig: 3,
      distractors: [
        { name: 'crackOnly', value: (v, r) => r.Hc / 2 },
        { name: 'withCrack', value: (v, r) => (2.67 * v.c) / v.g },
        { name: 'noFour', value: (v, r) => v.c / v.g },
        { name: 'sixC', value: (v, r) => (6 * v.c) / v.g },
        { name: 'submerged', value: (v, r) => (4 * v.c) / (v.g - 9.81) },
        { name: 'slurryWeight', value: (v, r) => (4 * v.c) / v.gs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Hc) >= 0.03 * r.Hc,
    },
    {
      ask: 'Determine the safety factor of the trench with the slurry.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'noSlurry', value: (v, r) => (4 * v.c) / (v.g * v.H) },
        { name: 'halfStrength', value: (v, r) => r.FS / 2 },
        { name: 'waterInstead', value: (v, r) => (4 * v.c) / (v.H * (v.g - 9.81)) },
        { name: 'withCrack', value: (v, r) => (2.67 * v.c) / (v.H * (v.g - v.gs)) },
        { name: 'slurryOnly', value: (v, r) => (4 * v.c) / (v.gs * v.H) },
        { name: 'ratioOfWeights', value: (v, r) => v.g / v.gs },
        { name: 'piStrength', value: (v, r) => (5.14 * v.c) / (v.H * (v.g - v.gs)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.FS) >= 0.03 * r.FS,
    },
    {
      ask: 'What is the least unit weight of the slurry for a safety factor of {F}?',
      pick: 'gn', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'safetyOne', value: (v, r) => v.g - (4 * v.c) / v.H },
        { name: 'proportion', value: (v, r) => (v.gs * v.F) / r.FS },
        { name: 'withCrack', value: (v, r) => v.g - (2.67 * v.c) / (v.F * v.H) },
        { name: 'safetyOnWeight', value: (v, r) => v.g / v.F },
        { name: 'halfStrength', value: (v, r) => v.g - (2 * v.c) / (v.F * v.H) },
        { name: 'safetyTwo', value: (v, r) => v.g - (2 * v.c) / v.H },
        { name: 'noChange', value: (v, r) => v.gs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gn) >= 0.02 * r.gn,
    },
  ],

  solution: (v, r) => [
    `With φ = 0 the active pressure is γz − 2c. Its total push is γH²/2 − 2cH. This is zero at H = 4c/γ = 4(${v.c})/${v.g} = ${say(r.Hc)} m.`,
    `The slurry pushes back with γ<sub>s</sub>H²/2. With the strength divided by F, (γ − γ<sub>s</sub>)H²/2 = 2cH/F. F = 4c/[(γ − γ<sub>s</sub>)H] = 4(${v.c})/[(${v.g} − ${v.gs})(${v.H})] = ${say(r.FS)}.`,
    `γ<sub>s</sub> = γ − 4c/(FH) = ${v.g} − 4(${v.c})/[${v.F}(${v.H})] = ${say(r.gn)} kN/m³. Heavier slurry holds the trench better, but the fresh concrete must still push it out.`,
  ],

  refs: ['Soil mechanics: stability of vertical cuts and slurry trenches'],

  // Hand-solved: 100/17 = 5.8824; 100/(12 x 6.4) = 1.3021; 17 - 100/18 = 11.444.
  reference_instance: { vars: { c: 25, g: 17, gs: 10.6, H: 12, F: 1.5 }, answers: ['5.88', '1.30', '11.4'] },

  status: 'verified',
  bank_version: null,
};
