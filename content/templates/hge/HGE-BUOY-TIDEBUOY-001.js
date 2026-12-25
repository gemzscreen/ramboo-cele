// HGE-BUOY-TIDEBUOY-001 — buoy on a chain when the tide rises: draft, pull in the chain, highest rise.
// Situation. Original scenario and wording (ROADMAP §3).
import { tideBuoy } from '../../../js/models/tideBuoy.js';
import { figTideBuoy } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-TIDEBUOY-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Buoy on a chain when the tide rises: draft, pull in the chain, highest rise',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 1.2, max: 2.6, step: 0.1, unit: 'm' },
    H: { min: 1.4, max: 3, step: 0.1, unit: 'm' },
    m: { min: 800, max: 6000, step: 100, unit: 'kg' },
    t: { min: 0.2, max: 1.2, step: 0.05, unit: 'm' },
    T: { min: 10, max: 60, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the buoy floats well', test: (v) => { let r; try { r = tideBuoy(v); } catch { return false; } return r.d >= 0.22 * v.H && r.d <= 0.6 * v.H; } },
    { rule: 'the top stays dry', test: (v) => { let r; try { r = tideBuoy(v); } catch { return false; } return r.x <= 0.92 * (v.H - r.d); } },
    { rule: 'the chain holds more than the first rise', test: (v) => { let r; try { r = tideBuoy(v); } catch { return false; } return r.x >= 1.15 * v.t; } },
  ],

  stem: 'A steel buoy in the sea has the shape of an upright cylinder, {D} m in diameter and {H} m high. Its mass is {m} kg. A chain ties it to a block on the bed. At low tide the chain hangs loose. The density of sea water is 1,025 kg/m³. Ballast in the bottom keeps it upright, and there is no current. Neglect the weight of the chain.',

  figure: figTideBuoy,
  model: tideBuoy,
  live: null,

  items: [
    {
      ask: 'How deep is the bottom of the buoy below the surface when the chain is loose?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'radiusAsDiameter', value: (v, r) => r.d / 4 },
        { name: 'dryPart', value: (v, r) => v.H - r.d },
        { name: 'noQuarterPi', value: (v, r) => (r.d * Math.PI) / 4 },
        { name: 'halfRadius', value: (v, r) => 2 * r.d },
        { name: 'shareOfHeight', value: (v, r) => v.H * Math.sqrt(r.d / v.H) },
        { name: 'weightAsMass', value: (v, r) => r.d / 1.5 },
        { name: 'squareSection', value: (v, r) => (1.5 * r.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'The tide rises. From the moment when the chain becomes tight, the water rises {t} m more. What is then the pull in the chain?',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholeDraft', value: (v, r) => r.k * (v.t + r.d) },
        { name: 'weight', value: (v, r) => (v.m * 9.81) / 1000 },
        { name: 'minusWeight', value: (v, r) => Math.abs(r.k * v.t - (v.m * 9.81) / 1000) },
        { name: 'halfRise', value: (v, r) => (r.k * v.t) / 2 },
        { name: 'dryPart', value: (v, r) => r.k * (v.H - r.d - v.t) },
        { name: 'squareSection', value: (v, r) => (4 * r.P) / Math.PI },
        { name: 'circumference', value: (v, r) => (r.P * 4) / v.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'The chain can safely take {T} kN. How far may the water rise after the chain becomes tight?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'untilUnder', value: (v, r) => v.H - r.d },
        { name: 'withWeight', value: (v, r) => (v.T + (v.m * 9.81) / 1000) / r.k },
        { name: 'lessWeight', value: (v, r) => Math.abs(v.T - (v.m * 9.81) / 1000) / r.k },
        { name: 'lessFirstRise', value: (v, r) => r.x - v.t },
        { name: 'plusFirstRise', value: (v, r) => r.x + v.t },
        { name: 'half', value: (v, r) => r.x / 2 },
        { name: 'squareSection', value: (v, r) => (r.x * Math.PI) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The buoy pushes away its own mass of water: 1025(π(${v.D})²/4)d = ${v.m}. The section is ${g(r.a)} m², so d = ${v.m}/[1025(${g(r.a)})] = ${say(r.d)} m.`,
    `The tight chain keeps the buoy where it is, so ${v.t} m more of it goes under water. The weight was already carried, so only the added buoyancy pulls on the chain: P = 1.025(9.81)(${g(r.a)})(${v.t}) = ${say(r.P)} kN.`,
    `Each metre of rise adds ${g(r.k)} kN, so the rise may be ${v.T}/${g(r.k)} = ${say(r.x)} m. The buoy is ${g(v.H - r.d)} m above the water when it floats free, so its top is still dry. A chain a little longer than the depth at high tide would never become tight.`,
  ],

  refs: ['Hydrostatics: buoyancy'],

  // Hand-solved: pi = 3.141593 m2; 3000/3220.132 = 0.9316386; 10.05525(3.141593) = 31.58950 kN/m; half of it; 30/31.58950 = 0.949683.
  reference_instance: { vars: { D: 2, H: 2.4, m: 3000, t: 0.5, T: 30 }, answers: ['0.932', '15.8', '0.950'] },

  status: 'verified',
  bank_version: null,
};
