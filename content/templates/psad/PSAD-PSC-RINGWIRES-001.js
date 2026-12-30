// PSAD-PSC-RINGWIRES-001 — round water tank with wound wires: ring pull, prestress for one meter of height, spacing of the wires.
// Situation. Original scenario and wording (ROADMAP §3).
import { ringWires } from '../../../js/models/ringWires.js';
import { figRingWires } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-RINGWIRES-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Round water tank with wound wires: ring pull, prestress for one meter of height, spacing of the wires',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 14, max: 30, step: 1, unit: 'm' },
    H: { min: 4, max: 8, step: 0.5, unit: 'm' },
    t: { min: 180, max: 250, step: 10, unit: 'mm' },
    w: { min: 5, max: 8, step: 1, unit: 'mm' },
    c: { min: 1.4, max: 1.8, step: 0.1, unit: 'MPa' },
    fs: { min: 850, max: 1000, step: 25, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the wires are 15 to 70 mm apart', test: (v) => { let r; try { r = ringWires(v); } catch { return false; } return r.s >= 15 && r.s <= 70; } },
    { rule: 'the water pull is 350 to 900 kN', test: (v) => { let r; try { r = ringWires(v); } catch { return false; } return r.T >= 350 && r.T <= 900; } },
  ],

  stem: 'A round concrete water tank has an inside diameter of {D} m and holds water {H} m deep. Its wall is {t} mm thick and can slide on its base, so each ring of the wall carries the water by itself. High-strength wires {w} mm in diameter are wound around the wall in one layer. After all losses their stress is {fs} MPa. Water weighs 9.81 kN/m³.',

  figure: figRingWires,
  model: ringWires,
  live: null,

  items: [
    {
      ask: 'Determine the ring tension (hoop tension) from the water for 1 m of height at the bottom. Use the pressure at the bottom.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'diameterForRadius', value: (v, r) => 2 * r.T },
        { name: 'middleDepth', value: (v, r) => r.T / 2 },
        { name: 'leftOutRadius', value: (v, r) => 9.81 * v.H },
        { name: 'lengthwise', value: (v, r) => (9.81 * v.H * v.D) / 4 * 1.1 },
        { name: 'perimeter', value: (v, r) => 9.81 * v.H * v.D * Math.PI / 4 },
        { name: 'byThird', value: (v, r) => (2 * r.T) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'A compression of {c} MPa must stay in the concrete there when the tank is full. What prestress must the wires give for 1 m of height?',
      pick: 'Pe', unit: 'kN', sig: 3,
      distractors: [
        { name: 'waterOnly', value: (v, r) => r.T },
        { name: 'compressionOnly', value: (v, r) => v.c * v.t },
        { name: 'subtracted', value: (v, r) => Math.abs(r.T - v.c * v.t) },
        { name: 'compressionTwice', value: (v, r) => r.T + 2 * v.c * v.t },
        { name: 'halfWall', value: (v, r) => r.T + (v.c * v.t) / 2 },
        { name: 'leastPressure', value: (v, r) => r.T / 2 + v.c * v.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pe) >= 0.03 * r.Pe,
    },
    {
      ask: 'How far apart, center to center, must the wires be there?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'squareWire', value: (v, r) => (v.w * v.w * v.fs) / r.Pe },
        { name: 'waterOnly', value: (v, r) => (r.A * v.fs) / r.T },
        { name: 'twoLayers', value: (v, r) => 2 * r.s },
        { name: 'halfOnly', value: (v, r) => r.s / 2 },
        { name: 'compressionOnly', value: (v, r) => (r.A * v.fs) / (v.c * v.t) / 2 },
        { name: 'radiusForDiameter', value: (v, r) => 4 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `Pressure at the bottom: 9.81(${v.H}) = ${g(9.81 * v.H)} kN/m². T = pD/2 = ${g(9.81 * v.H)}(${v.D})/2 = ${say(r.T)} kN for each meter of height.`,
    `The full tank takes away T from the compression of the wall. What must stay is ${v.c}(${v.t})(1000)/1000 = ${g(v.c * v.t)} kN. P = ${g(r.T)} + ${g(v.c * v.t)} = ${say(r.Pe)} kN.`,
    `One wire gives (π/4)(${v.w})²(${v.fs})/1000 = ${g((r.A * v.fs) / 1000)} kN. Spacing: 1000(${g((r.A * v.fs) / 1000)})/${g(r.Pe)} = ${say(r.s)} mm. Higher up the pressure is smaller and the wires can be farther apart. Sprayed mortar covers them against rust.`,
  ],

  refs: ['Prestressed concrete: circular tanks'],

  // Hand-solved: 490.5; 690.5; 65.5.
  reference_instance: { vars: { D: 20, H: 4.5, t: 200, w: 7, c: 1.5, fs: 900 }, answers: ['441', '741', '46.7'] },

  status: 'verified',
  bank_version: null,
};
