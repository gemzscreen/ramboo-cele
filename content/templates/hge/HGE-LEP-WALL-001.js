// HGE-LEP-WALL-001 — gravity wall: safety against overturning and sliding, largest soil pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { gravityWall } from '../../../js/models/gravityWall.js';
import { figGravityWall } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-WALL-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Gravity wall: safety against overturning and sliding, largest soil pressure',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 0.4, max: 0.8, step: 0.1, unit: 'm' },
    B: { min: 1.8, max: 3.2, step: 0.1, unit: 'm' },
    H: { min: 3, max: 5, step: 0.5, unit: 'm' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    phi: { min: 30, max: 36, step: 1, unit: 'deg' },
    mu: { min: 0.45, max: 0.6, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'safety against sliding from 1.4 to 2.6', test: (v) => { let r; try { r = gravityWall(v); } catch { return false; } return r.FSs >= 1.4 && r.FSs <= 2.6; } },
    { rule: 'the toe is the more loaded edge, by 6% or more', test: (v) => { let r; try { r = gravityWall(v); } catch { return false; } return r.e >= 0.01 * v.B; } },
  ],

  stem: 'A concrete gravity wall is {H} m high, {b} m wide at the top and {B} m wide at the base. Its back is vertical and its front face slopes. It holds dry sand level with its top, with a unit weight of {g} kN/m³ and an angle of internal friction of {phi}°. Concrete weighs 23.5 kN/m³. The coefficient of friction between the base and the soil is {mu}. Use Rankine’s active pressure, and neglect the soil in front of the wall.',

  figure: figGravityWall,
  model: gravityWall,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety against overturning about the toe.',
      pick: 'FSo', unit: '', sig: 3,
      distractors: [
        { name: 'usedMidHeight', value: (v, r) => (r.RM * 3) / (r.Pa * v.H) / 1.5 },
        { name: 'putWedgeAtOneThird', value: (v, r) => (r.W1 * (v.B - v.b / 2) + (r.W2 * (v.B - v.b)) / 3) / r.OM },
        { name: 'leftOutWedge', value: (v, r) => (r.W1 * (v.B - v.b / 2)) / r.OM },
        { name: 'tookAllWeightAtMiddle', value: (v, r) => (r.W * v.B) / 2 / r.OM },
        { name: 'usedNetMoment', value: (v, r) => (r.RM - r.OM) / r.OM },
        { name: 'addedOverturningMoment', value: (v, r) => (r.RM + r.OM) / r.OM },
      ],
    },
    {
      ask: 'Determine the factor of safety against sliding.',
      pick: 'FSs', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => r.W / r.Pa },
        { name: 'leftOutWedge', value: (v, r) => (v.mu * r.W1) / r.Pa },
        { name: 'leftOutHalfInThrust', value: (v, r) => r.FSs / 2 },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.FSs },
        { name: 'tookFullRectangle', value: (v, r) => (v.mu * 23.5 * v.B * v.H) / r.Pa },
      ],
    },
    {
      ask: 'Determine the largest pressure of the base on the soil.',
      pick: 'qmax', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveAverage', value: (v, r) => r.W / v.B },
        { name: 'gaveSmallest', value: (v, r) => (2 * r.W) / v.B - r.qmax },
        { name: 'usedThreeTimesEccentricity', value: (v, r) => (r.W / v.B) * (1 + (3 * r.e) / v.B) },
        { name: 'usedTwelve', value: (v, r) => (r.W / v.B) * (1 + (12 * r.e) / v.B) },
        { name: 'doubledAverage', value: (v, r) => (2 * r.W) / v.B },
      ],
    },
  ],

  solution: (v, r) => [
    `Thrust: K<sub>a</sub> = tan²(45° − ${v.phi}°/2) = ${g(r.Ka)}, so P<sub>a</sub> = 0.5(${g(r.Ka)})(${v.g})(${v.H})² = ${g(r.Pa)} kN, at ${g(v.H / 3)} m above the base.`,
    `Weights for each meter: rectangle, 23.5(${v.b})(${v.H}) = ${g(r.W1)} kN at ${g(v.B - v.b / 2)} m from the toe. Triangle, 23.5(${g(v.B - v.b)})(${v.H})/2 = ${g(r.W2)} kN at ${g((2 * (v.B - v.b)) / 3)} m from the toe.`,
    `Overturning: resisting moment ${g(r.RM)} kN·m, overturning moment ${g(r.Pa)}(${g(v.H / 3)}) = ${g(r.OM)} kN·m. Factor of safety: ${say(r.FSo)}.`,
    `Sliding: ${v.mu}(${g(r.W)})/${g(r.Pa)} = ${say(r.FSs)}.`,
    `Resultant: (${g(r.RM)} − ${g(r.OM)})/${g(r.W)} = ${g(r.x)} m from the toe, so e = ${g(v.B / 2)} − ${g(r.x)} = ${g(r.e)} m, inside the middle third.`,
    `Largest pressure, at the toe: (${g(r.W)}/${v.B})[1 + 6(${g(r.e)})/${v.B}] = ${say(r.qmax)} kPa.`,
  ],

  refs: ['Rankine’s active earth pressure', 'Base pressure within the middle third: q = (V/B)(1 ± 6e/B)'],

  // Hand-solved: Pa = 45.33; W = 56.4 + 84.6 = 141; 219.96/60.44 = 3.639; 0.55(141)/45.33 = 1.711; e = 1.2 - 1.1313 = 0.0687; 58.75(1.1717) = 68.84.
  reference_instance: { vars: { b: 0.6, B: 2.4, H: 4, g: 17, phi: 30, mu: 0.55 }, answers: ['3.64', '1.71', '68.8'] },

  status: 'verified',
  bank_version: null,
};
