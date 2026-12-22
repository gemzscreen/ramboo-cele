// HGE-LEP-RANKINE-001 — active thrust on a retaining wall with a surcharge, Rankine.
// Situation. Original scenario and wording (ROADMAP §3).
import { rankineWall } from '../../../js/models/rankineWall.js';
import { figRetainingWall } from '../../../js/figures/earthworks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-LEP-RANKINE-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.rankine',
  archetype: 'Rankine active pressure with surcharge: base pressure, thrust, line of action',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 8, step: 0.5, unit: 'm' },
    gamma: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    phi: { min: 28, max: 36, step: 1, unit: '°' },
    q: { min: 10, max: 40, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'resultant at least 4% of the height above the third point', test: (v) => rankineWall(v).y / v.H >= 0.36 },
  ],

  stem: 'A smooth vertical retaining wall {H} m high holds dry sand with a level surface. The sand has a unit weight of {gamma} kN/m³ and an angle of internal friction of {phi}°. '
    + 'Vehicles parked on the backfill are treated as a uniform surcharge of {q} kPa. The wall yields enough for the active state to develop. Use the Rankine theory and consider one metre of wall.',

  figure: figRetainingWall,
  model: rankineWall,
  live: null,

  items: [
    {
      ask: 'Determine the active pressure at the base of the wall.',
      pick: 'base', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'ignoredTheSurcharge', value: (v, r) => r.ps },
        { name: 'didNotReduceSurcharge', value: (v, r) => r.ps + v.q },
        { name: 'usedAtRestCoefficient', value: (v, r) => (r.base * r.K0) / r.Ka },
        { name: 'gaveVerticalStress', value: (v, r) => r.base / r.Ka },
        { name: 'usedTanInsteadOfTanSquared', value: (v, r) => r.base / Math.sqrt(r.Ka) },
      ],
    },
    {
      ask: 'Determine the total active thrust on the wall per metre of length.',
      pick: 'P', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'ignoredTheSurcharge', value: (v, r) => r.Ps },
        { name: 'tookSurchargeAsTriangle', value: (v, r) => r.Ps + r.Pq / 2 },
        { name: 'usedBasePressureOverFullHeight', value: (v, r) => r.base * v.H },
        { name: 'didNotReduceSurcharge', value: (v, r) => r.Ps + v.q * v.H },
        { name: 'usedAtRestCoefficient', value: (v, r) => (r.P * r.K0) / r.Ka },
      ],
    },
    {
      ask: 'How far above the base does the total active thrust act?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookThirdPoint', value: (v) => v.H / 3 },
        { name: 'tookMidHeight', value: (v) => v.H / 2 },
        { name: 'measuredFromTop', value: (v, r) => v.H - r.y },
        { name: 'averagedTheTwoArms', value: (v) => (v.H / 2 + v.H / 3) / 2 },
        { name: 'swappedTheArms', value: (v, r) => (r.Pq * (v.H / 3) + r.Ps * (v.H / 2)) / r.P },
      ],
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = (1 − sin ${v.phi}°)/(1 + sin ${v.phi}°) = ${g(r.Ka)}.`,
    `Pressure from the surcharge, the same at every depth: K<sub>a</sub>q = ${g(r.Ka)}(${v.q}) = ${g(r.pq)} kPa. Pressure from the sand at the base: K<sub>a</sub>γH = ${g(r.Ka)}(${v.gamma})(${v.H}) = ${g(r.ps)} kPa.`,
    `Pressure at the base: ${g(r.pq)} + ${g(r.ps)} = ${f(r.base)} kPa.`,
    `Thrust: the rectangle gives ${g(r.pq)}(${v.H}) = ${g(r.Pq)} kN/m and the triangle gives ½(${g(r.ps)})(${v.H}) = ${g(r.Ps)} kN/m. Total P<sub>a</sub> = ${f(r.P)} kN per metre of wall.`,
    `Moments about the base: y = [${g(r.Pq)}(${v.H}/2) + ${g(r.Ps)}(${v.H}/3)]/${g(r.P)} = ${f(r.y)} m. It is above the third point because of the surcharge.`,
  ],

  refs: ['Rankine active coefficient: Ka = (1 − sin φ)/(1 + sin φ)', 'Uniform surcharge adds a constant pressure Ka q'],

  // Hand-solved: Ka = 1/3; base = 5 + 36 = 41 kPa; P = 30 + 108 = 138 kN; y = (30(3) + 108(2))/138 = 306/138 = 2.2174 m.
  reference_instance: { vars: { H: 6, gamma: 18, phi: 30, q: 15 }, answers: ['41.0', '138', '2.22'] },

  status: 'verified',
  bank_version: null,
};
