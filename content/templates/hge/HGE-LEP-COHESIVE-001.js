// HGE-LEP-COHESIVE-001 — wall with a cohesive backfill: depth of the tension crack, pressure at the base, active thrust.
// Situation. Original scenario and wording (ROADMAP §3).
import { cohesiveBackfill } from '../../../js/models/cohesiveBackfill.js';
import { figCohesiveBackfill } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-LEP-COHESIVE-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.rankine',
  archetype: 'Wall with a cohesive backfill: depth of the tension crack, pressure at the base, active thrust',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 5, max: 8, step: 0.5, unit: 'm' },
    c: { min: 5, max: 15, step: 1, unit: 'kPa' },
    phi: { min: 18, max: 30, step: 2, unit: '°' },
    gamma: { min: 16.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'tension zone between 12% and 50% of the height', test: (v) => { const k = cohesiveBackfill(v).zc / v.H; return k >= 0.12 && k <= 0.5; } },
  ],

  stem: 'A smooth vertical wall {H} m high holds a level backfill of clayey sand with a unit weight of {gamma} kN/m³, a cohesion of {c} kPa and a friction angle of {phi}°. There is no water and no surcharge. Use Rankine’s active pressure, and assume that a dry crack forms where the soil would be in tension, so that this part does not act on the wall.',

  figure: figCohesiveBackfill,
  model: cohesiveBackfill,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the tension crack.',
      pick: 'zc', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutPressureCoefficient', value: (v, r) => (2 * v.c) / v.gamma },
        { name: 'leftOutTheFactorTwo', value: (v, r) => r.zc / 2 },
        { name: 'usedCoefficientWithoutRoot', value: (v, r) => r.zc / r.root },
        { name: 'multipliedByRoot', value: (v, r) => (2 * v.c * r.root) / v.gamma },
        { name: 'usedPassiveDirectionTwice', value: (v, r) => (4 * v.c) / v.gamma },
      ],
    },
    {
      ask: 'Determine the active pressure at the base of the wall.',
      pick: 'base', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutCohesion', value: (v, r) => v.gamma * v.H * r.Ka },
        { name: 'usedCoefficientWithoutRoot', value: (v, r) => v.gamma * v.H * r.Ka - 2 * v.c * r.Ka },
        { name: 'leftOutTheFactorTwo', value: (v, r) => v.gamma * v.H * r.Ka - v.c * r.root },
        { name: 'addedCohesion', value: (v, r) => v.gamma * v.H * r.Ka + 2 * v.c * r.root },
        { name: 'usedAtRestCoefficient', value: (v, r) => v.gamma * v.H * (1 - Math.sin((v.phi * Math.PI) / 180)) },
        { name: 'leftOutRootInCohesion', value: (v, r) => r.Ka * v.gamma * v.H - 2 * v.c },
      ],
    },
    {
      ask: 'Determine the active thrust on the wall for each metre of its length.',
      pick: 'P', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'spreadOverTheFullHeight', value: (v, r) => (r.base * v.H) / 2 },
        { name: 'countedTheTension', value: (v, r) => (r.base * v.H) / 2 - (v.c * r.root) * v.H },
        { name: 'leftOutCohesion', value: (v, r) => (v.gamma * v.H ** 2 * r.Ka) / 2 },
        { name: 'leftOutTheHalf', value: (v, r) => 2 * r.P },
        { name: 'usedCrackDepth', value: (v, r) => (r.base * r.zc) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − φ/2) = tan²(45° − ${v.phi / 2}°) = ${g(r.Ka)}, and √K<sub>a</sub> = ${g(r.root)}.`,
    `The pressure at depth z is γzK<sub>a</sub> − 2c√K<sub>a</sub>. It is zero at z = 2c/(γ√K<sub>a</sub>) = 2(${v.c})/[${v.gamma}(${g(r.root)})] = ${f(r.zc)} m.`,
    `At the base: ${v.gamma}(${v.H})(${g(r.Ka)}) − 2(${v.c})(${g(r.root)}) = ${f(r.base)} kPa.`,
    `The pressure on the wall is a triangle from the bottom of the crack to the base: P = ½(${g(r.base)})(${v.H} − ${g(r.zc)}) = ${f(r.P)} kN/m.`,
  ],

  refs: ['Rankine active pressure with cohesion: σa = γzKa − 2c√Ka; tension crack zc = 2c/(γ√Ka)'],

  // Hand-solved: Ka = 1/3; zc = 20/(18 × 0.57735) = 1.925; base = 36 - 11.547 = 24.45; P = 24.45(4.0755)/2 = 49.83.
  reference_instance: { vars: { H: 6, c: 10, phi: 30, gamma: 18 }, answers: ['1.92', '24.5', '49.8'] },

  status: 'verified',
  bank_version: null,
};
