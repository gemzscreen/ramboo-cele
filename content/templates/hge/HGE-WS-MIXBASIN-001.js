// HGE-WS-MIXBASIN-001 — slow mixing basin of a water plant: volume, power for the wanted mixing, area of the paddles.
// Situation. Original scenario and wording (ROADMAP §3).
import { mixBasin } from '../../../js/models/mixBasin.js';
import { figMixBasin } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-MIXBASIN-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.demand-forecast',
  archetype: 'Slow mixing basin of a water plant: volume, power for the wanted mixing, area of the paddles',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 4000, max: 24000, step: 500, unit: 'm³/day' },
    t: { min: 18, max: 40, step: 1, unit: 'min' },
    G: { min: 25, max: 65, step: 5, unit: 's⁻¹' },
    u: { min: 0.3, max: 0.6, step: 0.05, unit: 'm/s' },
  },
  constraints: [
    { rule: 'a power of 60 to 900 W', test: (v) => { let r; try { r = mixBasin(v); } catch { return false; } return r.N >= 60 && r.N <= 900 && r.A >= 1 && r.A <= 20; } },
  ],

  stem: 'After alum has been added, the water of a treatment plant is stirred slowly in a basin so that fine dirt gathers into flakes. The plant treats {Q} m³ in a day of 24 hours, and the water stays {t} minutes in the basin. The mixing should have a velocity gradient G = {G} s⁻¹, where the power put into the water is G²μV with μ = 0.001 Pa·s. The paddles move at {u} m/s relative to the water, and their drag force is ½C<sub>D</sub>ρAu² with C<sub>D</sub> = 1.8 and ρ = 1000 kg/m³.',

  figure: figMixBasin,
  model: mixBasin,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the basin.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'hours', value: (v, r) => (v.Q * v.t) / 24 },
        { name: 'divided', value: (v, r) => v.Q / v.t },
        { name: 'oneHour', value: (v, r) => v.Q / 24 },
        { name: 'leftOutSixty', value: (v, r) => (v.Q * v.t) / 86400 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'What power must the paddles put into the water?',
      pick: 'N', unit: 'W', sig: 3,
      distractors: [
        { name: 'notSquared', value: (v, r) => v.G * 0.001 * r.V },
        { name: 'divided', value: (v, r) => (v.G * v.G * 0.001 * v.Q) / v.t },
        { name: 'withTime', value: (v, r) => v.G * v.t * 60 * 0.001 * r.V },
        { name: 'hourFlow', value: (v, r) => (v.G * v.G * 0.001 * v.Q) / 24 },
        { name: 'leftOutVolume', value: (v, r) => v.G * v.G * 0.001 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'What area of paddles is needed?',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'squaredOnly', value: (v, r) => r.N / (900 * v.u ** 2) },
        { name: 'leftOutHalf', value: (v, r) => r.N / (1800 * v.u ** 3) },
        { name: 'leftOutDrag', value: (v, r) => r.N / (500 * v.u ** 3) },
        { name: 'speedOnly', value: (v, r) => r.N / (900 * v.u) },
        { name: 'noDragNoHalf', value: (v, r) => r.N / (1000 * v.u ** 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
  ],

  solution: (v, r) => [
    `V = Qt = ${v.Q}(${v.t})/1440 = ${say(r.V)} m³.`,
    `P = G²μV = ${v.G}²(0.001)(${g(r.V)}) = ${say(r.N)} W. The motor needs more because of the friction in its gear. Much stronger mixing would tear the flakes apart again.`,
    `The power is the drag force times the speed: P = ½C<sub>D</sub>ρAu³. A = ${g(r.N)}/[0.5(1.8)(1000)(${v.u})³] = ${say(r.A)} m².`,
  ],

  refs: ['Water supply: flocculation, velocity gradient'],

  // Hand-solved: 7200(30)/1440 = 150; 1600(0.001)(150) = 240; 240/(900 x 0.064) = 4.16667.
  reference_instance: { vars: { Q: 7200, t: 30, G: 40, u: 0.4 }, answers: ['150', '240', '4.17'] },

  status: 'verified',
  bank_version: null,
};
