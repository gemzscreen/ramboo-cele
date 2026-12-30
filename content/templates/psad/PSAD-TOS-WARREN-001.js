// PSAD-TOS-WARREN-001 — warren truss with two loads: top chord, middle bottom chord and diagonal.
// Situation. Original scenario and wording (ROADMAP §3).
import { warrenTruss } from '../../../js/models/warrenTruss.js';
import { figWarrenTruss } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-WARREN-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Warren truss with two loads: top chord, middle bottom chord and diagonal',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 3, max: 6, step: 0.5, unit: 'm' },
    h: { min: 2, max: 5, step: 0.5, unit: 'm' },
    P1: { min: 40, max: 120, step: 10, unit: 'kN' },
    P2: { min: 10, max: 80, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the first load is at least 20 kN larger', test: (v) => v.P1 - v.P2 >= 20 },
    { rule: 'the height is 0.6 to 1.1 of a panel', test: (v) => v.h >= 0.6 * v.s && v.h <= 1.1 * v.s },
  ],

  stem: 'A Warren truss has a bottom chord ABCD of three equal panels, each {s} m long. It rests on a pin at A and on a roller at D. The top joints E, F and G are {h} m above the bottom chord, over the middle of the panels, so all the web members have the same slope. Loads of {P1} kN at B and {P2} kN at C act downward. Neglect the weight of the members.',

  figure: figWarrenTruss,
  model: warrenTruss,
  live: null,

  items: [
    {
      ask: 'Determine the compression in the top chord member EF.',
      pick: 'EF', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOtherReaction', value: (v, r) => (r.RD * v.s) / v.h },
        { name: 'usedMomentAtF', value: (v, r) => r.BC },
        { name: 'usedSlopingLength', value: (v, r) => (r.RA * v.s) / r.L },
        { name: 'gaveEndDiagonal', value: (v, r) => (r.RA * r.L) / v.h },
        { name: 'usedHalfPanel', value: (v, r) => (r.RA * v.s) / 2 / v.h },
      ],
    },
    {
      ask: 'Determine the tension in the bottom chord member BC.',
      pick: 'BC', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutLoadAtB', value: (v, r) => (1.5 * r.RA * v.s) / v.h },
        { name: 'usedMomentAtB', value: (v, r) => r.EF },
        { name: 'usedMomentAtC', value: (v, r) => ((2 * r.RA - v.P1) * v.s) / v.h },
        { name: 'gaveEndChord', value: (v, r) => (r.RA * v.s) / 2 / v.h },
        { name: 'usedFullPanelForLoad', value: (v, r) => ((1.5 * r.RA - v.P1) * v.s) / v.h },
      ],
    },
    {
      ask: 'Determine the tension in the diagonal BF.',
      pick: 'BF', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveUprightPart', value: (v, r) => v.P1 - r.RA },
        { name: 'gaveLevelPart', value: (v, r) => ((v.P1 - r.RA) * v.s) / 2 / v.h },
        { name: 'usedFullPanel', value: (v, r) => ((v.P1 - r.RA) * Math.hypot(v.s, v.h)) / v.h },
        { name: 'gaveOtherDiagonal', value: (v, r) => (r.RA * r.L) / v.h },
        { name: 'usedDifferenceOfLoads', value: (v, r) => ((v.P1 - v.P2) * r.L) / v.h },
      ],
    },
  ],

  solution: (v, r) => [
    `Moments about D: R<sub>A</sub> = [${v.P1}(2) + ${v.P2}(1)]/3 = ${g(r.RA)} kN.`,
    `Cut EF, BF and BC and keep the left part. Moments about B, where BF and BC meet: EF = R<sub>A</sub>s/h = ${g(r.RA)}(${v.s})/${v.h} = ${say(r.EF)} kN, in compression.`,
    `Moments about F, 1.5 panels from A: BC = [${g(r.RA)}(${1.5 * v.s}) − ${v.P1}(${0.5 * v.s})]/${v.h} = ${say(r.BC)} kN, in tension.`,
    `Length of a diagonal: √(${v.s / 2}² + ${v.h}²) = ${g(r.L)} m.`,
    `Upward forces on the left part: ${g(r.RA)} + BF(${v.h}/${g(r.L)}) = ${v.P1}, so BF = ${g(v.P1 - r.RA)}(${g(r.L)})/${v.h} = ${say(r.BF)} kN, in tension.`,
  ],

  refs: ['Statics: method of sections'],

  // Hand-solved: RA 50; 50(4)/3 = 66.7; [50(6) − 60(2)]/3 = 60; 10(3.6056)/3 = 12.0.
  reference_instance: { vars: { s: 4, h: 3, P1: 60, P2: 30 }, answers: ['66.7', '60.0', '12.0'] },

  status: 'verified',
  bank_version: null,
};
