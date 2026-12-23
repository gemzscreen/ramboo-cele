// HGE-SOIL-STOKES-001 — grains settling in a jar: speed, largest grain left above a depth, time for clay grains.
// Situation. Original scenario and wording (ROADMAP §3).
import { stokesSettling } from '../../../js/models/stokesSettling.js';
import { figStokesJar } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-STOKES-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.grain-size',
  archetype: 'Grains settling in a jar: speed, largest grain left above a depth, time for clay grains',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    mu: { min: 0.8, max: 1.1, step: 0.1, unit: '10⁻³ Pa·s' },
    Gs: { min: 2.61, max: 2.73, step: 0.04, unit: '' },
    L: { min: 80, max: 180, step: 20, unit: 'mm' },
    t: { min: 2, max: 60, step: 1, unit: 'minutes' },
    d2: { min: 2, max: 5, step: 1, unit: '10⁻³ mm' },
  },
  constraints: [
    { rule: 'the grain is 6 to 40 thousandths of a millimeter', test: (v) => { let r; try { r = stokesSettling(v); } catch { return false; } return r.d >= 6 && r.d <= 40; } },
  ],

  stem: 'Fine soil is stirred into a tall jar of water and left to settle. Grains of all sizes start evenly spread through the water. The water has a viscosity of {mu} × 10⁻³ Pa·s and a unit weight of 9.81 kN/m³, and the grains have a specific gravity of {Gs}. Take the grains as spheres that follow Stokes’ law, v = (γ<sub>s</sub> − γ<sub>w</sub>)d²/(18μ).',

  figure: figStokesJar,
  model: stokesSettling,
  live: null,

  items: [
    {
      ask: 'A grain starts at the surface and is {L} mm down after {t} minutes. Determine its speed.',
      pick: 'v1', unit: 'mm/s', sig: 3,
      distractors: [
        { name: 'leftInMinutes', value: (v, r) => v.L / v.t },
        { name: 'halvedAsMean', value: (v, r) => r.v1 / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.v1 },
        { name: 'took100SecondsPerMinute', value: (v, r) => v.L / (100 * v.t) },
      ],
    },
    {
      ask: 'What is the diameter of this grain?',
      pick: 'd', unit: '× 10⁻³ mm', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => r.d * Math.sqrt((v.Gs - 1) / v.Gs) },
        { name: 'gaveRadius', value: (v, r) => r.d / 2 },
        { name: 'usedRadiusFormula', value: (v, r) => r.d * Math.sqrt(0.5) },
        { name: 'doubledDiameter', value: (v, r) => 2 * r.d },
        { name: 'addedWater', value: (v, r) => r.d * Math.sqrt((v.Gs - 1) / (v.Gs + 1)) },
        { name: 'leftOutRootOfTwo', value: (v, r) => r.d * Math.SQRT2 },
      ],
    },
    {
      ask: 'How long is it until no grain of {d2} × 10⁻³ mm or larger is left in the top {L} mm?',
      pick: 't2', unit: 'minutes', sig: 3,
      distractors: [
        { name: 'scaledWithDiameter', value: (v, r) => (v.t * r.d) / v.d2 },
        { name: 'scaledWithCube', value: (v, r) => v.t * (r.d / v.d2) ** 3 },
        { name: 'leftOutWater', value: (v, r) => (r.t2 * (v.Gs - 1)) / v.Gs },
        { name: 'usedNineForEighteen', value: (v, r) => r.t2 / 2 },
        { name: 'usedRadius', value: (v, r) => 4 * r.t2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Speed: ${v.L}/[${v.t}(60)] = ${say(r.v1)} mm/s.`,
    `γ<sub>s</sub> − γ<sub>w</sub> = 9810(${v.Gs} − 1) = ${g(9810 * (v.Gs - 1))} N/m³.`,
    `d² = 18μv/(γ<sub>s</sub> − γ<sub>w</sub>) = 18(${g(v.mu / 1000)})(${g(r.v1 / 1000)})/${g(9810 * (v.Gs - 1))} = ${g(r.d ** 2)} × 10⁻¹² m².`,
    `d = ${g(r.d)} × 10⁻⁶ m = ${say(r.d)} × 10⁻³ mm.`,
    `The time to fall the same depth goes with 1/d²: t = ${v.t}(${g(r.d)}/${v.d2})² = ${say(r.t2)} minutes. By then even the grains that started at the surface have passed ${v.L} mm.`,
  ],

  refs: ['Stokes’ law and the hydrometer test'],

  // Hand-solved: 120/600 = 0.2; 18(0.001)(0.0002)/16 186.5 = 2.2241 × 10⁻¹⁰, 14.9; 10(14.913/2)² = 556.
  reference_instance: { vars: { mu: 1, Gs: 2.65, L: 120, t: 10, d2: 2 }, answers: ['0.200', '14.9', '556'] },

  status: 'verified',
  bank_version: null,
};
