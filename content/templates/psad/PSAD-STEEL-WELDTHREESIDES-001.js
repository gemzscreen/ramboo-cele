// PSAD-STEEL-WELDTHREESIDES-001 — flat bar welded along two sides and across its end: strength of the side welds, of all welds, length with no end weld.
// Situation. Original scenario and wording (ROADMAP §3).
import { weldThreeSides } from '../../../js/models/weldThreeSides.js';
import { figWeldThreeSides } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-WELDTHREESIDES-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Flat bar welded along two sides and across its end: strength of the side welds, of all welds, length with no end weld',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 100, max: 250, step: 10, unit: 'mm' },
    l: { min: 100, max: 280, step: 10, unit: 'mm' },
    z: { min: 6, max: 12, step: 1, unit: 'mm' },
    F: { min: 300, max: 1300, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'side welds at least as long as the bar is wide', test: (v) => v.l >= v.b && v.l <= 2.5 * v.b },
    { rule: 'the two sums of the code differ clearly', test: (v) => { let r; try { r = weldThreeSides(v); } catch { return false; } return Math.abs(r.G - r.H) >= 0.02 * r.P; } },
    { rule: 'the pull is near the strength', test: (v) => { let r; try { r = weldThreeSides(v); } catch { return false; } return v.F >= 0.85 * r.P && v.F <= 0.99 * r.P; } },
    { rule: 'the side welds alone would need to be longer', test: (v) => { let r; try { r = weldThreeSides(v); } catch { return false; } return r.n >= 1.05 * v.l && r.n <= 100 * v.z; } },
  ],

  stem: 'A flat bar {b} mm wide laps over a gusset plate. It is joined by {z} mm fillet welds: one along each side, {l} mm long, and one across the whole end of the bar. The electrodes are E70 (F<sub>EXX</sub> = 482 MPa). The factored pull is {F} kN and acts along the axis of the bar. Use NSCP 2015 with LRFD and φ = 0.75. The plates are strong enough.',

  figure: figWeldThreeSides,
  model: weldThreeSides,
  live: null,

  items: [
    {
      ask: 'Determine the design strength of the two side welds alone.',
      pick: 'S', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneWeld', value: (v, r) => r.S / 2 },
        { name: 'noThroat', value: (v, r) => r.S / 0.707 },
        { name: 'noPhi', value: (v, r) => r.S / 0.75 },
        { name: 'noShearFactor', value: (v, r) => r.S / 0.6 },
        { name: 'allThree', value: (v, r) => r.G },
        { name: 'reduced', value: (v, r) => 0.85 * r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'Determine the design strength of all three welds together.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'otherSum', value: (v, r) => Math.min(r.G, r.H) },
        { name: 'bothGains', value: (v, r) => r.S + 1.5 * r.E },
        { name: 'allReduced', value: (v, r) => 0.85 * r.G },
        { name: 'sideOnly', value: (v, r) => r.S },
        { name: 'allRaised', value: (v, r) => 1.5 * r.G },
        { name: 'noPhi', value: (v, r) => r.P / 0.75 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.015 * r.P,
    },
    {
      ask: 'The weld across the end is left out. What length of each side weld would then just carry the factored pull?',
      pick: 'n', unit: 'mm', sig: 3,
      distractors: [
        { name: 'oneWeld', value: (v, r) => 2 * r.n },
        { name: 'noThroat', value: (v, r) => 0.707 * r.n },
        { name: 'noPhi', value: (v, r) => 0.75 * r.n },
        { name: 'endTaken', value: (v, r) => Math.max(1, r.n - v.b / 2) },
        { name: 'asBefore', value: (v, r) => v.l },
        { name: 'reduced', value: (v, r) => r.n / 0.85 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.03 * r.n,
    },
  ],

  solution: (v, r) => [
    `Strength for each millimeter: 0.75(0.6)(482)(0.707 × ${v.z})/1000 = ${g(r.u)} kN/mm. Side welds: 2(${v.l})(${g(r.u)}) = ${say(r.S)} kN.`,
    `The end weld counts ${v.b}(${g(r.u)}) = ${g(r.E)} kN without the gain for its direction. NSCP 510.2.4 takes the larger of two sums. Plain sum: ${g(r.S)} + ${g(r.E)} = ${g(r.G)} kN. With the gain: 0.85(${g(r.S)}) + 1.5(${g(r.E)}) = ${g(r.H)} kN. So φR<sub>n</sub> = ${say(r.P)} kN. The end weld is stronger but gives way before the side welds reach their full strength, hence the 0.85.`,
    `${v.F}/[2(${g(r.u)})] = ${say(r.n)} mm on each side. On the drawing it is rounded up. Side welds alone must also be at least as long as the bar is wide, ${v.b} mm, and they are.`,
  ],

  refs: ['NSCP 2015 Section 510.2.4: fillet welds in two directions'],

  // Hand-solved: 150 mm, 200 mm, 8 mm, 700 kN: 490.72; 693.13; 285.3.
  reference_instance: { vars: { b: 150, l: 200, z: 8, F: 660 }, answers: ['491', '693', '269'] },

  status: 'verified',
  bank_version: null,
};
