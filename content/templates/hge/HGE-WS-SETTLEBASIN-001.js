// HGE-WS-SETTLEBASIN-001 — settling basin of a water plant: time in the basin, surface loading, smallest grain that is surely caught.
// Situation. Original scenario and wording (ROADMAP §3).
import { settlingBasin } from '../../../js/models/settlingBasin.js';
import { figBasin } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-SETTLEBASIN-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Settling basin of a water plant: time in the basin, surface loading, smallest grain that is surely caught',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 4000, max: 16000, step: 500, unit: 'm³/day' },
    L: { min: 24, max: 45, step: 3, unit: 'm' },
    W: { min: 6, max: 12, step: 1, unit: 'm' },
    y: { min: 2.5, max: 4, step: 0.5, unit: 'm' },
    S: { min: 2.65, max: 2.65, step: 1, unit: '' },
    nu: { min: 0.8, max: 1, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the basin is long', test: (v) => v.L >= 3 * v.W && v.L <= 6 * v.W },
    { rule: 'the surface loading is 15 to 45 m a day', test: (v) => { let r; try { r = settlingBasin(v); } catch { return false; } return r.v >= 15 && r.v <= 45 && r.t >= 1.5 && r.t <= 5; } },
  ],

  stem: 'River water passes slowly through a settling basin {L} m long and {W} m wide, with water {y} m deep. The flow is {Q} m³ per day and is even over the whole cross section. The kinematic viscosity of the water is {nu} × 10⁻⁶ m²/s, and the grains have a specific gravity of {S}.',

  figure: figBasin,
  model: settlingBasin,
  live: null,

  items: [
    {
      ask: 'How long does the water stay in the basin?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'dividedByWidth', value: (v, r) => (24 * v.L * v.y) / v.Q * v.y },
        { name: 'halfOnly', value: (v, r) => r.t / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.t },
        { name: 'dayOfTwelve', value: (v, r) => r.t * 60 / 24 },
        { name: 'leftOutDepth', value: (v, r) => (24 * v.L * v.W) / v.Q },
        { name: 'oneThirdMore', value: (v, r) => (4 * r.t) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'Determine the surface loading of the basin, which is the flow divided by the area of the water surface.',
      pick: 'v', unit: 'm/day', sig: 3,
      distractors: [
        { name: 'crossSection', value: (v, r) => v.Q / (v.W * v.y) / 24 },
        { name: 'sideArea', value: (v, r) => v.Q / (v.L * v.y) },
        { name: 'byVolume', value: (v, r) => v.Q / (v.L * v.W * v.y) },
        { name: 'halfOnly', value: (v, r) => r.v / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.v },
        { name: 'timesTime', value: (v, r) => (24 * v.y) / r.t * 1.25 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
    {
      ask: 'A grain that enters at the water surface must reach the bottom before the end of the basin. By Stokes’ law, what is the smallest diameter of a round grain that surely does?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutBuoyancy', value: (v, r) => r.d * Math.sqrt((v.S - 1) / v.S) },
        { name: 'radius', value: (v, r) => r.d / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.d },
        { name: 'halfDepth', value: (v, r) => r.d / Math.SQRT2 },
        { name: 'usedNine', value: (v, r) => r.d * Math.SQRT2 },
        { name: 'thirtySix', value: (v, r) => r.d * 1.2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `The basin holds ${v.L}(${v.W})(${v.y}) = ${g(v.L * v.W * v.y)} m³. t = 24(${g(v.L * v.W * v.y)})/${v.Q} = ${say(r.t)} h.`,
    `${v.Q}/[${v.L}(${v.W})] = ${say(r.v)} m per day.`,
    `The grain has the time t to sink the depth y, and y/t is the surface loading: ${g(r.v)} m/day = ${g(r.v / 86.4)} mm/s. The depth drops out, so a deeper basin does not catch finer grains, but a larger surface does. d = √[18νv/(g(S − 1))] = √[18(${v.nu} × 10⁻⁶)(${g(r.v / 86400)})/(9.81 × ${g(v.S - 1)})] m = ${say(r.d)} mm. Finer mud needs a chemical that makes it clump.`,
  ],

  refs: ['Water supply: plain sedimentation, Stokes’ law'],

  // Hand-solved: 2.4; 30; 0.0186.
  reference_instance: { vars: { Q: 7000, L: 30, W: 8, y: 3, S: 2.65, nu: 0.9 }, answers: ['2.47', '29.2', '0.0184'] },

  status: 'verified',
  bank_version: null,
};
