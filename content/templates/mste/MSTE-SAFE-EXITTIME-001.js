// MSTE-SAFE-EXITTIME-001 — people leave a building by stairs: time until the last one is outside.
// Single item. Original scenario and wording (ROADMAP §3).
import { exitTime } from '../../../js/models/exitTime.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-EXITTIME-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'People leave a building by stairs: time until the last one is outside',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    N: { min: 200, max: 800, step: 20, unit: 'people' },
    k: { min: 2, max: 3, step: 1, unit: 'stairs' },
    w: { min: 1.2, max: 1.8, step: 0.1, unit: 'm' },
    f: { min: 45, max: 60, step: 5, unit: '/m·min' },
    s: { min: 20, max: 50, step: 5, unit: 'm' },
    v: { min: 18, max: 30, step: 2, unit: 'm/min' },
  },
  constraints: [
    { rule: 'the wait and the walk both count', test: (v) => { let r; try { r = exitTime(v); } catch { return false; } return r.t1 >= 0.5 * r.t2 && r.t2 >= 0.25 * r.t1; } },
    { rule: 'the time is 2 to 7 minutes', test: (v) => { let r; try { r = exitTime(v); } catch { return false; } return r.t >= 2 && r.t <= 7; } },
  ],

  stem: 'In a fire drill, {N} people leave the top floor of a building by {k} stairs, each {w} m wide. The people share the stairs evenly. People wait at the doors of the stairs from the start. At a door, {f} people pass in a minute for each meter of width. The way down to the street is {s} m long, and people walk it at {v} m a minute.',

  figure: null,
  model: exitTime,
  live: null,

  items: [
    {
      ask: 'How long after the first person enters a stair is the last person outside?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'passOnly', value: (v, r) => r.t1 },
        { name: 'walkOnly', value: (v, r) => r.t2 },
        { name: 'oneStair', value: (v, r) => v.k * r.t1 + r.t2 },
        { name: 'leftOutWidth', value: (v, r) => v.N / (v.k * v.f) + r.t2 },
        { name: 'longerOne', value: (v, r) => Math.max(r.t1, r.t2) },
        { name: 'difference', value: (v, r) => Math.abs(r.t1 - r.t2) },
        { name: 'walkTwice', value: (v, r) => r.t1 + 2 * r.t2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `One stair lets ${v.w}(${v.f}) = ${g(v.w * v.f)} people pass in a minute, and ${v.k} stairs let ${g(v.k * v.w * v.f)} pass.`,
    `The last person enters after ${v.N}/${g(v.k * v.w * v.f)} = ${g(r.t1)} min, and then walks ${v.s}/${v.v} = ${g(r.t2)} min.`,
    `${g(r.t1)} + ${g(r.t2)} = ${say(r.t)} min. A blocked stair makes this much longer, so exits must stay clear at all times.`,
  ],

  refs: ['Safety: ways out of a building'],

  // Hand-solved: 4.5.
  reference_instance: { vars: { N: 360, k: 2, w: 1.2, f: 50, s: 30, v: 20 }, answers: ['4.50'] },

  status: 'verified',
  bank_version: null,
};
