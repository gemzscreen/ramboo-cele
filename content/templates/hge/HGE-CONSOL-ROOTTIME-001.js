// HGE-CONSOL-ROOTTIME-001 — consolidation test with the square root of time: coefficient of consolidation, permeability, time in the field.
// Situation. Original scenario and wording (ROADMAP §3).
import { rootTime } from '../../../js/models/rootTime.js';
import { figRootTime } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-ROOTTIME-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Consolidation test with the square root of time: coefficient of consolidation, permeability, time in the field',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 18, max: 26, step: 1, unit: 'mm' },
    t: { min: 2, max: 25, step: 0.5, unit: 'min' },
    m: { min: 0.1, max: 1, step: 0.05, unit: '× 10⁻³ m²/kN' },
    H: { min: 3, max: 10, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'a common clay', test: (v) => { let r; try { r = rootTime(v); } catch { return false; } return r.c >= 1 && r.c <= 15; } },
    { rule: 'years and not decades', test: (v) => { let r; try { r = rootTime(v); } catch { return false; } return r.y >= 0.25 && r.y <= 12; } },
  ],

  stem: 'A clay sample is tested in a ring, with drains at its top and bottom. Its mean height during one load step is {h} mm. On the plot against the square root of time, 90% consolidation is reached after {t} minutes. For this load step the coefficient of volume compressibility is {m} × 10⁻³ m²/kN. The time factor for 90% is 0.848.',

  figure: figRootTime,
  model: rootTime,
  live: null,

  items: [
    {
      ask: 'What is the coefficient of consolidation?',
      pick: 'c', unit: 'm²/year', sig: 3,
      distractors: [
        { name: 'fullHeight', value: (v, r) => 4 * r.c },
        { name: 'factorForHalf', value: (v, r) => (r.c * 0.197) / 0.848 },
        { name: 'factorLeftOut', value: (v, r) => r.c / 0.848 },
        { name: 'quarterHeight', value: (v, r) => r.c / 4 },
        { name: 'half', value: (v, r) => r.c / 2 },
        { name: 'double', value: (v, r) => 2 * r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'What is the permeability of the clay in this test?',
      pick: 'k', unit: '× 10⁻¹⁰ m/s', sig: 3,
      distractors: [
        { name: 'waterWeightLeftOut', value: (v, r) => r.k / 9.81 },
        { name: 'fullHeight', value: (v, r) => 4 * r.k },
        { name: 'factorForHalf', value: (v, r) => (r.k * 0.197) / 0.848 },
        { name: 'waterWeightTwice', value: (v, r) => r.k * 9.81 },
        { name: 'quarterHeight', value: (v, r) => r.k / 4 },
        { name: 'half', value: (v, r) => r.k / 2 },
        { name: 'double', value: (v, r) => 2 * r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
    {
      ask: 'In the ground this clay is {H} m thick and lies between two layers of sand. How long does 90% of the consolidation take there?',
      pick: 'y', unit: 'years', sig: 3,
      distractors: [
        { name: 'drainsOneWay', value: (v, r) => 4 * r.y },
        { name: 'factorForHalf', value: (v, r) => (r.y * 0.197) / 0.848 },
        { name: 'factorLeftOut', value: (v, r) => r.y / 0.848 },
        { name: 'quarter', value: (v, r) => r.y / 4 },
        { name: 'half', value: (v, r) => r.y / 2 },
        { name: 'double', value: (v, r) => 2 * r.y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `The water leaves at both faces, so the longest way is ${v.h}/2 = ${g(v.h / 2)} mm. c<sub>v</sub> = 0.848(${g(v.h / 2)})²/${v.t} = ${g((0.212 * v.h * v.h) / v.t)} mm²/min. A year has 525,600 minutes, so c<sub>v</sub> = ${say(r.c)} m²/year.`,
    `k = c<sub>v</sub>m<sub>v</sub>γ<sub>w</sub>. In m²/s, c<sub>v</sub> = ${g((0.212 * v.h * v.h) / v.t / 6)} × 10⁻⁷. k = ${g((0.212 * v.h * v.h) / v.t / 6)} × 10⁻⁷(${v.m} × 10⁻³)(9.81) = ${g(r.k)} × 10⁻¹⁰, say ${say(r.k)} × 10⁻¹⁰ m/s.`,
    `The layer also drains at both faces: t = 0.848(${g(v.H / 2)})²/${g(r.c)} = ${say(r.y)} years. The same follows from the squares of the heights: ${v.t} min(${1000 * v.H}/${v.h})². In the field thin sand seams often make it faster.`,
  ],

  refs: ['Soil mechanics: square root of time method (Taylor)'],

  // Hand-solved: 0.848(100)/8 = 10.6 mm2/min = 5.57136 m2/year; 1.766667e-7(0.4e-3)(9.81) = 6.9324e-10; 0.848(9)/5.57136 = 1.369863.
  reference_instance: { vars: { h: 20, t: 8, m: 0.4, H: 6 }, answers: ['5.57', '6.93', '1.37'] },

  status: 'verified',
  bank_version: null,
};
