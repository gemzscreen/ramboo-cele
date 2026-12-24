// HGE-FLOW-CANALSURGE-001 — gate of a canal closed in part: speed of the wave, flow left, time to reach a bridge.
// Situation. Original scenario and wording (ROADMAP §3).
import { canalSurge } from '../../../js/models/canalSurge.js';
import { figCanalSurge } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-CANALSURGE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Gate of a canal closed in part: speed of the wave, flow left, time to reach a bridge',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    y1: { min: 1.5, max: 3, step: 0.1, unit: 'm' },
    V1: { min: 1, max: 2.2, step: 0.1, unit: 'm/s' },
    y2: { min: 1.7, max: 3.8, step: 0.05, unit: 'm' },
    b: { min: 3, max: 10, step: 0.5, unit: 'm' },
    L: { min: 1, max: 5, step: 0.25, unit: 'km' },
  },
  constraints: [
    { rule: 'a clear wave', test: (v) => v.y2 >= 1.12 * v.y1 && v.y2 <= 1.32 * v.y1 },
    { rule: 'a part of the flow goes on', test: (v) => { let r; try { r = canalSurge(v); } catch { return false; } return r.V2 >= 0.15 * v.V1 && r.V2 <= 0.7 * v.V1; } },
  ],

  stem: 'Water flows {y1} m deep at {V1} m/s in a rectangular canal {b} m wide. An operator quickly closes a part of the gate at its lower end. A steep wave runs up the canal, against the flow. Behind it the water is {y2} m deep. Neglect the slope and the friction of the canal over the short length of the wave.',

  figure: figCanalSurge,
  model: canalSurge,
  live: null,

  items: [
    {
      ask: 'How fast does the wave move up along the canal, seen from the bank?',
      pick: 'Vw', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'seenFromWater', value: (v, r) => r.c },
        { name: 'withFlow', value: (v, r) => r.c + v.V1 },
        { name: 'smallWave', value: (v, r) => Math.sqrt(9.81 * v.y1) - v.V1 },
        { name: 'newDepth', value: (v, r) => Math.sqrt(9.81 * v.y2) - v.V1 },
        { name: 'smallNoFlow', value: (v, r) => Math.sqrt(9.81 * v.y1) },
        { name: 'wrongDepth', value: (v, r) => Math.sqrt((9.81 * v.y1 * (v.y1 + v.y2)) / (2 * v.y2)) - v.V1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vw) >= 0.03 * r.Vw,
    },
    {
      ask: 'How much water still flows through the gate just after the closing?',
      pick: 'Q2', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'before', value: (v, r) => r.Q1 },
        { name: 'stopped', value: (v, r) => r.Q1 - r.Q2 },
        { name: 'smallWave', value: (v, r) => r.Q1 - v.b * (Math.sqrt(9.81 * v.y1) - v.V1) * (v.y2 - v.y1) },
        { name: 'oldDepth', value: (v, r) => v.b * v.y1 * r.V2 },
        { name: 'waveSeenFromWater', value: (v, r) => r.Q1 - v.b * r.c * (v.y2 - v.y1) },
        { name: 'depthRatio', value: (v, r) => (r.Q1 * v.y1) / v.y2 },
        { name: 'halfClosed', value: (v, r) => r.Q1 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q2) >= 0.03 * r.Q2,
    },
    {
      ask: 'A bridge crosses the canal {L} km above the gate. How long after the closing does the wave arrive there?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'seenFromWater', value: (v, r) => (1000 * v.L) / r.c / 60 },
        { name: 'withFlow', value: (v, r) => (1000 * v.L) / (r.c + v.V1) / 60 },
        { name: 'speedOfWater', value: (v, r) => (1000 * v.L) / v.V1 / 60 },
        { name: 'smallWave', value: (v, r) => (1000 * v.L) / (Math.sqrt(9.81 * v.y1) - v.V1) / 60 },
        { name: 'smallNoFlow', value: (v, r) => (1000 * v.L) / Math.sqrt(9.81 * v.y1) / 60 },
        { name: 'newSpeed', value: (v, r) => (1000 * v.L) / r.V2 / 60 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Move along with the wave, so that it seems to stand still. Then the water comes in at c = V<sub>1</sub> + V<sub>w</sub>, and the wave is a hydraulic jump: c² = gy<sub>2</sub>(y<sub>1</sub> + y<sub>2</sub>)/(2y<sub>1</sub>) = 9.81(${v.y2})(${g(v.y1 + v.y2)})/[2(${v.y1})] = ${g(r.c * r.c)}, so c = ${g(r.c)} m/s. Seen from the bank, V<sub>w</sub> = ${g(r.c)} − ${v.V1} = ${say(r.Vw)} m/s.`,
    `The water that no longer passes the gate fills the canal behind the wave: Q<sub>1</sub> − Q<sub>2</sub> = bV<sub>w</sub>(y<sub>2</sub> − y<sub>1</sub>) = ${v.b}(${g(r.Vw)})(${g(v.y2 - v.y1)}) = ${g(r.Q1 - r.Q2)} m³/s. Q<sub>1</sub> = ${v.b}(${v.y1})(${v.V1}) = ${g(r.Q1)} m³/s, so Q<sub>2</sub> = ${say(r.Q2)} m³/s.`,
    `t = ${1000 * v.L}/${g(r.Vw)} = ${g(60 * r.t)} s = ${say(r.t)} min. The banks along the canal must be high enough for the wave, so gates are closed slowly.`,
  ],

  refs: ['Open channel flow: moving surge'],

  // Hand-solved: 1.6 m, 1.4 m/s to 2 m: 9.81(2)(3.6)/3.2 = 22.0725; 4.698138; 3.298138; 8.96 - 4(3.298138)(0.4) = 3.68298; 1500 m.
  reference_instance: { vars: { y1: 1.6, V1: 1.4, y2: 2, b: 4, L: 1.5 }, answers: ['3.30', '3.68', '7.58'] },

  status: 'verified',
  bank_version: null,
};
