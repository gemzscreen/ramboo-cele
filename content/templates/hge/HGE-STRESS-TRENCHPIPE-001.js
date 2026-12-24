// HGE-STRESS-TRENCHPIPE-001 — pipe in a trench: load from the fill, share carried by the pipe, strength for the crushing test.
// Situation. Original scenario and wording (ROADMAP §3).
import { trenchPipe } from '../../../js/models/trenchPipe.js';
import { figTrenchPipe } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-TRENCHPIPE-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Pipe in a trench: load from the fill, share carried by the pipe, strength for the crushing test',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 0.4, max: 0.9, step: 0.1, unit: 'm' },
    B: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    H: { min: 2, max: 6, step: 0.5, unit: 'm' },
    g: { min: 17, max: 20, step: 0.5, unit: 'kN/m³' },
    k: { min: 0.11, max: 0.165, step: 0.005, unit: '' },
    Bf: { min: 1.5, max: 1.9, step: 0.4, unit: '' },
    F: { min: 1.25, max: 1.5, step: 0.25, unit: '' },
  },
  constraints: [
    { rule: 'the trench gives room on both sides of the pipe', test: (v) => v.B >= v.D + 0.4 && v.B <= v.D + 0.8 },
    { rule: 'the fill is deep against the width of the trench', test: (v) => v.H >= 2 * v.B },
    { rule: 'the two factors differ', test: (v) => Math.abs(v.F - v.Bf) >= 0.1 },
  ],

  stem: 'A stiff concrete pipe with an outside diameter of {D} m lies in a trench {B} m wide with vertical walls. The fill above the top of the pipe is {H} m deep and weighs {g} kN/m³. By Marston’s formula, the load on the pipe is W = CγB², with C = [1 − e<sup>−2Kμ(H/B)</sup>]/(2Kμ). For this fill Kμ = {k}.',

  figure: figTrenchPipe,
  model: trenchPipe,
  live: null,

  items: [
    {
      ask: 'Determine the load on 1 m of the pipe.',
      pick: 'Wc', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'wholeFill', value: (v, r) => v.g * v.B * v.H },
        { name: 'pipeWidth', value: (v, r) => v.g * v.D * v.H },
        { name: 'usedDiameter', value: (v, r) => r.C * v.g * v.D * v.D },
        { name: 'oneB', value: (v, r) => r.C * v.g * v.B * v.D },
        { name: 'leftOutTwo', value: (v, r) => ((1 - Math.exp((-v.k * v.H) / v.B)) / v.k) * v.g * v.B * v.B },
        { name: 'wallsOnly', value: (v, r) => v.g * v.B * v.H - r.Wc },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Wc) >= 0.03 * r.Wc,
    },
    {
      ask: 'What part of the whole weight of the fill above the pipe does the pipe carry? Count the full width of the trench.',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'wallsPart', value: (v, r) => 100 - r.p },
        { name: 'exponentOnly', value: (v, r) => 100 * (1 - Math.exp((-2 * v.k * v.H) / v.B)) },
        { name: 'ofPipeWidth', value: (v, r) => (100 * v.D) / v.B },
        { name: 'halfWay', value: (v, r) => (100 + r.p) / 2 },
        { name: 'halfFriction', value: (v, r) => (100 * (1 - Math.exp((-v.k * v.H) / v.B)) * v.B) / (v.k * v.H) },
        { name: 'squared', value: (v, r) => (r.p * r.p) / 100 },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'With its bedding, the pipe in the trench can carry {Bf} times the load that breaks it in the crushing test. What strength in that test does it need, with a factor of safety of {F}?',
      pick: 'S', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutBedding', value: (v, r) => v.F * r.Wc },
        { name: 'leftOutSafety', value: (v, r) => r.Wc / v.Bf },
        { name: 'multiplied', value: (v, r) => v.F * r.Wc * v.Bf },
        { name: 'safetyBelow', value: (v, r) => r.Wc / v.Bf / v.F },
        { name: 'loadItself', value: (v, r) => r.Wc },
        { name: 'wholeFill', value: (v, r) => (v.F * v.g * v.B * v.H) / v.Bf },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `2Kμ(H/B) = 2(${v.k})(${v.H}/${v.B}) = ${g((2 * v.k * v.H) / v.B)}. C = (1 − e^−${g((2 * v.k * v.H) / v.B)})/(2 × ${v.k}) = ${g(r.C)}. W = ${g(r.C)}(${v.g})(${v.B})² = ${say(r.Wc)} kN/m.`,
    `The fill weighs ${v.g}(${v.B})(${v.H}) = ${g(v.g * v.B * v.H)} kN/m. ${g(r.Wc)}/${g(v.g * v.B * v.H)} = ${say(r.p)}%. The rest hangs on the walls of the trench by friction, because the loose fill settles between them.`,
    `${v.F}(${g(r.Wc)})/${v.Bf} = ${say(r.S)} kN/m. The load grows faster than the width of the trench, until the trench is so wide that its walls no longer help. So a trench dug too wide can break a pipe that was chosen well.`,
  ],

  refs: ['Geotechnical: loads on buried pipes, Marston’s theory'],

  // Hand-solved: 45.5; 63.2; 45.5.
  reference_instance: { vars: { D: 0.6, B: 1, H: 4, g: 18, k: 0.125, Bf: 1.5, F: 1.25 }, answers: ['45.5', '63.2', '37.9'] },

  status: 'verified',
  bank_version: null,
};
