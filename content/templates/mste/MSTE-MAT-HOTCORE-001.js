// MSTE-MAT-HOTCORE-001 — thick foundation: highest temperature of the fresh concrete.
// Single item. Original scenario and wording (ROADMAP §3).
import { hotCore } from '../../../js/models/hotCore.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-HOTCORE-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Thick foundation: highest temperature of the fresh concrete',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 300, max: 420, step: 10, unit: 'kg/m³' },
    H: { min: 250, max: 340, step: 10, unit: 'kJ/kg' },
    c: { min: 1, max: 1.1, step: 0.05, unit: 'kJ/(kg·K)' },
    m: { min: 2350, max: 2450, step: 50, unit: 'kg/m³' },
    Tm: { min: 70, max: 75, step: 5, unit: '°C' },
  },
  constraints: [
    { rule: 'the placing temperature can be reached on site', test: (v) => { let r; try { r = hotCore(v); } catch { return false; } return r.Tp >= 18 && r.Tp <= 33; } },
  ],

  stem: 'A foundation block is so thick that its core loses no heat in the first days. The concrete has {C} kg of cement in each cubic meter, and this cement gives off {H} kJ/kg in that time. The concrete has a density of {m} kg/m³ and a specific heat of {c} kJ/(kg·K). The core must not get hotter than {Tm}°C.',

  figure: null,
  model: hotCore,
  live: null,

  items: [
    {
      ask: 'What is the highest temperature that the fresh concrete may have when it is placed?',
      pick: 'Tp', unit: '°C', sig: 3,
      distractors: [
        { name: 'riseInstead', value: (v, r) => r.dT },
        { name: 'likeWater', value: (v, r) => v.Tm - (v.C * v.H) / (v.m * 4.19) },
        { name: 'halfRise', value: (v, r) => v.Tm - r.dT / 2 },
        { name: 'leftOutHeatCapacity', value: (v, r) => v.Tm - r.dT * v.c * 0.9 },
        { name: 'halfAnswer', value: (v, r) => r.Tp / 2 },
        { name: 'smallCement', value: (v, r) => v.Tm - 1.2 * r.dT },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Tp) >= 0.05 * r.Tp,
    },
  ],

  solution: (v, r) => [
    `Heat in one cubic meter: ${v.C}(${v.H}) = ${g(v.C * v.H)} kJ.`,
    `Rise: ${g(v.C * v.H)}/[${v.m}(${v.c})] = ${g(r.dT)}°C.`,
    `Highest placing temperature: ${v.Tm} − ${g(r.dT)} = ${say(r.Tp)}°C. Chilled water or ice, or fly ash in place of part of the cement, helps to stay below it.`,
  ],

  refs: ['Materials: heat of hydration in mass concrete'],

  // Hand-solved: 70 - 45.
  reference_instance: { vars: { C: 360, H: 300, c: 1, m: 2400, Tm: 70 }, answers: ['25.0'] },

  status: 'verified',
  bank_version: null,
};
