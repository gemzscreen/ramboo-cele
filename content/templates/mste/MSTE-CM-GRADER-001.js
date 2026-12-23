// MSTE-CM-GRADER-001 — hours of a road grader for passes at two speeds.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { graderHours } from '../../../js/models/graderHours.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-GRADER-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Hours of a road grader for passes at two speeds',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 3, max: 15, step: 0.5, unit: 'km' },
    n1: { min: 2, max: 4, step: 1, unit: 'passes' },
    s1: { min: 3, max: 5, step: 0.5, unit: 'km/h' },
    n2: { min: 2, max: 5, step: 1, unit: 'passes' },
    s2: { min: 6, max: 10, step: 0.5, unit: 'km/h' },
    f: { min: 65, max: 85, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the job takes 4 to 24 hours', test: (v) => { let r; try { r = graderHours(v); } catch { return false; } return r.T >= 4 && r.T <= 24; } },
  ],

  stem: 'A grader must shape {L} km of a gravel road. It makes {n1} passes over the whole length at {s1} km/h to cut and spread, and then {n2} passes at {s2} km/h to finish. The job efficiency is {f}%. Turns are included in the efficiency.',

  figure: null,
  model: graderHours,
  live: null,

  items: [
    {
      ask: 'How many hours does the grader need?',
      pick: 'T', unit: 'h', sig: 3,
      distractors: [
        { name: 'leftOutEfficiency', value: (v, r) => r.net },
        { name: 'multipliedByEfficiency', value: (v, r) => (r.net * v.f) / 100 },
        { name: 'tookMeanSpeed', value: (v, r) => (100 * (v.n1 + v.n2) * v.L) / ((v.s1 + v.s2) / 2) / v.f },
        { name: 'leftOutFinishing', value: (v, r) => (100 * v.n1 * v.L) / v.s1 / v.f },
        { name: 'swappedSpeeds', value: (v, r) => (100 * ((v.n1 * v.L) / v.s2 + (v.n2 * v.L) / v.s1)) / v.f },
        { name: 'usedOnePassEach', value: (v, r) => (100 * (v.L / v.s1 + v.L / v.s2)) / v.f },
        { name: 'addedLostPart', value: (v, r) => r.net * (2 - v.f / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Cut and spread: ${v.n1}(${v.L})/${v.s1} = ${g((v.n1 * v.L) / v.s1)} h. Finish: ${v.n2}(${v.L})/${v.s2} = ${g((v.n2 * v.L) / v.s2)} h.`,
    `Working time without delays: ${g(r.net)} h.`,
    `With an efficiency of ${v.f}%: ${g(r.net)}/${v.f / 100} = ${say(r.T)} h.`,
  ],

  refs: ['Construction methods: output of a motor grader'],

  // Hand-solved: 2(6)/4 + 3(6)/6 = 6; 6/0.75 = 8.00.
  reference_instance: { vars: { L: 6, n1: 2, s1: 4, n2: 3, s2: 6, f: 75 }, answers: ['8.00'] },

  status: 'verified',
  bank_version: null,
};
