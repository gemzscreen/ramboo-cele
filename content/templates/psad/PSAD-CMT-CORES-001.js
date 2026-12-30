// PSAD-CMT-CORES-001 — three cores from doubtful concrete: strength of a core, mean strength, least load for the third core.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeCores } from '../../../js/models/threeCores.js';
import { figThreeCores } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-CORES-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Three cores from doubtful concrete: strength of a core, mean strength, least load for the third core',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 94, max: 100, step: 2, unit: 'mm' },
    k: { min: 0.9, max: 0.98, step: 0.01, unit: '' },
    P1: { min: 110, max: 240, step: 2, unit: 'kN' },
    P2: { min: 110, max: 240, step: 2, unit: 'kN' },
    P3: { min: 110, max: 240, step: 2, unit: 'kN' },
    fc: { min: 21, max: 28, step: 0.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the mean is 78 to 100% of the specified strength', test: (v) => { let r; try { r = threeCores(v); } catch { return false; } return r.pct >= 78 && r.pct <= 100; } },
    { rule: 'cores 1 and 2 are 76 to 105% of it', test: (v) => { let r; try { r = threeCores(v); } catch { return false; } return [r.f1, r.f2].every((f) => f >= 0.76 * v.fc && f <= 1.05 * v.fc); } },
    { rule: 'the loads differ', test: (v) => Math.abs(v.P1 - v.P2) >= 6 && Math.abs(v.P1 - v.P3) >= 6 && Math.abs(v.P2 - v.P3) >= 6 },
    { rule: 'the two limits for core 3 are not close', test: (v) => { let r; try { r = threeCores(v); } catch { return false; } return Math.abs(r.byMean - 0.75 * v.fc) >= 0.04 * v.fc; } },
  ],

  stem: 'The test cylinders for the concrete of a slab gave low results, so three cores {d} mm in diameter are drilled from it. In the testing machine they break at {P1} kN, {P2} kN and {P3} kN. Because the cores are short, each strength is multiplied by {k}. The specified strength is {fc} MPa. Under NSCP 2015 the concrete is accepted if the mean of three cores is at least 85% of the specified strength and no core is below 75% of it.',

  figure: figThreeCores,
  model: threeCores,
  live: null,

  items: [
    {
      ask: 'Determine the corrected strength of the first core.',
      pick: 'f1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutCorrection', value: (v, r) => r.f1 / v.k },
        { name: 'dividedByCorrection', value: (v, r) => r.f1 / v.k ** 2 },
        { name: 'gaveMean', value: (v, r) => r.mean },
        { name: 'gaveSecondCore', value: (v, r) => r.f2 },
        { name: 'usedSquareArea', value: (v, r) => (1000 * v.k * v.P1) / v.d ** 2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.f1 / 4 },
      ],
    },
    {
      ask: 'What percent of the specified strength is the mean of the three cores?',
      pick: 'pct', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutCorrection', value: (v, r) => r.pct / v.k },
        { name: 'usedFirstCore', value: (v, r) => (100 * r.f1) / v.fc },
        { name: 'comparedWithLimit', value: (v, r) => r.pct / 0.85 },
        { name: 'leftOutThirdCore', value: (v, r) => (50 * (r.f1 + r.f2)) / v.fc },
        { name: 'usedLowestCore', value: (v, r) => (100 * Math.min(r.f1, r.f2, 3 * r.mean - r.f1 - r.f2)) / v.fc },
        { name: 'invertedIt', value: (v, r) => (100 * v.fc) / r.mean },
      ],
    },
    {
      ask: 'Suppose the third core had broken at another load. With the first two as tested, what is the least load of the third core for which the concrete is accepted?',
      pick: 'P3min', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedMeanLimitForOneCore', value: (v, r) => (0.85 * v.fc * r.A) / (1000 * v.k) },
        { name: 'leftOutCorrection', value: (v, r) => Math.max(0.75 * v.fc * r.A, 2.55 * v.fc * r.A - 1000 * (v.P1 + v.P2)) / 1000 },
        { name: 'usedOneCoreLimit', value: (v, r) => (0.75 * v.fc * r.A) / (1000 * v.k) },
        { name: 'usedMeanLimitOnly', value: (v, r) => (r.byMean * r.A) / (1000 * v.k) },
        { name: 'usedSpecifiedStrength', value: (v, r) => (v.fc * r.A) / (1000 * v.k) },
        { name: 'usedMeanOfFirstTwo', value: (v, r) => (v.P1 + v.P2) / 2 },
      ],
      valid: (x) => x > 0,
    },
  ],

  solution: (v, r) => [
    `Area of a core: π(${v.d})²/4 = ${g(r.A)} mm². First core: ${v.k}(${v.P1})(1000)/${g(r.A)} = ${say(r.f1)} MPa.`,
    `Mean of the three loads: ${g((v.P1 + v.P2 + v.P3) / 3)} kN, or ${g(r.mean)} MPa. Compared with ${v.fc} MPa: ${say(r.pct)}%.`,
    `For the mean, the third core needs 3(0.85)(${v.fc}) − ${g(r.f1)} − ${g(r.f2)} = ${g(r.byMean)} MPa. For a single core the limit is 0.75(${v.fc}) = ${g(0.75 * v.fc)} MPa.`,
    `The larger one governs, ${g(r.f3)} MPa. Load: ${g(r.f3)}(${g(r.A)})/[1000(${v.k})] = ${say(r.P3min)} kN.`,
  ],

  refs: ['NSCP 2015 Section 426.12.4: strength tests of cores', 'ASTM C42: drilled cores of concrete'],

  // Hand-solved: 0.95(180000)/7854 = 21.8; 21.77/24 = 90.7%; 18 governs over 16.4: 18(7854)/950 = 149.
  reference_instance: { vars: { d: 100, k: 0.95, P1: 180, P2: 190, P3: 170, fc: 24 }, answers: ['21.8', '90.7', '149'] },

  status: 'verified',
  bank_version: null,
};
