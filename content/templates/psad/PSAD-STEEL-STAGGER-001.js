// PSAD-STEEL-STAGGER-001 — flat bar with staggered bolt holes: net width, critical net area, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { staggeredHoles } from '../../../js/models/staggeredHoles.js';
import { figStaggeredBar } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-STAGGER-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.tension-members',
  archetype: 'Flat bar with staggered bolt holes: net width, critical net area, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 200, max: 300, step: 10, unit: 'mm' },
    t: { min: 10, max: 20, step: 2, unit: 'mm' },
    g: { min: 60, max: 90, step: 5, unit: 'mm' },
    s: { min: 30, max: 80, step: 5, unit: 'mm' },
    dh: { min: 20, max: 26, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: 'the outer holes are 35 to 65 mm from the edges', test: (v) => v.b - 2 * v.g >= 70 && v.b - 2 * v.g <= 130 },
    { rule: 'the two paths differ by at least 3 mm of width', test: (v) => { let r; try { r = staggeredHoles(v); } catch { return false; } return Math.abs(r.zig - r.straight) >= 3; } },
  ],

  stem: 'A flat steel bar {b} mm wide and {t} mm thick is in tension. It is bolted along three lines parallel to the pull, {g} mm apart, with the middle line on the axis of the bar. The bolts of the two outer lines are side by side. Those of the middle line are shifted by {s} mm along the pull, and are halfway between the pairs of outer bolts. Take each hole as {dh} mm wide in the net section, with the allowance for damage already included. The steel has F<sub>y</sub> = 345 MPa and F<sub>u</sub> = 450 MPa. The whole net area is effective. Use LRFD, and leave out block shear and the bolts.',

  figure: figStaggeredBar,
  model: staggeredHoles,
  live: null,

  items: [
    {
      ask: 'Determine the net width along the zigzag path through three holes.',
      pick: 'zig', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutStagger', value: (v, r) => v.b - 3 * v.dh },
        { name: 'countedOneDiagonal', value: (v, r) => v.b - 3 * v.dh + r.add },
        { name: 'usedTwoG', value: (v, r) => v.b - 3 * v.dh + (v.s * v.s) / v.g },
        { name: 'deductedTwoHoles', value: (v, r) => v.b - 2 * v.dh + 2 * r.add },
        { name: 'swappedSAndG', value: (v, r) => v.b - 3 * v.dh + (v.g * v.g) / (2 * v.s) },
      ],
    },
    {
      ask: 'Determine the critical net area.',
      pick: 'An', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedOtherPath', value: (v, r) => Math.max(r.zig, r.straight) * v.t },
        { name: 'leftOutStagger', value: (v, r) => (v.b - 3 * v.dh) * v.t },
        { name: 'usedGrossArea', value: (v, r) => v.b * v.t },
        { name: 'deductedOneHole', value: (v, r) => (v.b - v.dh) * v.t },
      ],
    },
    {
      ask: 'Determine the design tensile strength of the bar.',
      pick: 'Pu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedYielding', value: (v, r) => r.yielding },
        { name: 'leftOutFactor', value: (v, r) => r.rupture / 0.75 },
        { name: 'usedOtherPath', value: (v, r) => (0.3375 * v.t * Math.max(r.zig, r.straight)) },
        { name: 'usedYieldOnNet', value: (v, r) => (0.9 * 345 * r.An) / 1000 },
        { name: 'leftOutStagger', value: (v, r) => 0.3375 * v.t * (v.b - 3 * v.dh) },
      ],
    },
  ],

  solution: (v, r) => [
    `Each diagonal of the path adds s²/(4g) = ${v.s}²/[4(${v.g})] = ${g(r.add)} mm.`,
    `Zigzag path, three holes and two diagonals: ${v.b} − 3(${v.dh}) + 2(${g(r.add)}) = ${say(r.zig)} mm.`,
    `Straight path, two outer holes: ${v.b} − 2(${v.dh}) = ${g(r.straight)} mm. The ${r.zig < r.straight ? 'zigzag' : 'straight'} path is narrower, so A<sub>n</sub> = ${g(r.net)}(${v.t}) = ${say(r.An)} mm².`,
    `Rupture: 0.75F<sub>u</sub>A<sub>n</sub> = 0.75(450)(${g(r.An)})/1000 = ${g(r.rupture)} kN. Yielding: 0.90F<sub>y</sub>A<sub>g</sub> = 0.90(345)(${v.b * v.t})/1000 = ${g(r.yielding)} kN.`,
    `The smaller value governs: ${say(r.Pu)} kN.`,
  ],

  refs: ['NSCP 2015 Section 502.4.3 — net area', 'NSCP 2015 Section 504.2 — tensile strength'],

  // Hand-solved: 240 − 66 + 2(8.9286) = 191.86, below 196; × 12 = 2302.3; 0.3375(2302.3) = 777.0, below 894.2.
  reference_instance: { vars: { b: 240, t: 12, g: 70, s: 50, dh: 22 }, answers: ['192', '2300', '777'] },

  status: 'verified',
  bank_version: null,
};
