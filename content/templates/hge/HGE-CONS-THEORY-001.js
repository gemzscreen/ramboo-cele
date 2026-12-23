// HGE-CONS-THEORY-001 — Consolidation and settlement: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'HGE-CONS-THEORY-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.primary-consolidation',
  archetype: 'Consolidation and settlement: theory',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['A wide fill is placed quickly on a layer of saturated clay.', [
      ['Just after the load is placed, what carries the added stress in the clay?',
        'The pore water', ['The clay grains', 'The air in the voids', 'The sand above the clay'],
        'The water has had no time to leave, so its pressure rises by the full added stress.'],
      ['As time passes, what happens to the effective stress in the clay?',
        'It rises as the excess pore pressure drops', ['It drops as the excess pore pressure rises', 'It stays at its first value', 'It rises together with the excess pore pressure'],
        'Water drains out and the load passes to the grains, so the clay becomes denser and settles.'],
      ['The clay can drain at both its top and bottom in place of the top only. How does the time for a given degree of consolidation change?',
        'It becomes one-fourth', ['It becomes one-half', 'It stays the same', 'It becomes one-eighth'],
        'The drainage path is half as long, and the time varies with its square.'],
    ]],
    ['A clay sample is loaded step by step in a consolidation test.', [
      ['What is the largest effective stress that the clay has carried in the past called?',
        'Preconsolidation pressure', ['Overburden pressure', 'Excess pore pressure', 'Swelling pressure'],
        'It is found where the curve of void ratio against the logarithm of pressure bends down.'],
      ['This past pressure is greater than the present effective overburden pressure. What is the clay called?',
        'Overconsolidated', ['Normally consolidated', 'Underconsolidated', 'Quick clay'],
        'The cause may be erosion, old glaciers, a lower water table in the past, or drying.'],
      ['Which clay settles more under the same added stress, if all else is equal?',
        'Normally consolidated clay', ['Overconsolidated clay', 'The clay with the lower compression index', 'They settle by the same amount'],
        'It follows the steep virgin line. An overconsolidated clay first follows the flat recompression line.'],
    ]],
    ['The settlement of a building on layered soil is divided into parts.', [
      ['Which part takes place almost at once as the load is applied?',
        'Immediate settlement', ['Primary consolidation', 'Secondary compression', 'Heave on unloading'],
        'It comes from a change of shape or quick closing of voids. It is the main part in sand.'],
      ['Which part continues after the excess pore pressure has nearly gone?',
        'Secondary compression', ['Primary consolidation', 'Immediate settlement', 'Elastic heave'],
        'The clay grains keep adjusting under a constant effective stress. It is important in organic soil.'],
      ['Which settlement is most likely to crack the frame of the building?',
        'One column settling much more than the next', ['Large but uniform settlement of all footings', 'Slow settlement of the whole raft by the same amount', 'Quick, uniform settlement during construction'],
        'When supports settle by different amounts, the frame bends and the walls crack.'],
    ]],
  ],

  refs: ['Soil mechanics: Terzaghi consolidation theory', 'ASTM D2435 (one-dimensional consolidation)'],
  status: 'verified',
});
