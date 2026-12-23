// HGE-LEP-BRACED-001 — braced cut in sand: apparent pressure, load in the upper strut, load in the lower strut.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracedCut } from '../../../js/models/bracedCut.js';
import { figBracedCut } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-BRACED-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.braced-cuts',
  archetype: 'Braced cut in sand: apparent pressure, load in the upper strut, load in the lower strut',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 6, max: 9.5, step: 0.5, unit: 'm' },
    a: { min: 1, max: 2.5, step: 0.5, unit: 'm' },
    c: { min: 1.5, max: 3.5, step: 0.5, unit: 'm' },
    s: { min: 2, max: 4, step: 0.5, unit: 'm' },
    g: { min: 17, max: 19.5, step: 0.5, unit: 'kN/m³' },
    phi: { min: 30, max: 38, step: 1, unit: 'deg' },
  },
  constraints: [
    { rule: 'the struts are 2.5 to 4 m apart', test: (v) => v.H - v.a - v.c >= 2.5 && v.H - v.a - v.c <= 4 },
    { rule: 'the lower strut is farther from its end than the upper one', test: (v) => v.c >= v.a + 0.5 },
    { rule: 'lower strut up to 1000 kN', test: (v) => v.c < v.H / 2 && v.a < v.H / 2 && bracedCut(v).lower <= 1000 },
  ],

  stem: 'A vertical cut {H} m deep in dry sand is held by sheeting and two levels of struts. The upper struts are {a} m below the top of the cut, and the lower struts are {c} m above its bottom. In each level the struts are {s} m apart along the cut. The sand weighs {g} kN/m³ and has an angle of internal friction of {phi}°. Use Peck’s uniform pressure of 0.65K<sub>a</sub>γH over the full depth. Treat the sheeting as a beam resting on the two struts, with no support from the soil below the cut.',

  figure: figBracedCut,
  model: bracedCut,
  live: null,

  items: [
    {
      ask: 'Determine the design pressure on the sheeting.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutPeckFactor', value: (v, r) => r.p / 0.65 },
        { name: 'usedAtRest', value: (v, r) => 0.65 * (1 - Math.sin((v.phi * Math.PI) / 180)) * v.g * v.H },
        { name: 'usedHalf', value: (v, r) => (r.p * 0.5) / 0.65 },
        { name: 'leftOutCoefficient', value: (v, r) => 0.65 * v.g * v.H },
        { name: 'usedClayFactor', value: (v, r) => 0.3 * v.g * v.H },
      ],
    },
    {
      ask: 'Determine the load in each upper strut.',
      pick: 'upper', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveLowerStrut', value: (v, r) => r.lower },
        { name: 'sharedEqually', value: (v, r) => r.load / 2 },
        { name: 'leftOutSpacing', value: (v, r) => r.upper / v.s },
        { name: 'usedTributaryDepth', value: (v, r) => r.p * v.s * (v.a + r.b / 2) },
        { name: 'leftOutOverhang', value: (v, r) => (r.p * v.s * r.b) / 2 },
      ],
    },
    {
      ask: 'Determine the load in each lower strut.',
      pick: 'lower', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveUpperStrut', value: (v, r) => r.upper },
        { name: 'sharedEqually', value: (v, r) => r.load / 2 },
        { name: 'leftOutSpacing', value: (v, r) => r.lower / v.s },
        { name: 'usedTributaryDepth', value: (v, r) => r.p * v.s * (v.c + r.b / 2) },
        { name: 'leftOutOverhang', value: (v, r) => (r.p * v.s * r.b) / 2 },
        { name: 'gaveWholeLoad', value: (v, r) => r.load },
      ],
    },
  ],

  solution: (v, r) => [
    `Active coefficient: tan²(45° − ${v.phi}°/2) = ${g(r.Ka)}. Pressure: 0.65(${g(r.Ka)})(${v.g})(${v.H}) = ${say(r.p)} kPa.`,
    `Load for one line of struts: ${g(r.p)}(${v.H})(${v.s}) = ${g(r.load)} kN, acting at middepth, ${g(v.H / 2)} m down. The struts are ${v.H} − ${v.a} − ${v.c} = ${g(r.b)} m apart vertically.`,
    `Moments about the lower strut: upper load = ${g(r.load)}(${g(v.H / 2)} − ${v.c})/${g(r.b)} = ${say(r.upper)} kN.`,
    `Moments about the upper strut: lower load = ${g(r.load)}(${g(v.H / 2)} − ${v.a})/${g(r.b)} = ${say(r.lower)} kN.`,
  ],

  refs: ['Peck’s apparent pressure envelope for cuts in sand: 0.65KaγH'],

  // Hand-solved: p = 0.65(18)(8)/3 = 31.2; 31.2(8)(3) = 748.8; 748.8(1.5)/4 = 280.8; 748.8(2.5)/4 = 468.
  reference_instance: { vars: { H: 8, a: 1.5, c: 2.5, s: 3, g: 18, phi: 30 }, answers: ['31.2', '281', '468'] },

  status: 'verified',
  bank_version: null,
};
