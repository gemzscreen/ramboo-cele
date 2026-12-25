// MSTE-MAT-ABRAMS-001 — two trial mixes: strength at another water-cement ratio by Abrams’ law.
// Single item. Original scenario and wording (ROADMAP §3).
import { abramsLaw } from '../../../js/models/abramsLaw.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-ABRAMS-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Two trial mixes: strength at another water-cement ratio by Abrams’ law',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    x: { min: 0.4, max: 0.5, step: 0.01, unit: '' },
    s: { min: 36, max: 46, step: 0.5, unit: 'MPa' },
    y: { min: 0.6, max: 0.7, step: 0.01, unit: '' },
    t: { min: 20, max: 28, step: 0.5, unit: 'MPa' },
    z: { min: 0.36, max: 0.74, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'a third ratio away from the two trials', test: (v) => Math.abs(v.z - v.x) >= 0.04 && Math.abs(v.z - v.y) >= 0.04 },
    { rule: 'constants of common materials', test: (v) => Math.log(v.s / v.t) >= 2 * (v.y - v.x) && Math.log(v.s / v.t) <= 4.5 * (v.y - v.x) },
    { rule: 'a strength that concrete can have', test: (v) => { let r; try { r = abramsLaw(v); } catch { return false; } return r.f >= 12 && r.f <= 65; } },
  ],

  stem: 'Two trial mixes with the same materials gave a 28-day strength of {s} MPa at a water-cement ratio of {x} and {t} MPa at a ratio of {y}. Abrams’ law says that the strength is A/Bˣ, where x is the water-cement ratio and A and B are constants for the materials.',

  figure: null,
  model: abramsLaw,
  live: null,

  items: [
    {
      ask: 'What strength does this law give for a ratio of {z}?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => v.s + ((v.t - v.s) * (v.z - v.x)) / (v.y - v.x) },
        { name: 'inProportionFirst', value: (v, r) => (v.s * v.x) / v.z },
        { name: 'inProportionSecond', value: (v, r) => (v.t * v.y) / v.z },
        { name: 'wrongWay', value: (v, r) => v.s * (v.s / v.t) ** ((v.z - v.x) / (v.y - v.x)) },
        { name: 'meanOfTrials', value: (v, r) => (v.s + v.t) / 2 },
        { name: 'fromTheOtherTrial', value: (v, r) => v.t * (v.t / v.s) ** ((v.z - v.x) / (v.y - v.x)) },
        { name: 'squareLaw', value: (v, r) => v.s * (v.x / v.z) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `Divide the two trials: ${v.s}/${v.t} = B^(${v.y} − ${v.x}). So ln B = ln(${g(v.s / v.t)})/${g(v.y - v.x)} = ${g(Math.log(v.s / v.t) / (v.y - v.x))}.`,
    `From the first trial, the ratio changes by ${v.z} − ${v.x} = ${g(v.z - v.x)}.`,
    `f = ${v.s}e^[−${g(Math.log(v.s / v.t) / (v.y - v.x))}(${g(v.z - v.x)})] = ${say(r.f)} MPa. The law holds for mixes that can be fully compacted.`,
  ],

  refs: ['Construction materials: Abrams’ water-cement ratio law'],

  // Hand-solved: root of 40(24) = 30.9839.
  reference_instance: { vars: { x: 0.45, s: 40, y: 0.65, t: 24, z: 0.55 }, answers: ['31.0'] },

  status: 'verified',
  bank_version: null,
};
