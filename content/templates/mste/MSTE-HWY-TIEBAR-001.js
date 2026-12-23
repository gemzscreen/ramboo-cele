// MSTE-HWY-TIEBAR-001 — spacing of tie bars across a lengthwise joint.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tieBarArea } from '../../../js/models/tieBarArea.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-TIEBAR-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Spacing of tie bars across a lengthwise joint',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 3, max: 7, step: 0.25, unit: 'm' },
    h: { min: 180, max: 300, step: 10, unit: 'mm' },
    f: { min: 1.3, max: 1.7, step: 0.1, unit: '' },
    fs: { min: 150, max: 230, step: 10, unit: 'MPa' },
    d: { min: 10, max: 16, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: '14 mm bars are not stocked', test: (v) => v.d !== 14 },
    { rule: 'the spacing is 300 to 1200 mm', test: (v) => { let r; try { r = tieBarArea(v); } catch { return false; } return r.s >= 300 && r.s <= 1200; } },
  ],

  stem: 'Steel tie bars {d} mm in diameter hold two lanes of a concrete pavement together across a lengthwise joint. When the {h} mm slab contracts, the bars drag the part between the joint and the free edge, {b} m wide, over the subbase with a friction factor of {f}. Concrete weighs 24 kN/m³, and the allowable stress in the bars is {fs} MPa.',

  figure: null,
  model: tieBarArea,
  live: null,

  items: [
    {
      ask: 'Determine the largest spacing of the bars.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => r.s * v.f },
        { name: 'usedBothLanes', value: (v, r) => r.s / 2 },
        { name: 'usedHalfWidth', value: (v, r) => 2 * r.s },
        { name: 'usedRadiusAsDiameter', value: (v, r) => r.s / 4 },
        { name: 'usedFrictionTwice', value: (v, r) => r.s / v.f },
        { name: 'usedSquareBar', value: (v, r) => (4 * r.s) / Math.PI },
      ],
      valid: (x) => x >= 100 && x <= 2000,
    },
  ],

  solution: (v, r) => [
    `For each meter along the joint, the slab weighs 24(${v.b})(${v.h / 1000}) = ${g(r.F / v.f)} kN.`,
    `Drag: ${v.f}(${g(r.F / v.f)}) = ${g(r.F)} kN, so the steel needed is ${g(1000 * r.F)}/${v.fs} = ${g(r.A)} mm² for each meter.`,
    `One bar has π(${v.d})²/4 = ${g((Math.PI * v.d ** 2) / 4)} mm².`,
    `Spacing: 1000(${g((Math.PI * v.d ** 2) / 4)})/${g(r.A)} = ${say(r.s)} mm.`,
  ],

  refs: ['Highway engineering: subgrade drag formula for tie bars'],

  // Hand-solved: 24(3.5)(0.2)(1.5) = 25.2 kN; 25,200/180 = 140 mm²; 113.1(1000)/140 = 808.
  reference_instance: { vars: { b: 3.5, h: 200, f: 1.5, fs: 180, d: 12 }, answers: ['808'] },

  status: 'verified',
  bank_version: null,
};
