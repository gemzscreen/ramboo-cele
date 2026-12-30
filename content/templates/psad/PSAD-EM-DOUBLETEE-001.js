// PSAD-EM-DOUBLETEE-001 — floor unit with two ribs: centroid, moment of inertia, section modulus at the bottom.
// Situation. Original scenario and wording (ROADMAP §3).
import { doubleTee } from '../../../js/models/doubleTee.js';
import { figTwoRibs } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-DOUBLETEE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.centroids-inertia',
  archetype: 'Floor unit with two ribs: centroid, moment of inertia, section modulus at the bottom',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 1800, max: 3000, step: 100, unit: 'mm' },
    t: { min: 50, max: 120, step: 10, unit: 'mm' },
    b: { min: 100, max: 200, step: 10, unit: 'mm' },
    h: { min: 250, max: 550, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the centroid is under the flange', test: (v) => { let r; try { r = doubleTee(v); } catch { return false; } return r.y >= 1.05 * v.t; } },
    { rule: 'the ribs hold 25 to 60% of the area', test: (v) => { let r; try { r = doubleTee(v); } catch { return false; } return r.A2 >= 0.25 * r.A && r.A2 <= 0.6 * r.A; } },
  ],

  stem: 'A precast concrete floor unit has a flange {B} mm wide and {t} mm thick on top of two equal ribs. Each rib is a rectangle {b} mm wide that reaches {h} mm below the flange. The unit bends about its level axis.',

  figure: figTwoRibs,
  model: doubleTee,
  live: null,

  items: [
    {
      ask: 'How far below the top of the flange is the centroid of the section?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedOneRib', value: (v, r) => (r.A1 * v.t / 2 + (r.A2 / 2) * (v.t + v.h / 2)) / (r.A1 + r.A2 / 2) },
        { name: 'measuredFromBottom', value: (v, r) => v.t + v.h - r.y },
        { name: 'usedMidDepth', value: (v, r) => (v.t + v.h) / 2 },
        { name: 'leftOutFlangeInRibArm', value: (v, r) => (r.A1 * v.t / 2 + (r.A2 * v.h) / 2) / r.A },
        { name: 'tookMeanOfCentroids', value: (v, r) => (v.t / 2 + v.t + v.h / 2) / 2 },
        { name: 'usedRibBottom', value: (v, r) => (r.A1 * v.t / 2 + r.A2 * (v.t + v.h)) / r.A },
      ],
    },
    {
      ask: 'Determine the moment of inertia about the level axis through the centroid.',
      pick: 'I', unit: '10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutTransfer', value: (v, r) => ((v.B * v.t ** 3) / 12 + (2 * v.b * v.h ** 3) / 12) / 1e6 },
        { name: 'leftOutOwnInertia', value: (v, r) => (r.A1 * (r.y - v.t / 2) ** 2 + r.A2 * (v.t + v.h / 2 - r.y) ** 2) / 1e6 },
        { name: 'usedOneRib', value: (v, r) => r.I - ((v.b * v.h ** 3) / 12 + (r.A2 / 2) * (v.t + v.h / 2 - r.y) ** 2) / 1e6 },
        { name: 'leftOutFlangeTransfer', value: (v, r) => r.I - (r.A1 * (r.y - v.t / 2) ** 2) / 1e6 },
        { name: 'usedAxisAtTop', value: (v, r) => r.I + (r.A * r.y ** 2) / 1e6 },
        { name: 'usedThirdForRibs', value: (v, r) => r.I + (r.A2 * v.h ** 2) / 4e6 },
      ],
    },
    {
      ask: 'Determine the section modulus for the stress at the bottom of the ribs.',
      pick: 'Sb', unit: '10⁶ mm³', sig: 3,
      distractors: [
        { name: 'usedTopFiber', value: (v, r) => r.I / r.y },
        { name: 'usedRibDepth', value: (v, r) => r.I / v.h },
        { name: 'usedWholeDepth', value: (v, r) => r.I / (v.t + v.h) },
        { name: 'usedHalfDepth', value: (v, r) => (2 * r.I) / (v.t + v.h) },
        { name: 'leftOutTransfer', value: (v, r) => ((v.B * v.t ** 3) / 12 + (2 * v.b * v.h ** 3) / 12) / 1e6 / (v.t + v.h - r.y) },
        { name: 'leftOutFlangeInDistance', value: (v, r) => r.I / Math.abs(v.h - r.y) },
      ],
    },
  ],

  solution: (v, r) => [
    `Areas: flange ${v.B}(${v.t}) = ${r.A1.toLocaleString('en-US')} mm², ribs 2(${v.b})(${v.h}) = ${r.A2.toLocaleString('en-US')} mm².`,
    `Centroid from the top: [${r.A1}(${v.t / 2}) + ${r.A2}(${v.t + v.h / 2})]/${r.A} = ${say(r.y)} mm.`,
    `I = ${v.B}(${v.t})³/12 + ${r.A1}(${g(r.y - v.t / 2)})² + 2(${v.b})(${v.h})³/12 + ${r.A2}(${g(v.t + v.h / 2 - r.y)})² = ${say(r.I)} × 10⁶ mm⁴.`,
    `Bottom distance: ${v.t + v.h} − ${g(r.y)} = ${g(v.t + v.h - r.y)} mm. S = ${g(r.I)}/${g(v.t + v.h - r.y)} = ${say(r.Sb)} × 10⁶ mm³.`,
  ],

  refs: ['Engineering mechanics: centroid and moment of inertia of composite areas'],

  // Hand-solved: [240000(50) + 120000(300)]/360000 = 133.3; 200 + 1666.7 + 1600 + 3333.3 = 6800; 6800/366.7 = 18.5.
  reference_instance: { vars: { B: 2400, t: 100, b: 150, h: 400 }, answers: ['133', '6800', '18.5'] },

  status: 'verified',
  bank_version: null,
};
