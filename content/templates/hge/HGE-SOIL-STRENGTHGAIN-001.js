// HGE-SOIL-STRENGTHGAIN-001 — clay with a history of higher stress: overconsolidation ratio, undrained strength, strength after a fill.
// Situation. Original scenario and wording (ROADMAP §3).
import { strengthGain } from '../../../js/models/strengthGain.js';
import { figClayGain } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-STRENGTHGAIN-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Clay with a history of higher stress: overconsolidation ratio, undrained strength, strength after a fill',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p0: { min: 30, max: 90, step: 5, unit: 'kPa' },
    pc: { min: 80, max: 220, step: 5, unit: 'kPa' },
    dq: { min: 20, max: 160, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the ratio is 1.5 to 5', test: (v) => v.pc >= 1.5 * v.p0 && v.pc <= 5 * v.p0 },
    { rule: 'the fill passes the past stress or stays well below it', test: (v) => Math.abs((v.p0 + v.dq) / v.pc - 1) >= 0.08 },
  ],

  stem: 'A sample is taken from a deep layer of clay at a depth where the vertical effective stress is {p0} kPa. A consolidation test shows that the clay once carried {pc} kPa. For this clay the undrained strength is s<sub>u</sub> = 0.22σ′<sub>v</sub>(OCR)<sup>0.8</sup>, where σ′<sub>v</sub> is the present vertical effective stress and OCR is the overconsolidation ratio, never less than 1.',

  figure: figClayGain,
  model: strengthGain,
  live: null,

  items: [
    {
      ask: 'Determine the overconsolidation ratio.',
      pick: 'O', unit: '', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => v.p0 / v.pc },
        { name: 'afterFill', value: (v, r) => v.pc / (v.p0 + v.dq) },
        { name: 'leftOutOne', value: (v, r) => r.O - 1 },
        { name: 'usedSum', value: (v, r) => (v.pc + v.p0) / v.p0 },
        { name: 'squareRoot', value: (v, r) => Math.sqrt(r.O) },
        { name: 'raised', value: (v, r) => r.O ** 0.8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.O) >= 0.03 * r.O,
    },
    {
      ask: 'Determine the undrained strength now.',
      pick: 'su', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutRatio', value: (v, r) => 0.22 * v.p0 },
        { name: 'usedPastStress', value: (v, r) => 0.22 * v.pc },
        { name: 'ratioTwice', value: (v, r) => 0.22 * v.pc * r.O ** 0.8 },
        { name: 'leftOutPower', value: (v, r) => 0.22 * v.p0 * r.O * 1.1 },
        { name: 'powerOnAll', value: (v, r) => (0.22 * v.p0 * r.O) ** 0.8 },
        { name: 'halved', value: (v, r) => r.su / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.su) >= 0.03 * r.su,
    },
    {
      ask: 'A wide fill, placed in stages, then adds {dq} kPa at this depth. Determine the undrained strength after the clay has consolidated fully under it.',
      pick: 'su2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noChange', value: (v, r) => r.su },
        { name: 'oldRatio', value: (v, r) => 0.22 * (v.p0 + v.dq) * r.O ** 0.8 },
        { name: 'leftOutRatio', value: (v, r) => 0.22 * (v.p0 + v.dq) * 0.9 },
        { name: 'addedFill', value: (v, r) => r.su + 0.22 * v.dq },
        { name: 'fillOnly', value: (v, r) => 0.22 * v.dq },
        { name: 'usedPastStress', value: (v, r) => 0.22 * v.pc },
        { name: 'doubled', value: (v, r) => 2 * r.su2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.su2) >= 0.03 * r.su2,
    },
  ],

  solution: (v, r) => [
    `OCR = ${v.pc}/${v.p0} = ${say(r.O)}.`,
    `s<sub>u</sub> = 0.22(${v.p0})(${g(r.O)})<sup>0.8</sup> = ${say(r.su)} kPa.`,
    `After consolidation σ′<sub>v</sub> = ${v.p0} + ${v.dq} = ${v.p0 + v.dq} kPa. ${v.p0 + v.dq >= v.pc ? `This is more than the clay ever carried, so OCR = 1 and s<sub>u</sub> = 0.22(${v.p0 + v.dq})` : `OCR = ${v.pc}/${v.p0 + v.dq} = ${g(r.O2)} and s<sub>u</sub> = 0.22(${v.p0 + v.dq})(${g(r.O2)})<sup>0.8</sup>`} = ${say(r.su2)} kPa, about ${Math.round(r.gain)}% more than now. This is why soft ground is often filled in stages, with a pause between them.`,
  ],

  refs: ['Soil mechanics: undrained strength and stress history'],

  // Hand-solved: 2.40; 22.2; 24.9.
  reference_instance: { vars: { p0: 50, pc: 120, dq: 40 }, answers: ['2.40', '22.2', '24.9'] },

  status: 'verified',
  bank_version: null,
};
