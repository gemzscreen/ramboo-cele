// MSTE-SAFE-GAMMA-001 — gamma rays for weld tests: distance of the safety rope.
// Single item. Original scenario and wording (ROADMAP §3).
import { gammaSafe } from '../../../js/models/gammaSafe.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-GAMMA-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Gamma rays for weld tests: distance of the safety rope',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 60, max: 260, step: 10, unit: 'mSv/h' },
    t: { min: 100, max: 250, step: 10, unit: 'mm' },
    hv: { min: 45, max: 60, step: 5, unit: 'mm' },
    a: { min: 10, max: 25, step: 5, unit: 'µSv/h' },
  },
  constraints: [
    { rule: 'the distance fits a site', test: (v) => { let r; try { r = gammaSafe(v); } catch { return false; } return r.d >= 8 && r.d <= 80; } },
  ],

  stem: 'The welds of a pipe are tested with a gamma source at night. At 1 m from the source, with nothing in between, the dose rate is {D} mSv/h. A concrete wall {t} mm thick stands between the source and the other workers. The rays cross it at right angles, and every {hv} mm of this concrete halves the dose rate. Behind the wall a safety rope is put where the dose rate is {a} µSv/h. Neglect scattered rays.',

  figure: null,
  model: gammaSafe,
  live: null,

  items: [
    {
      ask: 'How far from the source must the rope be?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutWall', value: (v, r) => r.d0 },
        { name: 'halfRopeDistance', value: (v, r) => r.d / 2 },
        { name: 'wallAsShare', value: (v, r) => Math.sqrt((1000 * v.D * v.hv) / (v.t * v.a)) },
        { name: 'rootOfWallLeftOut', value: (v, r) => r.d0 * r.k },
        { name: 'doubleDistance', value: (v, r) => 2 * r.d },
        { name: 'oneHalving', value: (v, r) => r.d0 / Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.05 * r.d,
    },
  ],

  solution: (v, r) => [
    `The wall is ${v.t}/${v.hv} = ${g(v.t / v.hv)} halving layers thick, so the fraction ½<sup>${g(v.t / v.hv)}</sup> = ${g(r.k)} gets through.`,
    `With the wall in place, the dose rate referred to 1 m is ${v.D * 1000}(${g(r.k)}) = ${g(r.D1)} µSv/h. The dose rate falls with the square of the distance.`,
    `d = √(${g(r.D1)}/${v.a}) = ${say(r.d)} m. Where there is no wall, the rope must be ${g(r.d0)} m away. A dose meter confirms the distance.`,
  ],

  refs: ['Safety: radiation, inverse square law, shielding'],

  // Hand-solved: sqrt(10 000/25).
  reference_instance: { vars: { D: 160, t: 200, hv: 50, a: 25 }, answers: ['20.0'] },

  status: 'verified',
  bank_version: null,
};
