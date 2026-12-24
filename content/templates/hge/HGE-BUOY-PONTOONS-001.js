// HGE-BUOY-PONTOONS-001 — bridge on pontoons: draft of a pontoon, sinking under a truck, heaviest truck.
// Situation. Original scenario and wording (ROADMAP §3).
import { pontoonBridge } from '../../../js/models/pontoonBridge.js';
import { figPontoons } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-PONTOONS-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Bridge on pontoons: draft of a pontoon, sinking under a truck, heaviest truck',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 6, max: 10, step: 0.5, unit: 'm' },
    b: { min: 1.8, max: 3, step: 0.2, unit: 'm' },
    H: { min: 0.9, max: 1.5, step: 0.1, unit: 'm' },
    G: { min: 40, max: 110, step: 5, unit: 'kN' },
    P: { min: 80, max: 200, step: 10, unit: 'kN' },
    f: { min: 45, max: 60, step: 5, unit: '%' },
    e: { min: 0.2, max: 0.3, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the pontoon floats well and the truck may pass or not', test: (v) => { let r; try { r = pontoonBridge(v); } catch { return false; } return r.d >= 0.2 && r.d + r.y <= v.H - 0.05 && r.Pm >= 60 && Math.abs(r.Pm - v.P) >= 0.08 * v.P; } },
  ],

  stem: 'A temporary bridge over a river rests on closed box pontoons. Each is {L} m long, {b} m wide and {H} m high. The weight of a pontoon and of its part of the deck is {G} kN in all. When a truck stands straight above a pontoon, that pontoon takes {f}% of the truck and its neighbors take the rest. The pontoons stay level. Fresh water weighs 9.81 kN/m³.',

  figure: figPontoons,
  model: pontoonBridge,
  live: null,

  items: [
    {
      ask: 'How deep does a pontoon lie in the water without a truck?',
      pick: 'd', unit: 'm', sig: 3,
      distractors: [
        { name: 'doubledLoad', value: (v, r) => 2 * r.d },
        { name: 'usedHeight', value: (v, r) => v.G / (9.81 * v.L * v.H) },
        { name: 'gaveFreeboard', value: (v, r) => v.H - r.d },
        { name: 'halfLoad', value: (v, r) => r.d / 2 },
        { name: 'usedWidthTwice', value: (v, r) => v.G / (9.81 * v.b * v.b) },
        { name: 'withTruck', value: (v, r) => r.d + r.y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'A truck of {P} kN stops above a pontoon. How much deeper does this pontoon sink?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'wholeTruck', value: (v, r) => (100 * r.y) / v.f },
        { name: 'wholeDepth', value: (v, r) => r.d + r.y },
        { name: 'otherPart', value: (v, r) => ((100 - v.f) * r.y) / v.f },
        { name: 'usedHeight', value: (v, r) => (v.f * v.P) / (981 * v.L * v.H) },
        { name: 'gaveFreeboard', value: (v, r) => v.H - r.d - r.y },
        { name: 'threePontoons', value: (v, r) => v.P / (3 * r.k) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'At least {e} m of the pontoon must stay above the water. What is the heaviest truck that may stop above a pontoon?',
      pick: 'Pm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutShare', value: (v, r) => r.k * (v.H - v.e) - v.G },
        { name: 'leftOutFreeboard', value: (v, r) => (100 * (r.k * v.H - v.G)) / v.f },
        { name: 'leftOutDeadLoad', value: (v, r) => (100 * r.k * (v.H - v.e)) / v.f },
        { name: 'usedOtherShare', value: (v, r) => (100 * (r.k * (v.H - v.e) - v.G)) / (100 - v.f) },
        { name: 'multipliedByShare', value: (v, r) => ((r.k * (v.H - v.e) - v.G) * v.f) / 100 },
        { name: 'usedFreeboardOnly', value: (v, r) => (100 * r.k * v.e) / v.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pm) >= 0.03 * r.Pm,
    },
  ],

  solution: (v, r) => [
    `One meter of depth pushes aside ${v.L}(${v.b}) = ${g(v.L * v.b)} m³ of water, which weighs ${g(r.k)} kN. Draft: ${v.G}/${g(r.k)} = ${say(r.d)} m.`,
    `The pontoon takes ${v.f / 100}(${v.P}) = ${g((v.f * v.P) / 100)} kN of the truck: ${g((v.f * v.P) / 100)}/${g(r.k)} = ${say(r.y)} m deeper.`,
    `The draft may be ${v.H} − ${v.e} = ${g(v.H - v.e)} m, a buoyant force of ${g(r.k * (v.H - v.e))} kN. ${v.G} kN of it are used, so P = ${g(r.k * (v.H - v.e) - v.G)}/${v.f / 100} = ${say(r.Pm)} kN. The truck of ${v.P} kN ${v.P <= r.Pm ? 'may stop there' : 'is too heavy'}.`,
  ],

  refs: ['Buoyancy: floating bodies'],

  // Hand-solved: 60/156.96; 50/156.96; 65.568/0.5.
  reference_instance: { vars: { L: 8, b: 2, H: 1, G: 60, P: 100, f: 50, e: 0.2 }, answers: ['0.382', '0.319', '131'] },

  status: 'verified',
  bank_version: null,
};
