// PSAD-STEEL-ECCWELD-001 — bracket on two upright welds: polar moment, largest force, weld leg.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracketWelds } from '../../../js/models/bracketWelds.js';
import { figBracketWelds } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-ECCWELD-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Bracket on two upright welds: polar moment, largest force, weld leg',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Lw: { min: 200, max: 340, step: 20, unit: 'mm' },
    b: { min: 100, max: 200, step: 20, unit: 'mm' },
    e: { min: 150, max: 300, step: 10, unit: 'mm' },
    P: { min: 60, max: 180, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the leg needed is 3 to 10 mm', test: (v) => { let r; try { r = bracketWelds(v); } catch { return false; } return r.leg >= 3 && r.leg <= 10; } },
    { rule: 'the load is outside the welds', test: (v) => v.e >= v.b / 2 + 60 },
  ],

  stem: 'A steel bracket plate lies flat against the flange of a column. Two vertical fillet welds, each {Lw} mm long and {b} mm apart, join it to the flange. A vertical factored load of {P} kN acts in the plane of the plate, {e} mm from the middle of the weld group. Use the elastic method and treat the welds as lines. The electrodes are E70, with F<sub>EXX</sub> = 482 MPa.',

  figure: figBracketWelds,
  model: bracketWelds,
  live: null,

  items: [
    {
      ask: 'Determine the polar moment of inertia of the two weld lines about their centroid.',
      pick: 'Ip', unit: '× 10⁶ mm³', sig: 3,
      distractors: [
        { name: 'leftOutSpacing', value: (v, r) => v.Lw ** 3 / 6e6 },
        { name: 'leftOutOwnPart', value: (v, r) => (v.Lw * v.b ** 2) / 2e6 },
        { name: 'usedOneWeld', value: (v, r) => r.Ip / 2 },
        { name: 'usedWholeSpacing', value: (v, r) => (v.Lw ** 3 / 6 + 2 * v.Lw * v.b ** 2) / 1e6 },
        { name: 'usedThird', value: (v, r) => (v.Lw ** 3 / 3 + (v.Lw * v.b ** 2) / 2) / 1e6 },
      ],
    },
    {
      ask: 'Determine the largest force on a unit length of weld.',
      pick: 'f', unit: 'N/mm', sig: 3,
      distractors: [
        { name: 'leftOutMoment', value: (v, r) => r.fd },
        { name: 'leftOutDirect', value: (v, r) => Math.hypot(r.fx, r.fy) },
        { name: 'addedAllParts', value: (v, r) => r.fx + r.fy + r.fd },
        { name: 'leftOutUprightPart', value: (v, r) => Math.hypot(r.fx, r.fd) },
        { name: 'subtractedDirect', value: (v, r) => Math.hypot(r.fx, r.fy - r.fd) },
        { name: 'usedOneWeldForDirect', value: (v, r) => Math.hypot(r.fx, 2 * r.fd + r.fy) },
      ],
    },
    {
      ask: 'By LRFD, what leg size does the most heavily loaded point need? Use the basic weld strength, without an increase for the direction of the force.',
      pick: 'leg', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutThroat', value: (v, r) => 0.707 * r.leg },
        { name: 'leftOutPhi', value: (v, r) => 0.75 * r.leg },
        { name: 'leftOutShearFactor', value: (v, r) => 0.6 * r.leg },
        { name: 'usedDirectOnly', value: (v, r) => (r.leg * r.fd) / r.f },
        { name: 'dividedByThroatTwice', value: (v, r) => r.leg / 0.707 },
        { name: 'leftOutDirect', value: (v, r) => (r.leg * Math.hypot(r.fx, r.fy)) / r.f },
      ],
    },
  ],

  solution: (v, r) => [
    `Polar moment of the lines: 2(${v.Lw})³/12 + 2(${v.Lw})(${v.b}/2)² = ${say(r.Ip)} × 10⁶ mm³.`,
    `Direct shear: ${v.P}(1000)/[2(${v.Lw})] = ${g(r.fd)} N/mm, downward.`,
    `Moment about the centroid: ${v.P}(${v.e}) = ${v.P * v.e} kN·mm. At the end of the weld nearer to the load it gives ${g(r.fx)} N/mm level and ${g(r.fy)} N/mm downward.`,
    `Largest force: √[${g(r.fx)}² + (${g(r.fd)} + ${g(r.fy)})²] = ${say(r.f)} N/mm.`,
    `Design strength for each millimeter of leg: 0.75(0.60)(482)(0.707) = 153.35 N/mm. Leg needed: ${g(r.f)}/153.35 = ${say(r.leg)} mm. A design rounds this up to a weld that is made, which must also meet the smallest size for the plate thickness.`,
  ],

  refs: ['NSCP 2015 Section 510.2.4: strength of fillet welds', 'Steel design: elastic method for eccentric welds'],

  // Hand-solved: 2.304 + 1.728 = 4.03; √(595.2² + 506.0²) = 781; 781/153.35 = 5.09.
  reference_instance: { vars: { Lw: 240, b: 120, e: 200, P: 100 }, answers: ['4.03', '781', '5.09'] },

  status: 'verified',
  bank_version: null,
};
