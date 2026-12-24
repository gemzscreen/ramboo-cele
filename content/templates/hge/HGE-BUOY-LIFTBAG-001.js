// HGE-BUOY-LIFTBAG-001 — block lifted from the sea bottom by an air bag: pull needed, air in the bag, air from the surface.
// Situation. Original scenario and wording (ROADMAP §3).
import { liftBag } from '../../../js/models/liftBag.js';
import { figLiftBag } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-LIFTBAG-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Block lifted from the sea bottom by an air bag: pull needed, air in the bag, air from the surface',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 800, max: 4000, step: 100, unit: 'kg' },
    r: { min: 2300, max: 2400, step: 50, unit: 'kg/m³' },
    h: { min: 6, max: 24, step: 1, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A concrete block with a mass of {M} kg lies loose on the sandy bottom of the sea. The density of the concrete is {r} kg/m³. Divers tie a bag that is open at the bottom to the block and blow air into it. The water surface inside the bag is {h} m below the surface of the sea. Sea water has a density of 1025 kg/m³ and the air pressure at the surface is 101.3 kPa. Leave out the weight of the bag and of the air.',

  figure: figLiftBag,
  model: liftBag,
  live: null,

  items: [
    {
      ask: 'What upward pull just lifts the block from the bottom?',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'inAir', value: (v, r) => (9.81 * v.M) / 1000 },
        { name: 'buoyancyOnly', value: (v, r) => (9.81 * v.M * 1.025) / v.r },
        { name: 'freshAsDensity', value: (v, r) => (9.81 * v.M * (1 - 1025 / v.r)) / 1025 },
        { name: 'added', value: (v, r) => (9.81 * v.M * (1 + 1025 / v.r)) / 1000 },
        { name: 'halfOnly', value: (v, r) => r.W / 2 },
        { name: 'asMass', value: (v, r) => r.W / 9.81 * 5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'How much air must be in the bag at that depth?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'blockVolume', value: (v, r) => v.M / v.r },
        { name: 'wholeWeight', value: (v, r) => v.M / 1025 },
        { name: 'oneThirdMore', value: (v, r) => 1.25 * r.V },
        { name: 'halfOnly', value: (v, r) => r.V / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.V },
        { name: 'byConcrete', value: (v, r) => (v.M * (1 - 1025 / v.r)) / v.r },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'What volume of air at the pressure of the surface must be pumped down for this? The temperature is the same.',
      pick: 'Vs', unit: 'm³', sig: 3,
      distractors: [
        { name: 'gaugeOnly', value: (v, r) => (r.V * (r.p - 101.3)) / 101.3 },
        { name: 'sameVolume', value: (v, r) => r.V },
        { name: 'upsideDown', value: (v, r) => (r.V * 101.3) / r.p },
        { name: 'waterHead', value: (v, r) => (r.V * v.h * 9.81 * 1.025) / 50 },
        { name: 'doubled', value: (v, r) => 2 * r.Vs },
        { name: 'halfDepth', value: (v, r) => r.V * (1 + (r.p - 101.3) / 202.6) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vs) >= 0.03 * r.Vs,
    },
  ],

  solution: (v, r) => [
    `The block has a volume of ${v.M}/${v.r} = ${g(v.M / v.r)} m³. In the water it weighs 9.81[${v.M} − 1025(${g(v.M / v.r)})]/1000 = ${say(r.W)} kN.`,
    `Each cubic meter of air pushes up with 1.025(9.81) = 10.06 kN. V = ${g(r.W)}/10.06 = ${say(r.V)} m³.`,
    `The absolute pressure in the bag is 101.3 + 10.06(${v.h}) = ${g(r.p)} kPa. pV stays the same: ${g(r.V)}(${g(r.p)})/101.3 = ${say(r.Vs)} m³. When the block rises, the pressure falls and the air swells, so it goes up faster and faster. Divers let air out on the way.`,
  ],

  refs: ['Hydraulics: buoyancy', 'Fluid properties: Boyle’s law'],

  // Hand-solved: 10.1; 1; 1.99.
  reference_instance: { vars: { M: 2000, r: 2400, h: 10 }, answers: ['11.2', '1.12', '2.23'] },

  status: 'verified',
  bank_version: null,
};
