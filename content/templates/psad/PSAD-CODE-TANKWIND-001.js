// PSAD-CODE-TANKWIND-001 — wind on a water tank on four posts: velocity pressure, wind force, uplift at the feet of the posts.
// Situation. Original scenario and wording (ROADMAP §3).
import { towerWind } from '../../../js/models/towerWind.js';
import { figTankWind } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-TANKWIND-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.wind-loads',
  archetype: 'Wind on a water tank on four posts: velocity pressure, wind force, uplift at the feet of the posts',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    K: { min: 0.9, max: 1.2, step: 0.05, unit: '' },
    V: { min: 55, max: 80, step: 5, unit: 'm/s' },
    G: { min: 0.85, max: 0.85, step: 0.01, unit: '' },
    C: { min: 0.6, max: 0.8, step: 0.05, unit: '' },
    D: { min: 3, max: 6, step: 0.5, unit: 'm' },
    h: { min: 2.5, max: 5, step: 0.5, unit: 'm' },
    H: { min: 10, max: 18, step: 1, unit: 'm' },
    b: { min: 3, max: 5, step: 0.5, unit: 'm' },
    W: { min: 60, max: 160, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the posts stand under the tank', test: (v) => v.b <= v.D && v.b >= 0.6 * v.D },
    { rule: 'the weight fits the size of the tank', test: (v) => v.W >= 0.45 * Math.PI * v.D * (v.h + v.D / 2) && v.W <= 1.1 * Math.PI * v.D * (v.h + v.D / 2) },
    { rule: 'the empty tank lifts a post', test: (v) => { let r; try { r = towerWind(v); } catch { return false; } return r.up >= 15; } },
  ],

  stem: 'An empty steel water tank is a cylinder {D} m in diameter and {h} m high, with a vertical axis. It stands on four braced posts at the corners of a square with sides of {b} m. The middle of the tank is {H} m above the feet of the posts. The empty tank weighs {W} kN. For the wind, V = {V} m/s, K<sub>z</sub> = {K} at the middle of the tank, K<sub>zt</sub> = 1.0, K<sub>d</sub> = 0.95 for a round tank, the gust factor is {G} and the force factor is C<sub>f</sub> = {C}. Leave out the wind on the posts and their weight.',

  figure: figTankWind,
  model: towerWind,
  live: null,

  items: [
    {
      ask: 'Determine the velocity pressure at the middle of the tank, from q = 0.613K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V² in N/m².',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDirectionality', value: (v, r) => r.q / 0.95 },
        { name: 'leftOutExposure', value: (v, r) => r.q / v.K },
        { name: 'leftOutBoth', value: (v, r) => r.q / 0.95 / v.K },
        { name: 'addedGustFactor', value: (v, r) => r.q * v.G },
        { name: 'usedHalfForDensity', value: (v, r) => (r.q * 0.5) / 0.613 },
        { name: 'usedForceFactor', value: (v, r) => r.q * v.C },
      ],
    },
    {
      ask: 'Determine the wind force on the tank.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutForceFactor', value: (v, r) => r.F / v.C },
        { name: 'leftOutGustFactor', value: (v, r) => r.F / v.G },
        { name: 'usedCurvedArea', value: (v, r) => r.F * Math.PI },
        { name: 'usedHalfOfCurvedArea', value: (v, r) => (r.F * Math.PI) / 2 },
        { name: 'usedRoundArea', value: (v, r) => (r.F * Math.PI * v.D) / (4 * v.h) },
        { name: 'leftOutBothFactors', value: (v, r) => r.F / v.C / v.G },
      ],
    },
    {
      ask: 'The wind blows square to one side of the square. With the full weight of the empty tank counted, determine the uplift that the foundation must hold at the foot of each windward post.',
      pick: 'up', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => r.couple },
        { name: 'gaveLeewardPost', value: (v, r) => r.down },
        { name: 'usedOnePostOnEachSide', value: (v, r) => r.M / v.b - v.W / 4 },
        { name: 'sharedByFour', value: (v, r) => Math.abs(r.M / (4 * v.b) - v.W / 4) },
        { name: 'usedHalfOfWeight', value: (v, r) => Math.abs(r.couple - v.W / 2) },
        { name: 'gaveBothPosts', value: (v, r) => r.couple * 2 - v.W / 2 },
        { name: 'usedDiagonal', value: (v, r) => r.M / (v.b * Math.SQRT2) - v.W / 4 },
      ],
      valid: (x) => x > 2,
    },
  ],

  solution: (v, r) => [
    `q = 0.613(${v.K})(1.0)(0.95)(${v.V})² = ${g(1000 * r.q)} N/m², or ${say(r.q)} kPa.`,
    `The wind sees a rectangle ${v.D} m by ${v.h} m: F = qGC<sub>f</sub>A = ${g(r.q)}(${v.G})(${v.C})(${g(v.D * v.h)}) = ${say(r.F)} kN.`,
    `Moment about the feet: ${g(r.F)}(${v.H}) = ${g(r.M)} kN·m. Two posts on each side resist it with an arm of ${v.b} m: ${g(r.M)}/[2(${v.b})] = ${g(r.couple)} kN at each foot.`,
    `Uplift at each windward foot: ${g(r.couple)} − ${v.W}/4 = ${say(r.up)} kN. Each leeward foot pushes down with ${g(r.down)} kN. An empty tank is the worst case for the anchor bolts.`,
  ],

  refs: ['NSCP 2015 Section 207: velocity pressure and wind on tanks and other structures'],

  // Hand-solved: 0.613(0.9)(0.95)(3600) = 1887 N/m²; 1.887(0.85)(0.7)(20) = 22.5; 22.45(14)/8 − 15 = 24.3.
  reference_instance: { vars: { K: 0.9, V: 60, G: 0.85, C: 0.7, D: 5, h: 4, H: 14, b: 4, W: 60 }, answers: ['1.89', '22.5', '24.3'] },

  status: 'verified',
  bank_version: null,
};
