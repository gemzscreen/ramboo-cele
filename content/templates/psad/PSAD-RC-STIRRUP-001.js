// PSAD-RC-STIRRUP-001 — beam with given stirrups: design shear, factored load, end of the stirrups.
// Situation. Original scenario and wording (ROADMAP §3).
import { stirrupStrength } from '../../../js/models/stirrupStrength.js';
import { figStirrupSpan } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-STIRRUP-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Beam with given stirrups: design shear, factored load, end of the stirrups',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    d: { min: 400, max: 600, step: 50, unit: 'mm' },
    s: { min: 125, max: 250, step: 25, unit: 'mm' },
    Ln: { min: 5, max: 8, step: 0.5, unit: 'm' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the stirrups are within the code limits', test: (v) => { let r; try { r = stirrupStrength(v); } catch { return false; } return r.Vs > 0; } },
    { rule: 'the stirrups give at least 40% of what the concrete gives', test: (v) => { let r; try { r = stirrupStrength(v); } catch { return false; } return r.Vs >= 0.4 * r.Vc; } },
    { rule: 'a tension-controlled section can carry the moment of that load', test: (v) => { let r; try { r = stirrupStrength(v); } catch { return false; } return (r.wu * v.Ln ** 2) / 8 <= (0.9 * 0.85 * v.fc * v.b * v.d ** 2 * (v.fc > 28 ? 0.3 * 0.85 : 0.31875 * 0.840625)) / 1e6; } },
  ],

  stem: 'A simple beam of normal-weight concrete is {b} mm wide with an effective depth of {d} mm and a clear span of {Ln} m between the walls it rests on. It has two-leg vertical stirrups of 10 mm bars, {s} mm apart, with f<sub>yt</sub> = 275 MPa. f′<sub>c</sub> = {fc} MPa. The load is uniform along the top of the beam. Use φ = 0.75 and V<sub>c</sub> = 0.17√f′<sub>c</sub>b<sub>w</sub>d.',

  figure: figStirrupSpan,
  model: stirrupStrength,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength of the beam where it has these stirrups.',
      pick: 'phiVn', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.phiVn / 0.75 },
        { name: 'leftOutStirrups', value: (v, r) => 0.75 * r.Vc },
        { name: 'leftOutConcrete', value: (v, r) => 0.75 * r.Vs },
        { name: 'countedOneLeg', value: (v, r) => 0.75 * (r.Vc + r.Vs / 2) },
        { name: 'reducedConcreteOnly', value: (v, r) => 0.75 * r.Vc + r.Vs },
      ],
    },
    {
      ask: 'What factored uniform load, with the weight of the beam in it, makes the shear at the critical section equal to that strength?',
      pick: 'wu', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedFaceOfSupport', value: (v, r) => (2 * r.phiVn) / v.Ln },
        { name: 'usedWholeSpan', value: (v, r) => r.phiVn / v.Ln },
        { name: 'usedHalfDepth', value: (v, r) => r.phiVn / (v.Ln / 2 - v.d / 2000) },
        { name: 'leftOutPhi', value: (v, r) => r.wu / 0.75 },
        { name: 'tookDepthOffSpan', value: (v, r) => r.phiVn / (v.Ln - v.d / 1000) },
      ],
    },
    {
      ask: 'Under that load, how far from the face of the wall does NSCP 2015 require stirrups?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWholeConcrete', value: (v, r) => v.Ln / 2 - (0.75 * r.Vc) / r.wu },
        { name: 'gaveDistanceFromMidspan', value: (v, r) => v.Ln / 2 - r.x },
        { name: 'leftOutPhi', value: (v, r) => v.Ln / 2 - (0.5 * r.Vc) / r.wu },
        { name: 'gaveWholeHalf', value: (v, r) => v.Ln / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `V<sub>c</sub> = 0.17√${v.fc}(${v.b})(${v.d})/1000 = ${g(r.Vc)} kN.`,
    `V<sub>s</sub> = A<sub>v</sub>f<sub>yt</sub>d/s = 157.08(275)(${v.d})/${v.s}/1000 = ${g(r.Vs)} kN.`,
    `φV<sub>n</sub> = 0.75(${g(r.Vc)} + ${g(r.Vs)}) = ${say(r.phiVn)} kN.`,
    `The support pushes up under the beam and the load is on top, so the critical section is at d from the face: V<sub>u</sub> = w<sub>u</sub>(${v.Ln / 2} − ${v.d / 1000}).`,
    `w<sub>u</sub> = ${g(r.phiVn)}/${g(v.Ln / 2 - v.d / 1000)} = ${say(r.wu)} kN/m.`,
    `Stirrups are required where V<sub>u</sub> is more than 0.5φV<sub>c</sub> = ${g(0.375 * r.Vc)} kN, that is ${g((0.375 * r.Vc) / r.wu)} m from midspan.`,
    `x = ${v.Ln / 2} − ${g((0.375 * r.Vc) / r.wu)} = ${say(r.x)} m.`,
  ],

  refs: ['NSCP 2015 Section 422.5: shear strength of concrete and stirrups', 'NSCP 2015 Section 409.4.3.2: critical section at d from the face', 'NSCP 2015 Section 409.6.3.1: stirrups where V<sub>u</sub> is more than 0.5φV<sub>c</sub>'],

  // Hand-solved: 134.93 + 143.99; × 0.75 = 209.2; /2.5 = 83.7; 3 − 50.6/83.68 = 2.40.
  reference_instance: { vars: { b: 300, d: 500, s: 150, Ln: 6, fc: 28 }, answers: ['209', '83.7', '2.40'] },

  status: 'verified',
  bank_version: null,
};
