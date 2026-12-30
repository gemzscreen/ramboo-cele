// PSAD-SOM-FLITCH-001 — timber beam with steel side plates: transformed inertia, stress in the timber and in the steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { flitchBeam } from '../../../js/models/flitchBeam.js';
import { figFlitchBeam } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-FLITCH-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Timber beam with steel side plates: transformed inertia, stress in the timber and in the steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 100, max: 200, step: 25, unit: 'mm' },
    h: { min: 200, max: 350, step: 25, unit: 'mm' },
    t: { min: 6, max: 12, step: 2, unit: 'mm' },
    L: { min: 4, max: 7, step: 0.5, unit: 'm' },
    w: { min: 6, max: 30, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'steel stress from 70 to 160 MPa', test: (v) => { const s = flitchBeam(v).steel; return s >= 70 && s <= 160; } },
    { rule: 'the timber is deeper than it is wide', test: (v) => v.h >= 1.5 * v.b },
  ],

  stem: 'A timber beam {b} mm wide and {h} mm deep has a steel plate {t} mm thick bolted to each side. The plates are as deep as the timber, and the parts bend together. Neglect the bolt holes. Its span is {L} m, with simple supports, and it carries {w} kN/m with its own weight included. The modulus of elasticity of the steel is 20 times that of the timber (n = 20).',

  figure: figFlitchBeam,
  model: flitchBeam,
  live: null,

  items: [
    {
      ask: 'Determine the moment of inertia of the section transformed into timber.',
      pick: 'I', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'usedOnePlate', value: (v, r) => ((v.b + 20 * v.t) * v.h ** 3) / 12e6 },
        { name: 'leftOutModularRatio', value: (v, r) => ((v.b + 2 * v.t) * v.h ** 3) / 12e6 },
        { name: 'usedTimberOnly', value: (v, r) => (v.b * v.h ** 3) / 12e6 },
        { name: 'gaveSteelEquivalent', value: (v, r) => r.I / 20 },
        { name: 'usedPlatesOnly', value: (v, r) => (40 * v.t * v.h ** 3) / 12e6 },
        { name: 'countedThePlatesTwice', value: (v, r) => 2 * r.I - (v.b * v.h ** 3) / 12e6 },
      ],
    },
    {
      ask: 'Determine the largest bending stress in the timber.',
      pick: 'timber', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutModularRatio', value: (v, r) => (r.M * (v.h / 2)) / (((v.b + 2 * v.t) * v.h ** 3) / 12e6) },
        { name: 'usedFullDepth', value: (v, r) => 2 * r.timber },
        { name: 'usedTimberOnly', value: (v, r) => (r.M * (v.h / 2)) / ((v.b * v.h ** 3) / 12e6) },
        { name: 'usedOnePlate', value: (v, r) => (r.M * (v.h / 2)) / (((v.b + 20 * v.t) * v.h ** 3) / 12e6) },
        { name: 'usedFixedEndMoment', value: (v, r) => r.timber / 1.5 },
      ],
    },
    {
      ask: 'Determine the largest bending stress in the steel.',
      pick: 'steel', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedOnePlate', value: (v, r) => 20 * (r.M * (v.h / 2)) / (((v.b + 20 * v.t) * v.h ** 3) / 12e6) },
        { name: 'gavePlatesAllTheMoment', value: (v, r) => (r.M * (v.h / 2)) / ((2 * v.t * v.h ** 3) / 12e6) },
        { name: 'gaveTimberStress', value: (v, r) => r.timber },
        { name: 'leftOutModularRatio', value: (v, r) => (r.M * (v.h / 2)) / (((v.b + 2 * v.t) * v.h ** 3) / 12e6) },
        { name: 'usedFullDepth', value: (v, r) => 40 * r.timber },
        { name: 'usedFixedEndMoment', value: (v, r) => (20 * r.timber) / 1.5 },
      ],
    },
  ],

  solution: (v, r) => [
    `Transformed width: ${v.b} + 2(20)(${v.t}) = ${g(r.width)} mm of timber.`,
    `Moment of inertia: ${g(r.width)}(${v.h})³/12 = ${say(r.I)} × 10⁶ mm⁴.`,
    `Moment at midspan: ${v.w}(${v.L})²/8 = ${g(r.M)} kN·m.`,
    `Timber: Mc/I = ${g(r.M)}(10⁶)(${v.h / 2})/(${g(r.I)} × 10⁶) = ${say(r.timber)} MPa.`,
    `Steel: n times the stress of the timber at the same level, 20(${g(r.timber)}) = ${say(r.steel)} MPa.`,
  ],

  refs: ['Transformed-section method for beams of two materials'],

  // Hand-solved: width 150 + 400 = 550; 550(300)³/12 = 1237.5e6; M = 63; 63e6(150)/1237.5e6 = 7.636; × 20 = 152.7.
  reference_instance: { vars: { b: 150, h: 300, t: 10, L: 6, w: 14 }, answers: ['1240', '7.64', '153'] },

  status: 'verified',
  bank_version: null,
};
