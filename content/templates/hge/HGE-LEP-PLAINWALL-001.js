// HGE-LEP-PLAINWALL-001 — plain concrete gravity wall: thrust, place of the resultant, pressure under the toe.
// Situation. Original scenario and wording (ROADMAP §3).
import { plainWall } from '../../../js/models/plainWall.js';
import { figPlainWall } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-PLAINWALL-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Plain concrete gravity wall: thrust, place of the resultant, pressure under the toe',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 3, max: 5.5, step: 0.5, unit: 'm' },
    a: { min: 0.4, max: 0.8, step: 0.1, unit: 'm' },
    b: { min: 1.6, max: 3.4, step: 0.1, unit: 'm' },
    g: { min: 16.5, max: 18.5, step: 0.5, unit: 'kN/m³' },
    f: { min: 28, max: 36, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the whole base presses, and the resultant is off the center', test: (v) => { let r; try { r = plainWall(v); } catch { return false; } return r.e >= 0.06 * v.b && r.e <= 0.96 * v.b / 6; } },
    { rule: 'the wall has a normal shape', test: (v) => v.b >= 0.4 * v.H && v.b <= 0.72 * v.H },
  ],

  stem: 'A gravity wall of plain concrete is {H} m high, {a} m wide at the top and {b} m wide at the base. Its back is vertical and smooth, and its front slopes. It holds dry sand up to its top, with a level surface, a unit weight of {g} kN/m³ and a friction angle of {f}°. Concrete weighs 24 kN/m³. Leave out the soil in front of the wall. Consider 1 m of wall.',

  figure: figPlainWall,
  model: plainWall,
  live: null,

  items: [
    {
      ask: 'Determine the active thrust of the sand on the wall.',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Pa },
        { name: 'usedPassive', value: (v, r) => (v.g * v.H * v.H) / (2 * r.Ka) },
        { name: 'usedAtRest', value: (v, r) => ((1 - Math.sin((v.f * Math.PI) / 180)) * v.g * v.H * v.H) / 2 },
        { name: 'leftOutCoefficient', value: (v, r) => (v.g * v.H * v.H) / 2 },
        { name: 'leftOutSquare', value: (v, r) => r.Pa / v.H },
        { name: 'usedRootOfCoefficient', value: (v, r) => (Math.sqrt(r.Ka) * v.g * v.H * v.H) / 2 },
      ],
    },
    {
      ask: 'How far from the toe does the resultant force cross the base?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveEccentricity', value: (v, r) => r.e },
        { name: 'leftOutThrust', value: (v, r) => r.Mr / r.W },
        { name: 'gaveDistanceFromHeel', value: (v, r) => v.b - r.x },
        { name: 'usedHalfOfHeight', value: (v, r) => (r.Mr - (r.Pa * v.H) / 2) / r.W },
        { name: 'tookMiddle', value: (v, r) => v.b / 2 },
        { name: 'tookThirdPoint', value: (v, r) => v.b / 3 },
      ],
      valid: (x) => x > 0.05,
    },
    {
      ask: 'Determine the largest pressure of the base on the soil.',
      pick: 'toe', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveMeanPressure', value: (v, r) => r.W / v.b },
        { name: 'gaveHeel', value: (v, r) => r.heel },
        { name: 'usedThreeTimes', value: (v, r) => (r.W / v.b) * (1 + (3 * r.e) / v.b) },
        { name: 'usedLiftedFormula', value: (v, r) => (2 * r.W) / (3 * r.x) },
        { name: 'doubledMean', value: (v, r) => (2 * r.W) / v.b },
        { name: 'usedDistanceAsEccentricity', value: (v, r) => (r.W / v.b) * ((6 * r.x) / v.b - 1) },
        { name: 'usedTwelve', value: (v, r) => (r.W / v.b) * (1 + (12 * r.e) / v.b) },
      ],
      valid: (x, v, r) => x > 2 && Math.abs(x - r.toe) >= 0.05 * r.toe,
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.f}°/2) = ${g(r.Ka)}. Thrust: ½(${g(r.Ka)})(${v.g})(${v.H})² = ${say(r.Pa)} kN, ${g(v.H / 3)} m above the base.`,
    `Weights: 24(${v.a})(${v.H}) = ${g(r.w1)} kN at ${g(v.b - v.a / 2)} m from the toe, and 24(${g(v.b - v.a)})(${v.H})/2 = ${g(r.w2)} kN at ${g((2 * (v.b - v.a)) / 3)} m. Total ${g(r.W)} kN.`,
    `Moments about the toe: ${g(r.Mr)} − ${g(r.Pa)}(${g(v.H / 3)}) = ${g(r.Mr - r.Mo)} kN·m. Resultant: ${g(r.Mr - r.Mo)}/${g(r.W)} = ${say(r.x)} m from the toe.`,
    `Eccentricity: ${g(v.b / 2)} − ${g(r.x)} = ${g(r.e)} m, less than b/6 = ${g(v.b / 6)} m. Pressure at the toe: (${g(r.W)}/${v.b})[1 + 6(${g(r.e)})/${v.b}] = ${say(r.toe)} kPa.`,
  ],

  refs: ['Soil mechanics: gravity retaining walls'],

  // Hand-solved: ½(1/3)(18)(16) = 48.0; (191.36 − 64)/134.4 = 0.948; 61.09[1 + 6(0.15238)/2.2] = 86.5.
  reference_instance: { vars: { H: 4, a: 0.6, b: 2.2, g: 18, f: 30 }, answers: ['48.0', '0.948', '86.5'] },

  status: 'verified',
  bank_version: null,
};
