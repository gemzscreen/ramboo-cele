// MSTE-TRANS-CRAWL-001 — loaded truck on a long upgrade: steady speed from its power.
// Single item. Original scenario and wording (ROADMAP §3).
import { crawlSpeed } from '../../../js/models/crawlSpeed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-CRAWL-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-flow',
  archetype: 'Loaded truck on a long upgrade: steady speed from its power',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 16, max: 36, step: 2, unit: 't' },
    P: { min: 130, max: 280, step: 10, unit: 'kW' },
    G: { min: 4, max: 8, step: 0.5, unit: '%' },
    f: { min: 8, max: 12, step: 1, unit: 'N/kN' },
  },
  constraints: [
    { rule: 'the speed is 22 to 60 km/h', test: (v) => { let r; try { r = crawlSpeed(v); } catch { return false; } return r.v >= 22 && r.v <= 60; } },
  ],

  stem: 'A loaded truck with a mass of {m} t climbs a long, steady grade of {G}%. Its engine gives {P} kW at the wheels. The rolling resistance is {f} N for each kN of weight. Leave out the drag of the air, and take the pull of the grade as the weight times the grade.',

  figure: null,
  model: crawlSpeed,
  live: null,

  items: [
    {
      ask: 'What steady speed can the truck keep on this grade?',
      pick: 'v', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gradeOnly', value: (v, r) => (3.6 * v.P) / ((r.W * v.G) / 100) },
        { name: 'metersPerSecond', value: (v, r) => r.v / 3.6 },
        { name: 'subtracted', value: (v, r) => (3.6 * v.P) / Math.abs((r.W * v.G) / 100 - (r.W * v.f) / 1000) },
        { name: 'rollingTwice', value: (v, r) => (3.6 * v.P) / (r.F + (r.W * v.f) / 1000) },
        { name: 'halfOnly', value: (v, r) => r.v / 2 },
        { name: 'rollingAsPercent', value: (v, r) => (360 * v.P) / (r.W * (v.G + v.f)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.025 * r.v,
    },
  ],

  solution: (v, r) => [
    `Weight: 9.81(${v.m}) = ${g(r.W)} kN. For a small slope the pull of the grade is ${v.G}% of it: ${g((r.W * v.G) / 100)} kN.`,
    `Rolling: ${v.f}(${g(r.W)})/1000 = ${g((r.W * v.f) / 1000)} kN. Together ${g(r.F)} kN.`,
    `v = P/F = ${v.P}/${g(r.F)} = ${g(r.v / 3.6)} m/s = ${say(r.v)} km/h. Such slow trucks hold up the traffic, and long grades often get an extra climbing lane.`,
  ],

  refs: ['Transportation engineering: vehicle resistance and power on grades'],

  // Hand-solved: 235.44(0.07) = 16.481 kN; 200/16.481 = 12.135 m/s = 43.7 km/h.
  reference_instance: { vars: { m: 24, P: 200, G: 6, f: 10 }, answers: ['43.7'] },

  status: 'verified',
  bank_version: null,
};
