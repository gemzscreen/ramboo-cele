// MSTE-PHYS-SOUND-001 — sound level of several machines at a distance.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { soundSources } from '../../../js/models/soundSources.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-SOUND-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Sound level of several machines at a distance',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L1: { min: 82, max: 98, step: 1, unit: 'dB' },
    r1: { min: 4, max: 10, step: 1, unit: 'm' },
    r2: { min: 30, max: 150, step: 5, unit: 'm' },
    n: { min: 2, max: 6, step: 1, unit: 'machines' },
  },
  constraints: [
    { rule: 'the level at the far point is 55 to 90 dB', test: (v) => { let r; try { r = soundSources(v); } catch { return false; } return r.L >= 55 && r.L <= 90; } },
    { rule: 'the two corrections differ', test: (v) => { let r; try { r = soundSources(v); } catch { return false; } return r.fall - r.gain >= 5; } },
  ],

  stem: 'One generator gives a sound level of {L1} dB at a distance of {r1} m in the open. {n} of these generators stand close together at a site, and all of them run. A school is {r2} m away. The sound spreads evenly in all directions, and nothing absorbs or reflects it.',

  figure: null,
  model: soundSources,
  live: null,

  items: [
    {
      ask: 'Determine the sound level at the school.',
      pick: 'L', unit: 'dB', sig: 3,
      distractors: [
        { name: 'leftOutNumber', value: (v, r) => v.L1 - r.fall },
        { name: 'usedTenForDistance', value: (v, r) => v.L1 - r.fall / 2 + r.gain },
        { name: 'usedTwentyForNumber', value: (v, r) => v.L1 - r.fall + 2 * r.gain },
        { name: 'subtractedNumber', value: (v, r) => v.L1 - r.fall - r.gain },
        { name: 'gaveNearLevel', value: (v, r) => v.L1 + r.gain },
        { name: 'usedThirtyForDistance', value: (v, r) => v.L1 - 1.5 * r.fall + r.gain },
      ],
    },
  ],

  solution: (v, r) => [
    `The intensity falls with the square of the distance. In decibels: 20 log(${v.r2}/${v.r1}) = ${g(r.fall)} dB.`,
    `${v.n} equal sources give ${v.n} times the intensity: 10 log ${v.n} = ${g(r.gain)} dB.`,
    `Level: ${v.L1} − ${g(r.fall)} + ${g(r.gain)} = ${say(r.L)} dB.`,
  ],

  refs: ['Physics: sound level and the inverse-square law'],

  // Hand-solved: 90 − 20 + 6.02 = 76.0.
  reference_instance: { vars: { L1: 90, r1: 5, r2: 50, n: 4 }, answers: ['76.0'] },

  status: 'verified',
  bank_version: null,
};
