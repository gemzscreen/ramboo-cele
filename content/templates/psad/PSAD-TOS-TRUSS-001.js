// PSAD-TOS-TRUSS-001 — member forces in a four-panel Pratt truss by the method of sections.
// Situation. Original scenario and wording (ROADMAP §3).
import { prattTruss4 } from '../../../js/models/prattTruss4.js';
import { figPrattTruss } from '../../../js/figures/frames.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-TRUSS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Four-panel Pratt truss: bottom chord, top chord and diagonal by the method of sections',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 3, max: 5, step: 0.5, unit: 'm' },
    h: { min: 3, max: 5, step: 0.5, unit: 'm' },
    P1: { min: 20, max: 80, step: 10, unit: 'kN' },
    P2: { min: 40, max: 120, step: 10, unit: 'kN' },
    P3: { min: 20, max: 100, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'panel shear at least 15 kN, so the diagonal is clearly in tension', test: (v) => prattTruss4(v).V12 >= 15 },
    { rule: 'height and panel length differ', test: (v) => v.s !== v.h },
  ],

  stem: 'A four-panel Pratt truss carries a footbridge. It is supported by a pin at L₀ and a roller at L₄. Each panel is {s} m long and the truss is {h} m high. Loads of {P1} kN, {P2} kN and {P3} kN hang from the bottom joints L₁, L₂ and L₃. '
    + 'All joints are pinned and the weight of the members is included in the loads.',

  figure: figPrattTruss,
  model: prattTruss4,
  live: null,

  items: [
    {
      ask: 'Determine the force in the bottom chord member L₁L₂.',
      pick: 'bottom', unit: 'kN tension', sig: 3,
      distractors: [
        { name: 'tookMomentsAboutU2', value: (v, r) => r.M2 / v.h },
        { name: 'usedDiagonalInsteadOfHeight', value: (v, r) => (r.R0 * v.s) / r.diag },
        { name: 'invertedTheRatio', value: (v, r) => (r.R0 * v.h) / v.s },
        { name: 'usedReactionAtL4', value: (v, r) => (r.R4 * v.s) / v.h },
        { name: 'usedShearInPanel', value: (v, r) => (r.V12 * v.s) / v.h },
      ],
    },
    {
      ask: 'Determine the force in the top chord member U₁U₂.',
      pick: 'topC', unit: 'kN compression', sig: 3,
      distractors: [
        { name: 'leftOutTheLoadAtL1', value: (v, r) => (r.R0 * 2 * v.s) / v.h },
        { name: 'tookMomentsAboutL1', value: (v, r) => (r.R0 * v.s) / v.h },
        { name: 'usedTwoPanelsForLoad', value: (v, r) => (r.R0 * 2 * v.s - v.P1 * 2 * v.s) / v.h },
        { name: 'usedDiagonalInsteadOfHeight', value: (v, r) => r.M2 / r.diag },
        { name: 'addedTheLoadMoment', value: (v, r) => (r.R0 * 2 * v.s + v.P1 * v.s) / v.h },
      ],
    },
    {
      ask: 'Determine the force in the diagonal U₁L₂.',
      pick: 'web', unit: 'kN tension', sig: 3,
      distractors: [
        { name: 'usedFullReaction', value: (v, r) => (r.R0 * r.diag) / v.h },
        { name: 'usedHorizontalProjection', value: (v, r) => (r.V12 * r.diag) / v.s },
        { name: 'gaveThePanelShear', value: (v, r) => r.V12 },
        { name: 'multipliedBySine', value: (v, r) => (r.V12 * v.h) / r.diag },
        { name: 'usedReactionAtL4', value: (v, r) => (r.R4 * r.diag) / v.h },
      ],
    },
  ],

  solution: (v, r) => [
    `Reaction at L₀, moments about L₄: R = [3(${v.P1}) + 2(${v.P2}) + ${v.P3}]/4 = ${g(r.R0)} kN.`,
    'Cut through U₁U₂, U₁L₂ and L₁L₂ and keep the left part.',
    `Moments about U₁, where the other two cut members meet: L₁L₂ = ${g(r.R0)}(${v.s})/${v.h} = ${f(r.bottom)} kN, tension.`,
    `Moments about L₂: U₁U₂ = [${g(r.R0)}(${2 * v.s}) − ${v.P1}(${v.s})]/${v.h} = ${f(r.topC)} kN, compression.`,
    `Vertical forces: the diagonal carries the panel shear, ${g(r.R0)} − ${v.P1} = ${g(r.V12)} kN. Its length is √(${v.s}² + ${v.h}²) = ${g(r.diag)} m, so U₁L₂ = ${g(r.V12)}(${g(r.diag)})/${v.h} = ${f(r.web)} kN, tension.`,
  ],

  refs: ['Theory of structures: method of sections'],

  // Hand-solved: R = (180 + 160 + 40)/4 = 95; L1L2 = 95(4)/3 = 126.67; U1U2 = (760 - 240)/3 = 173.33; U1L2 = 35(5)/3 = 58.33.
  reference_instance: { vars: { s: 4, h: 3, P1: 60, P2: 80, P3: 40 }, answers: ['127', '173', '58.3'] },

  status: 'verified',
  bank_version: null,
};
