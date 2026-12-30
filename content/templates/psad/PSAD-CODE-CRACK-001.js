// PSAD-CODE-CRACK-001 — bar spacing that keeps cracks fine: steel stress, largest spacing, service moment for a given spacing.
// Situation. Original scenario and wording (ROADMAP §3).
import { crackSpacing } from '../../../js/models/crackSpacing.js';
import { figBarsNearFace } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-CRACK-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.concrete-steel-provisions',
  archetype: 'Bar spacing that keeps cracks fine: steel stress, largest spacing, service moment for a given spacing',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Ms: { min: 80, max: 400, step: 5, unit: 'kN·m' },
    As: { min: 1200, max: 3600, step: 50, unit: 'mm²' },
    d: { min: 420, max: 700, step: 10, unit: 'mm' },
    cc: { min: 40, max: 75, step: 5, unit: 'mm' },
    s0: { min: 180, max: 300, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the steel stress is 180 to 275 MPa, below two thirds of the yield strength', test: (v) => { let r; try { r = crackSpacing(v); } catch { return false; } return r.fs >= 180 && r.fs <= 275; } },
    { rule: 'the moment asked for keeps the stress at or below 280 MPa', test: (v) => { let r; try { r = crackSpacing(v); } catch { return false; } return r.f0 <= 280 && Math.abs(r.M0 / v.Ms - 1) >= 0.04; } },
    { rule: 'the two limits differ', test: (v) => { let r; try { r = crackSpacing(v); } catch { return false; } return Math.abs(r.s1 / r.s2 - 1) >= 0.03; } },
  ],

  stem: 'A wide concrete beam has {As:comma} mm² of Grade 420 deformed bars in one layer near its bottom face. The effective depth is {d} mm and the clear cover from the bottom face to the bars is {cc} mm. Under service loads the moment is {Ms} kN·m, and the lever arm between tension and compression may be taken as 0.9d. NSCP 2015 limits the center-to-center spacing of such bars to the smaller of 380(280/f<sub>s</sub>) − 2.5c<sub>c</sub> and 300(280/f<sub>s</sub>), in mm.',

  figure: figBarsNearFace,
  model: crackSpacing,
  live: null,

  items: [
    {
      ask: 'Determine the stress in the bars under service loads.',
      pick: 'fs', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutLeverArm', value: (v, r) => 0.9 * r.fs },
        { name: 'usedTwoThirdsOfYield', value: (v, r) => 280 },
        { name: 'usedLoadFactor', value: (v, r) => 1.4 * r.fs },
        { name: 'usedSmallerLeverArm', value: (v, r) => (0.9 * r.fs) / 0.75 },
        { name: 'dividedTwice', value: (v, r) => r.fs / 0.9 },
        { name: 'usedHalfDepth', value: (v, r) => 1.8 * r.fs },
      ],
    },
    {
      ask: 'What is the largest spacing of the bars that the code allows for this stress?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveLargerLimit', value: (v, r) => Math.max(r.s1, r.s2) },
        { name: 'leftOutCover', value: (v, r) => (380 * 280) / r.fs },
        { name: 'usedTwoThirdsOfYield', value: (v, r) => Math.min(380 - 2.5 * v.cc, 300) },
        { name: 'usedCoverOnce', value: (v, r) => (380 * 280) / r.fs - v.cc },
        { name: 'invertedStress', value: (v, r) => (300 * r.fs) / 280 },
        { name: 'usedYieldStress', value: (v, r) => (300 * 280) / 420 },
      ],
      valid: (x) => x > 40,
    },
    {
      ask: 'The bars are spaced {s0} mm center to center. What is the largest service moment for which this spacing is allowed?',
      pick: 'M0', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutCover', value: (v, r) => ((106400 / v.s0) * 0.9 * v.As * v.d) / 1e6 },
        { name: 'usedOtherLimit', value: (v, r) => (Math.max(106400 / (v.s0 + 2.5 * v.cc), 84000 / v.s0) * 0.9 * v.As * v.d) / 1e6 },
        { name: 'usedTwoThirdsOfYield', value: (v, r) => (280 * 0.9 * v.As * v.d) / 1e6 },
        { name: 'leftOutLeverArm', value: (v, r) => r.M0 / 0.9 },
        { name: 'usedRatioOfSpacings', value: (v, r) => (v.Ms * r.s) / v.s0 },
        { name: 'usedYieldStress', value: (v, r) => (420 * 0.9 * v.As * v.d) / 1e6 },
        { name: 'gaveServiceMoment', value: (v, r) => v.Ms },
      ],
    },
  ],

  solution: (v, r) => [
    `Steel stress: f<sub>s</sub> = M/(0.9dA<sub>s</sub>) = ${v.Ms} × 10⁶/[0.9(${v.d})(${v.As})] = ${say(r.fs)} MPa.`,
    `First limit: 380(280/${g(r.fs)}) − 2.5(${v.cc}) = ${g(r.s1)} mm. Second limit: 300(280/${g(r.fs)}) = ${g(r.s2)} mm. The smaller one governs: ${say(r.s)} mm.`,
    `For bars ${v.s0} mm apart the first limit allows f<sub>s</sub> = 380(280)/(${v.s0} + ${g(2.5 * v.cc)}) = ${g(106400 / (v.s0 + 2.5 * v.cc))} MPa and the second 300(280)/${v.s0} = ${g(84000 / v.s0)} MPa. The smaller is ${g(r.f0)} MPa.`,
    `Moment: ${g(r.f0)}(${v.As})(0.9)(${v.d})/10⁶ = ${say(r.M0)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 424.3.2 and Table 424.3.2 (spacing of bars nearest the tension face)'],

  // Hand-solved: 150 × 10⁶/(0.9 × 500 × 1500) = 222; 478.8 − 150 = 329 and 378; 106,400/400 = 266, times 0.675 = 180 (179.55).
  reference_instance: { vars: { Ms: 150, As: 1500, d: 500, cc: 60, s0: 250 }, answers: ['222', '329', '180'] },

  status: 'verified',
  bank_version: null,
};
