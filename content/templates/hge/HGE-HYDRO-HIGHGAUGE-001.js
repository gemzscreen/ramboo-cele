// HGE-HYDRO-HIGHGAUGE-001 — pressure gauge above the pipe that it measures: pressure in the pipe, height of the water, reading with some air in the line.
// Situation. Original scenario and wording (ROADMAP §3).
import { gaugeLine } from '../../../js/models/gaugeLine.js';
import { figHighGauge } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-HIGHGAUGE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Pressure gauge above the pipe that it measures: pressure in the pipe, height of the water, reading with some air in the line',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    z: { min: 1.5, max: 5, step: 0.25, unit: 'm' },
    p: { min: 25, max: 90, step: 5, unit: 'kPa' },
    c: { min: 0.4, max: 2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the height of the gauge counts', test: (v) => 9.81 * v.z >= 0.2 * v.p && 9.81 * v.z <= 0.9 * v.p },
    { rule: 'air in a part of the line only', test: (v) => v.c >= 0.2 * v.z && v.c <= 0.75 * v.z && Math.abs(v.c - v.z / 2) >= 0.08 * v.z },
  ],

  stem: 'A pressure gauge hangs on a wall, {z} m above the axis of a water pipe. A thin line full of water joins it to the pipe. The gauge shows {p} kPa. The water in the thin line is at rest. The unit weight of water is 9.81 kN/m³.',

  figure: figHighGauge,
  model: gaugeLine,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at the axis of the pipe.',
      pick: 'P', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'reading', value: (v, r) => v.p },
        { name: 'deducted', value: (v, r) => v.p - 9.81 * v.z },
        { name: 'halfHeight', value: (v, r) => v.p + 4.905 * v.z },
        { name: 'heightOnly', value: (v, r) => 9.81 * v.z },
        { name: 'twice', value: (v, r) => v.p + 19.62 * v.z },
        { name: 'absolute', value: (v, r) => r.P + 101.3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'The gauge is replaced by an open tube. How high above the place of the gauge does the water rise in it?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'abovePipe', value: (v, r) => r.H },
        { name: 'lessHeight', value: (v, r) => Math.abs(r.h - v.z) },
        { name: 'kiloPascal', value: (v, r) => v.p / 100 },
        { name: 'mercury', value: (v, r) => r.h / 13.6 },
        { name: 'half', value: (v, r) => r.h / 2 },
        { name: 'twiceHeight', value: (v, r) => r.H + v.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'Later air collects in the upper {c} m of the thin line, just below the gauge, and the pressure in the pipe is the same as before. Neglect the weight of the air. What does the gauge show then?',
      pick: 'A', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'asBefore', value: (v, r) => v.p },
        { name: 'airDeducted', value: (v, r) => v.p - 9.81 * v.c },
        { name: 'waterPart', value: (v, r) => v.p + 9.81 * (v.z - v.c) },
        { name: 'pipePressure', value: (v, r) => r.P },
        { name: 'halfAir', value: (v, r) => v.p + 4.905 * v.c },
        { name: 'waterDeducted', value: (v, r) => v.p - 9.81 * (v.z - v.c) },
        { name: 'twice', value: (v, r) => v.p + 19.62 * v.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
  ],

  solution: (v, r) => [
    `The water in the line presses down on the pipe: p = ${v.p} + 9.81(${v.z}) = ${say(r.P)} kPa.`,
    `h = ${v.p}/9.81 = ${say(r.h)} m above the gauge, or ${g(r.H)} m above the axis of the pipe.`,
    `Only ${g(v.z - v.c)} m of water is left above the pipe. The gauge shows ${g(r.P)} − 9.81(${g(v.z - v.c)}) = ${say(r.A)} kPa, which is 9.81(${v.c}) = ${g(9.81 * v.c)} kPa too much for a line that is taken to be full. So the air is let out of the line before a reading.`,
  ],

  refs: ['Hydrostatics: pressure gauges'],

  // Hand-solved: 4 m, 60 kPa, 1 m: 99.24; 6.116; 69.81.
  reference_instance: { vars: { z: 4, p: 60, c: 1 }, answers: ['99.2', '6.12', '69.8'] },

  status: 'verified',
  bank_version: null,
};
