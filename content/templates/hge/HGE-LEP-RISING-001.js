// HGE-LEP-RISING-001 — backfill that rises from the wall: Rankine coefficient, horizontal thrust, overturning moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { slopedBackfill } from '../../../js/models/slopedBackfill.js';
import { figSlopedBackfill } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-RISING-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.rankine',
  archetype: 'Backfill that rises from the wall: Rankine coefficient, horizontal thrust, overturning moment',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 3, max: 7, step: 0.5, unit: 'm' },
    g: { min: 16, max: 19.5, step: 0.5, unit: 'kN/m³' },
    f: { min: 28, max: 38, step: 1, unit: '°' },
    b: { min: 10, max: 24, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the slope is at least 6° below the friction angle', test: (v) => v.b <= v.f - 6 },
  ],

  stem: 'A retaining wall {H} m high has a vertical back. Behind it lies dry sand with a unit weight of {g} kN/m³ and an angle of internal friction of {f}°. The surface of the sand rises from the top of the wall at {b}° to the horizontal. By Rankine the thrust acts parallel to this surface, with K<sub>a</sub> = cos β[cos β − √(cos²β − cos²φ)]/[cos β + √(cos²β − cos²φ)].',

  figure: figSlopedBackfill,
  model: slopedBackfill,
  live: null,

  items: [
    {
      ask: 'Determine the active earth pressure coefficient.',
      pick: 'K', unit: '', sig: 3,
      distractors: [
        { name: 'tookLevelSurface', value: (v, r) => r.K0 },
        { name: 'leftOutCosine', value: (v, r) => r.K / Math.cos((v.b * Math.PI) / 180) },
        { name: 'addedSlopeToFriction', value: (v, r) => Math.tan(((45 - (v.f + v.b) / 2) * Math.PI) / 180) ** 2 },
        { name: 'subtractedSlope', value: (v, r) => Math.tan(((45 - (v.f - v.b) / 2) * Math.PI) / 180) ** 2 },
        { name: 'tookAtRest', value: (v, r) => 1 - Math.sin((v.f * Math.PI) / 180) },
        { name: 'usedCosineTwice', value: (v, r) => r.K * Math.cos((v.b * Math.PI) / 180) },
      ],
      valid: (x) => x < 1,
    },
    {
      ask: 'Determine the horizontal part of the active thrust on each meter of the wall.',
      pick: 'Ph', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'gaveWholeThrust', value: (v, r) => r.P },
        { name: 'gaveVerticalPart', value: (v, r) => r.Pv },
        { name: 'tookLevelSurface', value: (v, r) => (v.g * r.K0 * v.H * v.H) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Ph },
        { name: 'tookLevelSurfaceAndCosine', value: (v, r) => ((v.g * r.K0 * v.H * v.H) / 2) * Math.cos((v.b * Math.PI) / 180) },
        { name: 'tookAtRest', value: (v, r) => ((1 - Math.sin((v.f * Math.PI) / 180)) * v.g * v.H * v.H) / 2 },
      ],
    },
    {
      ask: 'Determine the overturning moment of this horizontal part about the foot of the wall, for each meter.',
      pick: 'M', unit: 'kN·m/m', sig: 3,
      distractors: [
        { name: 'tookHalfHeight', value: (v, r) => (r.Ph * v.H) / 2 },
        { name: 'tookTwoThirds', value: (v, r) => (2 * r.Ph * v.H) / 3 },
        { name: 'usedWholeThrust', value: (v, r) => (r.P * v.H) / 3 },
        { name: 'tookLevelSurface', value: (v, r) => (v.g * r.K0 * v.H ** 3) / 6 },
        { name: 'usedVerticalPart', value: (v, r) => (r.Pv * v.H) / 3 },
        { name: 'tookQuarterHeight', value: (v, r) => (r.Ph * v.H) / 4 },
      ],
    },
  ],

  solution: (v, r) => [
    `cos β = ${g(Math.cos((v.b * Math.PI) / 180))}, cos φ = ${g(Math.cos((v.f * Math.PI) / 180))}, and √(cos²β − cos²φ) = ${g(Math.sqrt(Math.cos((v.b * Math.PI) / 180) ** 2 - Math.cos((v.f * Math.PI) / 180) ** 2))}.`,
    `K<sub>a</sub> = ${g(Math.cos((v.b * Math.PI) / 180))}(${g(Math.cos((v.b * Math.PI) / 180))} − ${g(Math.sqrt(Math.cos((v.b * Math.PI) / 180) ** 2 - Math.cos((v.f * Math.PI) / 180) ** 2))})/(${g(Math.cos((v.b * Math.PI) / 180))} + ${g(Math.sqrt(Math.cos((v.b * Math.PI) / 180) ** 2 - Math.cos((v.f * Math.PI) / 180) ** 2))}) = ${say(r.K)}. A level surface would give only ${g(r.K0)}.`,
    `Thrust, parallel to the surface: ½(${v.g})(${g(r.K)})(${v.H})² = ${g(r.P)} kN/m.`,
    `Horizontal part: ${g(r.P)} cos ${v.b}° = ${say(r.Ph)} kN/m.`,
    `It acts ${g(v.H / 3)} m above the foot: ${g(r.Ph)}(${g(v.H / 3)}) = ${say(r.M)} kN·m/m.`,
  ],

  refs: ['Soil mechanics: Rankine active pressure with a sloping backfill'],

  // Hand-solved: 0.93969(0.93969 − 0.36479)/(0.93969 + 0.36479) = 0.414; 56.332 cos 20° = 52.9; × 4/3 = 70.6.
  reference_instance: { vars: { H: 4, g: 17, f: 30, b: 20 }, answers: ['0.414', '52.9', '70.6'] },

  status: 'verified',
  bank_version: null,
};
