// PSAD-PSC-CANTILEVER-001 — prestressed cantilever: tendon force that balances the dead load, even stress, live load for zero stress at the top.
// Situation. Original scenario and wording (ROADMAP §3).
import { balancedArm } from '../../../js/models/balancedArm.js';
import { figPrestressedArm } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-CANTILEVER-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.tendon-profiles',
  archetype: 'Prestressed cantilever: tendon force that balances the dead load, even stress, live load for zero stress at the top',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 4, max: 8, step: 0.5, unit: 'm' },
    b: { min: 300, max: 450, step: 50, unit: 'mm' },
    h: { min: 500, max: 800, step: 50, unit: 'mm' },
    e: { min: 120, max: 320, step: 20, unit: 'mm' },
    w: { min: 8, max: 20, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the tendon has cover', test: (v) => v.e <= v.h / 2 - 70 },
    { rule: 'the even stress is 2 to 8 MPa', test: (v) => { let r; try { r = balancedArm(v); } catch { return false; } return r.f >= 2 && r.f <= 8; } },
  ],

  stem: 'A prestressed cantilever is {L} m long, with a section of {b} mm by {h} mm. The parabolic tendon lies {e} mm above the middle of the section at the wall. At the free end it is at the middle of the section and level. The dead load, with the weight of the beam, is {w} kN/m. Compression is taken as positive, and losses are left out.',

  figure: figPrestressedArm,
  model: balancedArm,
  live: null,

  items: [
    {
      ask: 'What tendon force just balances the dead load?',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'likeSimpleBeam', value: (v, r) => r.P / 4 },
        { name: 'fullMoment', value: (v, r) => 2 * r.P },
        { name: 'usedHalfHeight', value: (v, r) => (1000 * v.w * v.L * v.L) / v.h },
        { name: 'loadOnly', value: (v, r) => v.w * v.L },
        { name: 'usedThird', value: (v, r) => (2 * r.P) / 3 },
        { name: 'usedKernToo', value: (v, r) => (1000 * v.w * v.L * v.L) / 2 / (v.e + v.h / 6) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'With this force, what is the stress in the concrete at the wall under the dead load?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'addedBending', value: (v, r) => r.f * (1 + (6 * v.e) / v.h) },
        { name: 'doubled', value: (v, r) => 2 * r.f },
        { name: 'halfOnly', value: (v, r) => r.f / 2 },
        { name: 'subtractedBending', value: (v, r) => Math.abs(r.f * (1 - (6 * v.e) / v.h)) },
        { name: 'bendingOnly', value: (v, r) => (r.f * 6 * v.e) / v.h },
        { name: 'usedLowerHalf', value: (v, r) => (1000 * r.P) / (v.b * (v.h / 2 + v.e)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'What uniform live load on the whole length would bring the stress at the top of the beam at the wall to zero?',
      pick: 'wl', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'likeSimpleBeam', value: (v, r) => 4 * r.wl },
        { name: 'withDead', value: (v, r) => r.wl + v.w },
        { name: 'usedTwelve', value: (v, r) => r.wl / 2 },
        { name: 'sameAsDead', value: (v, r) => v.w },
        { name: 'doubled', value: (v, r) => 2 * r.wl },
        { name: 'usedThird', value: (v, r) => r.wl / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.wl) >= 0.03 * r.wl,
    },
  ],

  solution: (v, r) => [
    `The tendon lifts the beam with an even upward load. At the wall its moment must equal that of the dead load: P(${v.e / 1000}) = ${v.w}(${v.L})²/2 = ${g((v.w * v.L * v.L) / 2)} kN·m. P = ${say(r.P)} kN.`,
    `The two moments cancel in every section, so only the even compression P/A is left: ${g(1000 * r.P)}/[${v.b}(${v.h})] = ${say(r.f)} MPa from top to bottom. The beam does not bend up or down.`,
    `The live load pulls the top at the wall: 6M/(bh²) = ${g(r.f)} MPa gives M = ${g((r.f * v.b * v.h * v.h) / 6e6)} kN·m. w = 2M/L² = 2(${g((r.f * v.b * v.h * v.h) / 6e6)})/${v.L}² = ${say(r.wl)} kN/m.`,
  ],

  refs: ['Prestressed concrete: load balancing'],

  // Hand-solved: 900; 3.75; 5.
  reference_instance: { vars: { L: 6, b: 400, h: 600, e: 200, w: 10 }, answers: ['900', '3.75', '5.00'] },

  status: 'verified',
  bank_version: null,
};
