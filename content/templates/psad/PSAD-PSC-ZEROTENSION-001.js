// PSAD-PSC-ZEROTENSION-001 — prestressed beam with no tension at the bottom: service moment, least prestress, stress at the top.
// Situation. Original scenario and wording (ROADMAP §3).
import { noTension } from '../../../js/models/noTension.js';
import { figNoTension } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-ZEROTENSION-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Prestressed beam with no tension at the bottom: service moment, least prestress, stress at the top',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    h: { min: 500, max: 800, step: 50, unit: 'mm' },
    e: { min: 120, max: 280, step: 10, unit: 'mm' },
    L: { min: 9, max: 16, step: 0.5, unit: 'm' },
    w: { min: 8, max: 25, step: 1, unit: 'kN/m' },
    g: { min: 24, max: 24, step: 1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the tendon fits in the beam', test: (v) => v.e >= v.h / 5 && v.e <= v.h / 2 - 80 },
    { rule: 'the stress at the top is 6 to 15 MPa', test: (v) => { let r; try { r = noTension(v); } catch { return false; } return r.f >= 6 && r.f <= 15; } },
  ],

  stem: 'A concrete beam has a simple span of {L} m and a section of {b} by {h} mm. Its tendon lies {e} mm below the center of the section at midspan. Besides its own weight, at {g} kN/m³, the beam carries {w} kN/m. There must be no tension in the concrete at midspan under this full load, after all losses.',

  figure: figNoTension,
  model: noTension,
  live: null,

  items: [
    {
      ask: 'Determine the total service moment at midspan.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'addedOnly', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'ownOnly', value: (v, r) => (r.wo * v.L * v.L) / 8 },
        { name: 'fixedEnds', value: (v, r) => ((v.w + r.wo) * v.L * v.L) / 12 },
        { name: 'ownTwice', value: (v, r) => ((v.w + 2 * r.wo) * v.L * v.L) / 8 },
        { name: 'pointLoad', value: (v, r) => ((v.w + r.wo) * v.L * v.L) / 4 },
        { name: 'factored', value: (v, r) => ((1.6 * v.w + 1.2 * r.wo) * v.L * v.L) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the least effective prestress force that leaves no tension at midspan.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'armOnly', value: (v, r) => (1000 * r.M) / v.e },
        { name: 'noEccentricity', value: (v, r) => (6000 * r.M) / v.h },
        { name: 'halfDepth', value: (v, r) => (1000 * r.M) / (v.h / 2 + v.e) },
        { name: 'thirdDepth', value: (v, r) => (1000 * r.M) / (v.h / 3 + v.e) },
        { name: 'addedOnly', value: (v, r) => (125 * v.w * v.L * v.L) / (v.h / 6 + v.e) },
        { name: 'subtracted', value: (v, r) => (1000 * r.M) / Math.abs(v.e - v.h / 6 + 20) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'With this force, what is the compressive stress at the top of the section at midspan?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'uniformOnly', value: (v, r) => r.f / 2 },
        { name: 'momentOnly', value: (v, r) => (6e6 * r.M) / (v.b * v.h * v.h) },
        { name: 'leftOutPrestress', value: (v, r) => (6e6 * r.M) / (v.b * v.h * v.h) - r.f / 2 },
        { name: 'added', value: (v, r) => (6e6 * r.M) / (v.b * v.h * v.h) + r.f / 2 },
        { name: 'threeHalves', value: (v, r) => 0.75 * r.f },
        { name: 'doubled', value: (v, r) => 2 * r.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `Own weight: ${v.b}(${v.h})(${v.g})/10⁶ = ${g(r.wo)} kN/m. M = (${v.w} + ${g(r.wo)})(${v.L})²/8 = ${say(r.M)} kN·m.`,
    `At the bottom the stress is zero when P/A + Pe/Z = M/Z. With Z/A = h/6, P = M/(h/6 + e) = ${g(1000 * r.M)}/(${g(v.h / 6)} + ${v.e}) = ${say(r.P)} kN.`,
    `The stress is zero at the bottom and P/A at the center, so it is 2P/A at the top: 2(${g(1000 * r.P)})/[${v.b}(${v.h})] = ${say(r.f)} MPa. The moment has pushed the line of thrust up from the tendon to the upper third point of the section.`,
  ],

  refs: ['Prestressed concrete: service stresses, kern of the section'],

  // Hand-solved: 250; 833; 9.26.
  reference_instance: { vars: { b: 300, h: 600, e: 200, L: 10, w: 16, g: 24 }, answers: ['254', '847', '9.41'] },

  status: 'verified',
  bank_version: null,
};
