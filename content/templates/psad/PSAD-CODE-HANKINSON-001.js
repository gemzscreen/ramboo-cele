// PSAD-CODE-HANKINSON-001 — timber strut in a notch: allowable stress at an angle to the grain, largest push, least depth.
// Situation. Original scenario and wording (ROADMAP §3).
import { strutOnTimber } from '../../../js/models/strutOnTimber.js';
import { figRafterEnd } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-HANKINSON-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.masonry-timber-provisions',
  archetype: 'Timber strut in a notch: allowable stress at an angle to the grain, largest push, least depth',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Fc: { min: 8, max: 14, step: 0.5, unit: 'MPa' },
    Fp: { min: 1.8, max: 3.4, step: 0.1, unit: 'MPa' },
    q: { min: 25, max: 60, step: 5, unit: '°' },
    b: { min: 75, max: 150, step: 25, unit: 'mm' },
    d: { min: 100, max: 200, step: 25, unit: 'mm' },
    N: { min: 40, max: 160, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the push needs a depth of 100 to 300 mm, not close to the first', test: (v) => { let r; try { r = strutOnTimber(v); } catch { return false; } return r.dm >= 100 && r.dm <= 300 && Math.abs(r.dm - v.d) >= 0.08 * v.d; } },
  ],

  stem: 'A timber strut meets a level timber at {q}° to its grain. The end of the strut is cut square and sits in a notch, so that its whole end presses on the level timber in the direction of the strut. For the wood of the level timber, the allowable compression is {Fc} MPa along the grain and {Fp} MPa across the grain. Both timbers are {b} mm wide. The strut itself is strong enough. Use the Hankinson formula.',

  figure: figRafterEnd,
  model: strutOnTimber,
  live: null,

  items: [
    {
      ask: 'Determine the allowable compression in the direction of the strut.',
      pick: 'Fq', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'swappedAngle', value: (v, r) => (v.Fc * v.Fp) / (v.Fc * (1 - r.S) + v.Fp * r.S) },
        { name: 'straightMix', value: (v, r) => v.Fp + ((v.Fc - v.Fp) * (90 - v.q)) / 90 },
        { name: 'acrossOnly', value: (v, r) => v.Fp },
        { name: 'alongOnly', value: (v, r) => v.Fc },
        { name: 'mixBySquares', value: (v, r) => v.Fc * (1 - r.S) + v.Fp * r.S },
        { name: 'sinesNotSquared', value: (v, r) => (v.Fc * v.Fp) / (v.Fc * Math.sqrt(r.S) + v.Fp * Math.sqrt(1 - r.S)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fq) >= 0.03 * r.Fq,
    },
    {
      ask: 'The strut is {d} mm deep. What is the largest push that the level timber can take in bearing?',
      pick: 'Nm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'acrossOnly', value: (v, r) => (v.Fp * v.b * v.d) / 1000 },
        { name: 'alongOnly', value: (v, r) => (v.Fc * v.b * v.d) / 1000 },
        { name: 'usedLevelCut', value: (v, r) => r.Nm / Math.sqrt(r.S) },
        { name: 'verticalPart', value: (v, r) => r.Nm * Math.sqrt(r.S) },
        { name: 'swappedAngle', value: (v, r) => ((v.Fc * v.Fp) / (v.Fc * (1 - r.S) + v.Fp * r.S)) * v.b * v.d / 1000 },
        { name: 'halfOnly', value: (v, r) => r.Nm / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Nm) >= 0.03 * r.Nm,
    },
    {
      ask: 'What depth of strut gives just enough bearing area for a push of {N} kN?',
      pick: 'dm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'acrossOnly', value: (v, r) => (1000 * v.N) / (v.Fp * v.b) },
        { name: 'alongOnly', value: (v, r) => (1000 * v.N) / (v.Fc * v.b) },
        { name: 'verticalPart', value: (v, r) => r.dm * Math.sqrt(r.S) },
        { name: 'levelPart', value: (v, r) => r.dm * Math.sqrt(1 - r.S) },
        { name: 'squareEnd', value: (v, r) => Math.sqrt((1000 * v.N) / r.Fq) },
        { name: 'usedLevelCut', value: (v, r) => r.dm / Math.sqrt(r.S) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dm) >= 0.03 * r.dm,
    },
  ],

  solution: (v, r) => [
    `Fθ = F<sub>∥</sub>F<sub>⊥</sub>/(F<sub>∥</sub> sin²θ + F<sub>⊥</sub> cos²θ) = ${v.Fc}(${v.Fp})/[${v.Fc} sin² ${v.q}° + ${v.Fp} cos² ${v.q}°] = ${g(v.Fc * v.Fp)}/${g(r.D)} = ${say(r.Fq)} MPa.`,
    `Area: ${v.b}(${v.d}) = ${v.b * v.d} mm². Push: ${g(r.Fq)}(${v.b * v.d})/1000 = ${say(r.Nm)} kN.`,
    `d = ${v.N * 1000}/[${g(r.Fq)}(${v.b})] = ${say(r.dm)} mm. The wood is much weaker across the grain, so a steeper strut needs a larger end.`,
  ],

  refs: ['Timber: bearing at an angle to the grain (Hankinson)'],

  // Hand-solved: 36/5.25; 6.857(15000); 175.
  reference_instance: { vars: { Fc: 12, Fp: 3, q: 30, b: 100, d: 150, N: 120 }, answers: ['6.86', '103', '175'] },

  status: 'verified',
  bank_version: null,
};
