// PSAD-CMT-REBOUND-001 — rebound hammer corrected with two cores: correction factor, strength of a wall, reading that shows a wanted strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { reboundHammer } from '../../../js/models/reboundHammer.js';
import { figRebound } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-REBOUND-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Rebound hammer corrected with two cores: correction factor, strength of a wall, reading that shows a wanted strength',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 1.1, max: 1.6, step: 0.1, unit: '' },
    q: { min: 10, max: 24, step: 2, unit: '' },
    R: { min: 34, max: 46, step: 1, unit: '' },
    f: { min: 20, max: 45, step: 0.5, unit: 'MPa' },
    Q: { min: 34, max: 46, step: 1, unit: '' },
    e: { min: 20, max: 45, step: 0.5, unit: 'MPa' },
    X: { min: 30, max: 46, step: 1, unit: '' },
    F: { min: 21, max: 35, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'cores close to the curve', test: (v) => v.f / (v.p * v.R - v.q) >= 0.72 && v.f / (v.p * v.R - v.q) <= 1.15 && v.e / (v.p * v.Q - v.q) >= 0.72 && v.e / (v.p * v.Q - v.q) <= 1.15 },
    { rule: 'three different places', test: (v) => Math.abs(v.R - v.Q) >= 2 && Math.abs(v.X - v.R) >= 2 && Math.abs(v.X - v.Q) >= 2 },
    { rule: 'cores that agree', test: (v) => Math.abs(v.f / (v.p * v.R - v.q) - v.e / (v.p * v.Q - v.q)) <= 0.15 },
    { rule: 'a common reading', test: (v) => { let r; try { r = reboundHammer(v); } catch { return false; } return r.r >= 28 && r.r <= 48; } },
    { rule: 'a real correction', test: (v) => { let r; try { r = reboundHammer(v); } catch { return false; } return Math.abs(r.k - 1) >= 0.05; } },
    { rule: 'a common concrete', test: (v) => { let r; try { r = reboundHammer(v); } catch { return false; } return r.s >= 15 && r.s <= 50; } },
  ],

  stem: 'The curve of a rebound hammer is f = {p}R − {q}, with the strength f in MPa and the reading R. At two places of a wall, cores were taken after the hammer test. At the first place the reading was {R}, and the core had a strength of {f} MPa. At the second place the reading was {Q}, and the core had {e} MPa.',

  figure: figRebound,
  model: reboundHammer,
  live: null,

  items: [
    {
      ask: 'What is the correction factor for the curve? At each of the two places, divide the core strength by the curve strength. Then take the mean of the two results.',
      pick: 'k', unit: '', sig: 3,
      distractors: [
        { name: 'firstCore', value: (v, r) => v.f / (v.p * v.R - v.q) },
        { name: 'secondCore', value: (v, r) => v.e / (v.p * v.Q - v.q) },
        { name: 'turnedAround', value: (v, r) => 1 / r.k },
        { name: 'constantLeftOut', value: (v, r) => (v.f / (v.p * v.R) + v.e / (v.p * v.Q)) / 2 },
        { name: 'coreOverReading', value: (v, r) => (v.f / v.R + v.e / v.Q) / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.k },
        { name: 'half', value: (v, r) => r.k / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
    {
      ask: 'What is the corrected strength at another place, where the reading is {X}?',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'noCorrection', value: (v, r) => v.p * v.X - v.q },
        { name: 'correctionTurned', value: (v, r) => (v.p * v.X - v.q) / r.k },
        { name: 'slopeOnly', value: (v, r) => r.k * v.p * v.X - v.q },
        { name: 'constantLeftOut', value: (v, r) => r.k * v.p * v.X },
        { name: 'meanOfCores', value: (v, r) => (v.f + v.e) / 2 },
        { name: 'half', value: (v, r) => r.s / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'Which reading shows a corrected strength of {F} MPa?',
      pick: 'r', unit: '', sig: 3,
      distractors: [
        { name: 'noCorrection', value: (v, r) => (v.F + v.q) / v.p },
        { name: 'correctionTurned', value: (v, r) => (v.F * r.k + v.q) / v.p },
        { name: 'constantLeftOut', value: (v, r) => v.F / (r.k * v.p) },
        { name: 'constantSubtracted', value: (v, r) => Math.abs(v.F / r.k - v.q) / v.p },
        { name: 'inProportion', value: (v, r) => (v.X * v.F) / r.s },
        { name: 'wholeCorrected', value: (v, r) => (v.F + v.q) / (r.k * v.p) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r) >= 0.03 * r.r,
    },
  ],

  solution: (v, r) => [
    `The curve gives ${v.p}(${v.R}) − ${v.q} = ${g(v.p * v.R - v.q)} MPa and ${v.p}(${v.Q}) − ${v.q} = ${g(v.p * v.Q - v.q)} MPa. Core over curve: ${v.f}/${g(v.p * v.R - v.q)} = ${g(v.f / (v.p * v.R - v.q))} and ${v.e}/${g(v.p * v.Q - v.q)} = ${g(v.e / (v.p * v.Q - v.q))}. Mean: ${say(r.k)}.`,
    `${g(r.k)}[${v.p}(${v.X}) − ${v.q}] = ${g(r.k)}(${g(v.p * v.X - v.q)}) = ${say(r.s)} MPa.`,
    `The curve must show ${v.F}/${g(r.k)} = ${g(v.F / r.k)} MPa, so R = (${g(v.F / r.k)} + ${v.q})/${v.p} = ${say(r.r)}. The hammer feels only the outer layer. Old concrete has a hard skin and wet concrete a soft one, so the curve alone can be far off. More than two cores give a safer factor.`,
  ],

  refs: ['Materials testing: rebound hammer with cores'],

  // Hand-solved: (27/32.4 + 33/38)/2 = 0.850877; x 29.6 = 25.1860; (32.9072 + 18)/1.4 = 36.3623.
  reference_instance: { vars: { p: 1.4, q: 18, R: 36, f: 27, Q: 40, e: 33, X: 34, F: 28 }, answers: ['0.851', '25.2', '36.4'] },

  status: 'verified',
  bank_version: null,
};
