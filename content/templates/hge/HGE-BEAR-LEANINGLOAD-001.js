// HGE-BEAR-LEANINGLOAD-001 — strip footing under a load that leans: inclination factor, ultimate pressure, safe load.
// Situation. Original scenario and wording (ROADMAP §3).
import { tiltedLoad } from '../../../js/models/tiltedLoad.js';
import { figTiltedLoad } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-LEANINGLOAD-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.shallow-foundations',
  archetype: 'Strip footing under a load that leans: inclination factor, ultimate pressure, safe load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 1.2, max: 3, step: 0.1, unit: 'm' },
    D: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    g: { min: 16, max: 19.5, step: 0.5, unit: 'kN/m³' },
    q: { min: 30, max: 38, step: 1, unit: '°' },
    al: { min: 4, max: 14, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the load leans less than the sand allows', test: (v) => v.al <= 0.4 * v.q && v.al >= 0.12 * v.q },
  ],

  stem: 'A strip footing {B} m wide stands {D} m deep in dry sand with a unit weight of {g} kN/m³ and φ = {q}°. The load from an inclined strut acts at the center of the base and leans α = {al}° from the vertical. By the method of Meyerhof, the vertical part of the ultimate pressure is q<sub>u</sub> = γDN<sub>q</sub>i<sub>q</sub> + 0.5γBN<sub>γ</sub>i<sub>γ</sub>, with N<sub>q</sub> = e<sup>π tan φ</sup> tan²(45° + φ/2), N<sub>γ</sub> = (N<sub>q</sub> − 1) tan 1.4φ, i<sub>q</sub> = (1 − α/90°)² and i<sub>γ</sub> = (1 − α/φ)². Neglect the depth factors.',

  figure: figTiltedLoad,
  model: tiltedLoad,
  live: null,

  items: [
    {
      ask: 'Determine the inclination factor i<sub>γ</sub>.',
      pick: 'ig', unit: '', sig: 3,
      distractors: [
        { name: 'otherFactor', value: (v, r) => r.iq },
        { name: 'notSquared', value: (v, r) => 1 - v.al / v.q },
        { name: 'cosine', value: (v, r) => Math.cos((v.al * Math.PI) / 180) },
        { name: 'ratioSquared', value: (v, r) => 1 - (v.al / v.q) ** 2 },
        { name: 'fortyFive', value: (v, r) => (1 - v.al / 45) ** 2 },
        { name: 'squareCutShort', value: (v, r) => 1 - (2 * v.al) / v.q },
        { name: 'bothFactors', value: (v, r) => r.ig * r.iq },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ig) >= 0.03 * r.ig,
    },
    {
      ask: 'Determine the vertical part of the ultimate pressure.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'upright', value: (v, r) => r.A + r.C },
        { name: 'sameFactor', value: (v, r) => (r.A + r.C) * r.ig },
        { name: 'sameOtherFactor', value: (v, r) => (r.A + r.C) * r.iq },
        { name: 'swapped', value: (v, r) => r.A * r.ig + r.C * r.iq },
        { name: 'noDepth', value: (v, r) => r.C * r.ig },
        { name: 'noWidth', value: (v, r) => r.A * r.iq },
        { name: 'noHalf', value: (v, r) => r.A * r.iq + 2 * r.C * r.ig },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.qu) >= 0.03 * r.qu,
    },
    {
      ask: 'With a safety factor of 3, what leaning load may act on each meter of the footing?',
      pick: 'P', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => 3 * r.P },
        { name: 'pressureOnly', value: (v, r) => r.qu / 3 },
        { name: 'sidePart', value: (v, r) => r.P * Math.sin((v.al * Math.PI) / 180) },
        { name: 'upright', value: (v, r) => ((r.A + r.C) * v.B) / 3 },
        { name: 'sameOtherFactor', value: (v, r) => ((r.A + r.C) * r.iq * v.B) / 3 },
        { name: 'sameFactor', value: (v, r) => ((r.A + r.C) * r.ig * v.B) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `i<sub>γ</sub> = (1 − ${v.al}/${v.q})² = ${say(r.ig)}. For the other term, i<sub>q</sub> = (1 − ${v.al}/90)² = ${g(r.iq)}.`,
    `N<sub>q</sub> = ${g(r.Nq)} and N<sub>γ</sub> = ${g(r.Ng)}. q<sub>u</sub> = ${v.g}(${v.D})(${g(r.Nq)})(${g(r.iq)}) + 0.5(${v.g})(${v.B})(${g(r.Ng)})(${g(r.ig)}) = ${g(r.A * r.iq)} + ${g(r.C * r.ig)} = ${say(r.qu)} kPa. An upright load would reach ${g(r.A + r.C)} kPa.`,
    `The vertical part may be ${g(r.qu)}(${v.B})/3 = ${g((r.qu * v.B) / 3)} kN/m. The leaning load is this divided by cos ${v.al}°: ${say(r.P)} kN/m. The safety against sliding on the base must be checked too.`,
  ],

  refs: ['Foundation engineering: bearing capacity with inclined loads (Meyerhof)'],

  // Hand-solved: 32 deg, 10: 0.472656; iq = 0.790123; Nq = 23.1768, Ng = 22.0225; 21.6(Nq)(0.790123) + 18(Ng)(0.472656).
  reference_instance: { vars: { B: 2, D: 1.2, g: 18, q: 32, al: 10 }, answers: ['0.473', '583', '395'] },

  status: 'verified',
  bank_version: null,
};
