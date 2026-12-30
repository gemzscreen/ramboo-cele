// PSAD-PSC-CRACK-001 — prestressed beam: moment for zero bottom stress, cracking moment, load that cracks it.
// Situation. Original scenario and wording (ROADMAP §3).
import { prestressCracking } from '../../../js/models/prestressCracking.js';
import { figCrackBeam } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-CRACK-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.flexural-strength',
  archetype: 'Prestressed beam: moment for zero bottom stress, cracking moment, load that cracks it',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    h: { min: 500, max: 800, step: 50, unit: 'mm' },
    Pe: { min: 600, max: 1600, step: 50, unit: 'kN' },
    e: { min: 120, max: 250, step: 10, unit: 'mm' },
    L: { min: 8, max: 14, step: 1, unit: 'm' },
    fc: { min: 28, max: 41, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'usual concrete strengths', test: (v) => [28, 35, 41].includes(v.fc) },
    { rule: 'the tendon keeps 80 mm of concrete below its center', test: (v) => v.e <= v.h / 2 - 80 },
    { rule: 'the average prestress is 3 to 7 MPa', test: (v) => (1000 * v.Pe) / (v.b * v.h) >= 3 && (1000 * v.Pe) / (v.b * v.h) <= 7 },
    { rule: 'the beam is a fourteenth to a twenty-second of the span deep', test: (v) => 1000 * v.L >= 14 * v.h && 1000 * v.L <= 22 * v.h },
    { rule: 'the load at cracking is 8 kN/m or more', test: (v) => { let r; try { r = prestressCracking(v); } catch { return false; } return r.ws >= 8; } },
  ],

  stem: 'A prestressed concrete beam {b} mm wide and {h} mm deep rests on simple supports {L} m apart. After all losses the draped tendon pulls with {Pe} kN. It passes {e} mm below the center of the section at midspan and through the center at the supports. f′<sub>c</sub> = {fc} MPa. The modulus of rupture is f<sub>r</sub> = 0.62√f′<sub>c</sub>, and concrete weighs 24 kN/m³. Use the gross section.',

  figure: figCrackBeam,
  model: prestressCracking,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment that brings the stress at the bottom of the beam to zero.',
      pick: 'M0', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutCompression', value: (v, r) => (v.Pe * v.e) / 1000 },
        { name: 'leftOutEccentricity', value: (v, r) => (v.Pe * v.h) / 6000 },
        { name: 'subtractedKern', value: (v, r) => (v.Pe * (v.e - v.h / 6)) / 1000 },
        { name: 'usedThirdOfDepth', value: (v, r) => (v.Pe * (v.h / 3 + v.e)) / 1000 },
        { name: 'gaveCracking', value: (v, r) => r.Mcr },
      ],
    },
    {
      ask: 'Determine the cracking moment of the beam.',
      pick: 'Mcr', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gavePlainBeam', value: (v, r) => r.Mr },
        { name: 'gaveZeroStress', value: (v, r) => r.M0 },
        { name: 'subtractedRupture', value: (v, r) => r.M0 - r.Mr },
        { name: 'leftOutCompression', value: (v, r) => (v.Pe * v.e) / 1000 + r.Mr },
        { name: 'doubledRupture', value: (v, r) => r.M0 + 2 * r.Mr },
      ],
    },
    {
      ask: 'What uniform load, besides the weight of the beam, brings the bottom of the beam at midspan to its first crack?',
      pick: 'ws', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => r.ws + r.wb },
        { name: 'addedOwnWeight', value: (v, r) => r.ws + 2 * r.wb },
        { name: 'usedZeroStress', value: (v, r) => (8 * r.M0) / v.L ** 2 - r.wb },
        { name: 'usedContinuousBeam', value: (v, r) => (10 * r.Mcr) / v.L ** 2 - r.wb },
      ],
    },
  ],

  solution: (v, r) => [
    `At midspan the section modulus is S = bh²/6 = ${v.b}(${v.h})²/6 = ${g(r.S / 1e6)} × 10⁶ mm³. For a rectangle S/A = h/6 = ${g(v.h / 6)} mm.`,
    `The prestress alone puts the bottom under P/A + Pe/S. A moment M<sub>0</sub> = P(S/A + e) = ${v.Pe}(${g(v.h / 6)} + ${v.e})/1000 = ${say(r.M0)} kN·m takes that away.`,
    `f<sub>r</sub> = 0.62√${v.fc} = ${g(r.fr)} MPa. The concrete can take a further f<sub>r</sub>S = ${g(r.fr)}(${g(r.S / 1e6)}) = ${g(r.Mr)} kN·m before it cracks.`,
    `M<sub>cr</sub> = ${g(r.M0)} + ${g(r.Mr)} = ${say(r.Mcr)} kN·m.`,
    `Total load at cracking: 8(${g(r.Mcr)})/${v.L}² = ${g(r.ws + r.wb)} kN/m. Own weight: 24(${v.b / 1000})(${v.h / 1000}) = ${g(r.wb)} kN/m.`,
    `Load besides the own weight: ${g(r.ws + r.wb)} − ${g(r.wb)} = ${say(r.ws)} kN/m.`,
  ],

  refs: ['Prestressed concrete: cracking moment, NSCP 2015 Section 424'],

  // Hand-solved: 900(0.3) = 270; + 66.02 = 336; 26.88 − 4.32 = 22.6.
  reference_instance: { vars: { b: 300, h: 600, Pe: 900, e: 200, L: 10, fc: 35 }, answers: ['270', '336', '22.6'] },

  status: 'verified',
  bank_version: null,
};
