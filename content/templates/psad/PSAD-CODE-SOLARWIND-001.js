// PSAD-CODE-SOLARWIND-001 — solar panels over a parking area: wind pressure, force, anchor tension.
// Situation. Original scenario and wording (ROADMAP §3).
import { panelWind } from '../../../js/models/panelWind.js';
import { figSolarWind } from '../../../js/figures/ringsAndLegs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-SOLARWIND-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.wind-loads',
  archetype: 'Solar panels over a parking area: wind pressure, force, anchor tension',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 60, max: 85, step: 1, unit: 'm/s' },
    Kz: { min: 0.85, max: 0.9, step: 0.05, unit: '' },
    C: { min: 1.1, max: 1.8, step: 0.1, unit: '' },
    a: { min: 3, max: 6, step: 0.5, unit: 'm' },
    b: { min: 5, max: 12, step: 0.5, unit: 'm' },
    t: { min: 5, max: 20, step: 1, unit: '°' },
    W: { min: 5, max: 24, step: 1, unit: 'kN' },
    n: { min: 4, max: 8, step: 2, unit: '' },
  },
  constraints: [
    { rule: 'the weight fits the area', test: (v) => v.W >= 0.25 * v.a * v.b && v.W <= 0.45 * v.a * v.b },
    { rule: 'a common anchor force', test: (v) => { let r; try { r = panelWind(v); } catch { return false; } return r.T >= 6 && r.T <= 60; } },
  ],

  stem: 'A steel frame carries a flat field of solar panels over a parking area, open on all sides. The panels measure {a} m along the slope and {b} m across, and are tilted {t}° from the horizontal. The basic wind speed is {V} m/s, for strength design. Use q = 0.613K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V², in Pa, with K<sub>z</sub> = {Kz}, K<sub>zt</sub> = 1.0 and K<sub>d</sub> = 0.85. The wind blows under the panels, and the gust factor times the net pressure coefficient is {C}.',

  figure: figSolarWind,
  model: panelWind,
  live: null,

  items: [
    {
      ask: 'Determine the velocity pressure.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noDirectionality', value: (v, r) => r.q / 0.85 },
        { name: 'noExposure', value: (v, r) => r.q / v.Kz },
        { name: 'neither', value: (v, r) => (0.613 * v.V * v.V) / 1000 },
        { name: 'speedInKph', value: (v, r) => r.q * 3.6 },
        { name: 'directionalityTwice', value: (v, r) => r.q * 0.85 },
        { name: 'withCoefficient', value: (v, r) => r.q * v.C },
        { name: 'oldUnits', value: (v, r) => (r.q * 0.5) / 0.613 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the wind force perpendicular to the panels.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'coefficientLeftOut', value: (v, r) => r.q * v.a * v.b },
        { name: 'groundArea', value: (v, r) => r.U },
        { name: 'sine', value: (v, r) => r.F * Math.sin((v.t * Math.PI) / 180) },
        { name: 'dividedByCosine', value: (v, r) => r.F / Math.cos((v.t * Math.PI) / 180) ** 3 },
        { name: 'gustTwice', value: (v, r) => r.F * 0.85 },
        { name: 'halfArea', value: (v, r) => r.F / 2 },
        { name: 'halfMore', value: (v, r) => r.F * 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'The panels and the frame weigh {W} kN. The frame stands on {n} anchors that share the uplift evenly. Determine the tension in an anchor with the load combination 0.9D + 1.0W.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noWeight', value: (v, r) => r.U / v.n },
        { name: 'weightAdded', value: (v, r) => (r.U + 0.9 * v.W) / v.n },
        { name: 'fullForce', value: (v, r) => (r.F - 0.9 * v.W) / v.n },
        { name: 'windFactor', value: (v, r) => (1.6 * r.U - 0.9 * v.W) / v.n },
        { name: 'oldServiceWind', value: (v, r) => (0.6 * r.U - 0.6 * v.W) / v.n },
        { name: 'halfAnchors', value: (v, r) => (2 * (r.U - 0.9 * v.W)) / v.n },
        { name: 'fullWeight', value: (v, r) => (r.U - 1.2 * v.W) / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `q = 0.613(${v.Kz})(1.0)(0.85)(${v.V})² = ${g(1000 * r.q)} Pa = ${say(r.q)} kPa.`,
    `The panels have ${v.a}(${v.b}) = ${g(v.a * v.b)} m². F = ${g(r.q)}(${v.C})(${g(v.a * v.b)}) = ${say(r.F)} kN, perpendicular to the panels.`,
    `The upward part is ${g(r.F)} cos ${v.t}° = ${g(r.U)} kN. The weight helps, so it counts with only 0.9: T = [${g(r.U)} − 0.9(${v.W})]/${v.n} = ${say(r.T)} kN. The wind speed of NSCP 2015 is already for strength design, so the wind has a factor of 1.0. The horizontal part of the force also bends the posts.`,
  ],

  refs: ['NSCP 2015 Section 207: wind on open structures', 'NSCP 2015 Section 203: load combinations'],

  // Hand-solved: 70 m/s, 0.85: 2.170173 kPa; 1.4 x 30 m^2: 91.1473; cos 10: 89.7626 - 9 = 80.7626; by 6.
  reference_instance: { vars: { V: 70, Kz: 0.85, C: 1.4, a: 5, b: 6, t: 10, W: 10, n: 6 }, answers: ['2.17', '91.1', '13.5'] },

  status: 'verified',
  bank_version: null,
};
