// HGE-BUOY-FLOATDOCK-001 — floating dock with a ship: mass carried, water left in the tanks, metacentric height.
// Situation. Original scenario and wording (ROADMAP §3).
import { floatingDock } from '../../../js/models/floatingDock.js';
import { figFloatingDock } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-FLOATDOCK-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.stability-floating',
  archetype: 'Floating dock with a ship: mass carried, water left in the tanks, metacentric height',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 70, max: 130, step: 5, unit: 'm' },
    B: { min: 24, max: 36, step: 1, unit: 'm' },
    H: { min: 4, max: 7, step: 0.25, unit: 'm' },
    f: { min: 0.5, max: 1, step: 0.1, unit: 'm' },
    Md: { min: 2500, max: 8000, step: 100, unit: 't' },
    Ms: { min: 2000, max: 9000, step: 100, unit: 't' },
    KG: { min: 5, max: 9, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'some water stays in the tanks', test: (v) => { let r; try { r = floatingDock(v); } catch { return false; } return r.w >= 0.08 * r.W && r.w <= 0.3 * r.W; } },
    { rule: 'a dock of common weight', test: (v) => v.Md >= 0.3 * v.L * v.B * v.H && v.Md <= 0.5 * v.L * v.B * v.H },
    { rule: 'it stands well', test: (v) => { let r; try { r = floatingDock(v); } catch { return false; } return r.GM >= 2 && r.GM <= 14; } },
    { rule: 'the ship has a common center of gravity', test: (v) => { let r; try { r = floatingDock(v); } catch { return false; } return (v.KG * r.W - 0.45 * v.Md * v.H - 0.2 * r.w * v.H) / v.Ms - v.H >= 3 && (v.KG * r.W - 0.45 * v.Md * v.H - 0.2 * r.w * v.H) / v.Ms - v.H <= 10; } },
  ],

  stem: 'A floating dock is a wide steel hull {L} m long, {B} m wide and {H} m high, with thin side walls on top. To take in a ship, its tanks are filled, so that the deck sinks below the ship. Then the tanks are pumped out until the ship stands on the deck and the deck is {f} m above the sea. The dock has a mass of {Md} t without water, and the ship has {Ms} t. Sea water has a density of 1.025 t/m³. Neglect the side walls.',

  figure: figFloatingDock,
  model: floatingDock,
  live: null,

  items: [
    {
      ask: 'What total mass (displacement) does the sea carry when the deck is {f} m above the sea?',
      pick: 'W', unit: 't', sig: 3,
      distractors: [
        { name: 'freshWater', value: (v, r) => r.W / 1.025 },
        { name: 'wholeHull', value: (v, r) => 1.025 * v.L * v.B * v.H },
        { name: 'dockAndShip', value: (v, r) => v.Md + v.Ms },
        { name: 'deckAdded', value: (v, r) => 1.025 * v.L * v.B * (v.H + v.f) },
        { name: 'divided', value: (v, r) => r.W / 1.025 ** 2 },
        { name: 'partAbove', value: (v, r) => 1.025 * v.L * v.B * v.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.02 * r.W,
    },
    {
      ask: 'How much water is still in the tanks?',
      pick: 'w', unit: 't', sig: 3,
      distractors: [
        { name: 'shipLeftOut', value: (v, r) => r.W - v.Md },
        { name: 'dockLeftOut', value: (v, r) => r.W - v.Ms },
        { name: 'fromFullHull', value: (v, r) => 1.025 * v.L * v.B * v.H - v.Md - v.Ms },
        { name: 'freshWater', value: (v, r) => r.W / 1.025 - v.Md - v.Ms },
        { name: 'noneInHull', value: (v, r) => 1.025 * v.L * v.B * v.f },
        { name: 'shipDifference', value: (v, r) => v.Ms - r.w },
        { name: 'halfTanks', value: (v, r) => r.W / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
    {
      ask: 'The center of gravity of the dock, the ship and the water together is {KG} m above the bottom of the hull. Determine the metacentric height for rolling. Take the water in the tanks as unable to move.',
      pick: 'GM', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutKB', value: (v, r) => r.BM - v.KG },
        { name: 'radiusOnly', value: (v, r) => r.BM },
        { name: 'fromBottom', value: (v, r) => r.BM + r.KB },
        { name: 'fullHeight', value: (v, r) => (v.B * v.B) / (12 * v.H) + v.H / 2 - v.KG },
        { name: 'wholeDraft', value: (v, r) => r.BM + r.T - v.KG },
        { name: 'subtractedKB', value: (v, r) => r.BM - r.KB - v.KG },
        { name: 'deckAsBase', value: (v, r) => r.BM + r.KB + v.f - v.KG },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.GM) >= 0.03 * r.GM,
    },
  ],

  solution: (v, r) => [
    `The hull is ${v.H} − ${v.f} = ${g(r.T)} m deep in the sea. It pushes away ${v.L}(${v.B})(${g(r.T)}) = ${g(v.L * v.B * r.T)} m³ of sea water, or 1.025(${g(v.L * v.B * r.T)}) = ${say(r.W)} t. The sea carries exactly this mass.`,
    `The dock and the ship together are ${v.Md} + ${v.Ms} = ${v.Md + v.Ms} t. The rest is water in the tanks: ${g(r.W)} − ${v.Md + v.Ms} = ${say(r.w)} t.`,
    `BM = I/V = B²/(12T) = ${v.B}²/[12(${g(r.T)})] = ${g(r.BM)} m. The center of buoyancy is T/2 = ${g(r.KB)} m above the bottom. GM = ${g(r.KB)} + ${g(r.BM)} − ${v.KG} = ${say(r.GM)} m, so the dock is stable. Water that can move in half-full tanks makes it less stable, so the tanks are divided by walls.`,
  ],

  refs: ['Buoyancy: floating bodies and metacentric height'],

  // Hand-solved: 100 by 30 by 6, 0.7 up: 5.3: 15 900 m3, 16 297.5 t; less 13 000 = 3297.5; 900/63.6 + 2.65 - 7 = 9.8009.
  reference_instance: { vars: { L: 100, B: 30, H: 6, f: 0.7, Md: 6500, Ms: 6500, KG: 7 }, answers: ['16300', '3300', '9.80'] },

  status: 'verified',
  bank_version: null,
};
