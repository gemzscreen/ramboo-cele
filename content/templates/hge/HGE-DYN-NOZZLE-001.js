// HGE-DYN-NOZZLE-001 — fire hose nozzle: pressure at its base, pull on the coupling, height of the jet.
// Situation. Original scenario and wording (ROADMAP §3).
import { hoseNozzle } from '../../../js/models/hoseNozzle.js';
import { figHoseNozzle } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-NOZZLE-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Fire hose nozzle: pressure at its base, pull on the coupling, height of the jet',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 50, max: 75, step: 5, unit: 'mm' },
    d: { min: 16, max: 30, step: 1, unit: 'mm' },
    Q: { min: 4, max: 16, step: 1, unit: 'L/s' },
  },
  constraints: [
    { rule: 'the pressure is 150 to 700 kPa', test: (v) => { let r; try { r = hoseNozzle(v); } catch { return false; } return r.p >= 150 && r.p <= 700; } },
    { rule: 'the tip is at most half of the hose', test: (v) => v.d <= 0.5 * v.D },
  ],

  stem: 'A fire hose {D} mm in inside diameter ends in a smooth nozzle with a tip {d} mm in diameter. The nozzle is bolted to the end of the hose by a coupling and throws {Q} L/s into the open air. Neglect all losses, the height of the nozzle and the resistance of the air. Take the density of water as 1000 kg/m³ and g = 9.81 m/s².',

  figure: figHoseNozzle,
  model: hoseNozzle,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure in the hose just before the nozzle.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutHoseVelocity', value: (v, r) => (r.Vj * r.Vj) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.p },
        { name: 'addedVelocityHeads', value: (v, r) => (r.Vj ** 2 + r.V ** 2) / 2 },
        { name: 'squaredTheDifference', value: (v, r) => (r.Vj - r.V) ** 2 / 2 },
        { name: 'gavePressureHead', value: (v, r) => r.p / 9.81 },
      ],
    },
    {
      ask: 'Determine the pull on the coupling between the hose and the nozzle.',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'gavePressureForce', value: (v, r) => (Math.PI * v.D ** 2 * r.p) / 4000 },
        { name: 'gaveChangeOfMomentum', value: (v, r) => v.Q * (r.Vj - r.V) },
        { name: 'addedMomentum', value: (v, r) => (Math.PI * v.D ** 2 * r.p) / 4000 + v.Q * (r.Vj - r.V) },
        { name: 'gaveJetReaction', value: (v, r) => v.Q * r.Vj },
        { name: 'usedTipArea', value: (v, r) => (Math.PI * v.d ** 2 * r.p) / 4000 },
      ],
    },
    {
      ask: 'How high above the tip would the jet rise if the nozzle pointed straight up?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.h },
        { name: 'usedPressureHead', value: (v, r) => r.p / 9.81 },
        { name: 'usedMeanVelocity', value: (v, r) => ((r.Vj + r.V) / 2) ** 2 / 19.62 },
        { name: 'usedVelocityChange', value: (v, r) => (r.Vj - r.V) ** 2 / 19.62 },
        { name: 'halvedRise', value: (v, r) => r.h / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Velocities: ${g(r.V)} m/s in the hose and ${g(r.Vj)} m/s at the tip.`,
    `Energy, with the jet at the pressure of the air: p = 1000(${g(r.Vj)}² − ${g(r.V)}²)/2 = ${say(r.p)} kPa.`,
    `Pressure on the full section of the hose: ${g(r.p)}(π/4)(${v.D})²/1000 = ${g((Math.PI * v.D ** 2 * r.p) / 4000)} N, along the flow.`,
    `Speeding up the water takes ${v.Q}(${g(r.Vj)} − ${g(r.V)}) = ${g(v.Q * (r.Vj - r.V))} N of it. The nozzle holds back the rest, so the coupling is pulled by ${say(r.F)} N.`,
    `Height of a jet straight up: ${g(r.Vj)}²/19.62 = ${say(r.h)} m.`,
  ],

  refs: ['Fluid mechanics: energy and momentum of flow through a nozzle'],

  // Hand-solved: (23.676² − 2.712²)/2 = 277 kPa; 917.8 − 188.7 = 729; 560.6/19.62 = 28.6.
  reference_instance: { vars: { D: 65, d: 22, Q: 9 }, answers: ['277', '729', '28.6'] },

  status: 'verified',
  bank_version: null,
};
