// PSAD-RC-STRUTTIE-001 — deep beam as a strut-and-tie model: tie force, steel of the tie, width of the strut.
// Situation. Original scenario and wording (ROADMAP §3).
import { strutAndTie } from '../../../js/models/strutAndTie.js';
import { figDeepBeam } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-STRUTTIE-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Deep beam as a strut-and-tie model: tie force, steel of the tie, width of the strut',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 600, max: 3000, step: 50, unit: 'kN' },
    l: { min: 2000, max: 4000, step: 100, unit: 'mm' },
    z: { min: 800, max: 2000, step: 50, unit: 'mm' },
    b: { min: 300, max: 600, step: 50, unit: 'mm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    fy: { min: 414, max: 415, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'one grade of steel', test: (v) => v.fy === 414 },
    { rule: 'a common concrete', test: (v) => [21, 24, 28, 35].includes(v.fc) },
    { rule: 'the struts are 35 to 60 degrees steep, but not 45', test: (v) => { let r; try { r = strutAndTie(v); } catch { return false; } return r.q >= 35 && r.q <= 60 && Math.abs(r.q - 45) >= 2.5; } },
    { rule: 'a strut of 100 to 400 mm', test: (v) => { let r; try { r = strutAndTie(v); } catch { return false; } return r.ws >= 100 && r.ws <= 400; } },
  ],

  stem: 'A deep transfer beam carries a column in the middle. The factored load, with the weight of the beam, is {P} kN. The centers of the supports are {l} mm apart. The beam is designed as a truss of two concrete struts and one tie of steel bars. The tie lies {z} mm below the point where the two struts meet under the load. The beam is {b} mm wide, f′<sub>c</sub> = {fc} MPa and f<sub>y</sub> = {fy} MPa. Use φ = 0.75 for struts and ties.',

  figure: figDeepBeam,
  model: strutAndTie,
  live: null,

  items: [
    {
      ask: 'Determine the factored force in the tie.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedSine', value: (v, r) => r.F },
        { name: 'inverted', value: (v, r) => (v.P * v.z) / v.l },
        { name: 'wholeLoad', value: (v, r) => (v.P * v.l) / (2 * v.z) },
        { name: 'halfLoad', value: (v, r) => v.P / 2 },
        { name: 'wholeSpan', value: (v, r) => (v.P * v.l) / (8 * v.z) },
        { name: 'usedCosine', value: (v, r) => (v.P * Math.cos((r.q * Math.PI) / 180)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'What area of steel does the tie need?',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'beamPhi', value: (v, r) => (1000 * r.T) / (0.9 * v.fy) },
        { name: 'noPhi', value: (v, r) => (1000 * r.T) / v.fy },
        { name: 'strutForce', value: (v, r) => (1000 * r.F) / (0.75 * v.fy) },
        { name: 'halfLoad', value: (v, r) => (500 * v.P) / (0.75 * v.fy) },
        { name: 'columnPhi', value: (v, r) => (1000 * r.T) / (0.65 * v.fy) },
        { name: 'multiplied', value: (v, r) => (750 * r.T) / v.fy },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
    {
      ask: 'Crack-control bars cross the struts, so the strength of their concrete is f<sub>ce</sub> = 0.85(0.75)f′<sub>c</sub>. Each strut is as wide as the beam. What is the least depth of a strut, measured at right angles to its axis?',
      pick: 'ws', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => 0.75 * r.ws },
        { name: 'reactionOnly', value: (v, r) => (500 * v.P) / (0.75 * r.fce * v.b) },
        { name: 'tieForce', value: (v, r) => (1000 * r.T) / (0.75 * r.fce * v.b) },
        { name: 'leftOutEightyFive', value: (v, r) => 0.85 * r.ws },
        { name: 'beamPhi', value: (v, r) => (1000 * r.F) / (0.9 * r.fce * v.b) },
        { name: 'columnPhi', value: (v, r) => (1000 * r.F) / (0.65 * r.fce * v.b) },
        { name: 'wholeLoad', value: (v, r) => (1000 * v.P) / (0.75 * r.fce * v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ws) >= 0.03 * r.ws,
    },
  ],

  solution: (v, r) => [
    `Each strut rises ${v.z} mm over ${v.l / 2} mm, so tan θ = ${g(v.z / (v.l / 2))} and θ = ${g(r.q)}°. Each support carries ${v.P / 2} kN. At the joint over a support, T = ${v.P / 2}/tan θ = ${say(r.T)} kN.`,
    `A<sub>s</sub> = T/(φf<sub>y</sub>) = ${g(1000 * r.T)}/[0.75(${v.fy})] = ${say(r.As)} mm². The tie has the same force from one support to the other, so all of these bars must run the full length and be anchored at the supports.`,
    `The force in a strut is F = ${v.P / 2}/sin θ = ${g(r.F)} kN. f<sub>ce</sub> = 0.85(0.75)(${v.fc}) = ${g(r.fce)} MPa. w = F/(φf<sub>ce</sub>b) = ${g(1000 * r.F)}/[0.75(${g(r.fce)})(${v.b})] = ${say(r.ws)} mm.`,
  ],

  refs: ['NSCP 2015, Section 423: strut-and-tie models'],

  // Hand-solved: 1600 kN, 1500 over 1200: hyp 1920.94; T = 800/0.8 = 1000; F = 800(1920.94)/1200 = 1280.62; As = 1 000 000/310.5; fce = 17.85; 0.75(17.85)(400) = 5355.
  reference_instance: { vars: { P: 1600, l: 3000, z: 1200, b: 400, fc: 28, fy: 414 }, answers: ['1000', '3220', '239'] },

  status: 'verified',
  bank_version: null,
};
