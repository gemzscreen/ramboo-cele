// MSTE-SAFE-DIG-001 — excavation and demolition safety: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-SAFE-DIG-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Excavation and demolition safety',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['The sides of an excavation are cut back to an angle at which the soil stands without support. What is this protection called?',
      'Sloping', ['Shoring', 'Shielding', 'Underpinning'],
      'Sloping removes the soil that could fall. Shoring holds the sides up, and a shield protects only the people inside it.'],
    ['A steel trench box is placed around pipe layers in a deep trench. What does it do?',
      'It protects the workers if the sides cave in', ['It holds the soil so that a cave-in cannot start', 'It lowers the groundwater below the trench', 'It carries the weight of the excavated soil'],
      'A trench box, or shield, is built to withstand a cave-in, not to prevent one. Shoring is what holds the soil in place.'],
    ['Why is excavated soil kept back from the edge of a trench?',
      'Its weight could cause a cave-in, and loose lumps could fall in', ['Its lumps would dry and be hard to compact during backfilling', 'Its moisture would drain into the trench and raise the water table', 'Its colour would hide the grade stakes from the operator'],
      'The spoil is an added load on the bank, so it is kept back from the edge. Lumps that roll in can also hit the workers.'],
    ['Under OSHS Rule 1413, an excavation is 3 m deep. What is the least width of the clear berm between its edge and the excavated material?',
      '1.0 m', ['0.3 m', '2.0 m', '3.0 m'],
      'The clear berm is at least one-third of the depth: 3/3 = 1.0 m.'],
    ['It rained heavily last night on an open trench. What must be done before the crew goes back in?',
      'A competent person inspects the banks and supports', ['The shoring is taken out so that the banks can dry', 'The water is pumped out while the crew works below', 'The spoil is pushed closer to block the runoff'],
      'Water adds weight and weakens the soil. OSHS Rule 1413 asks for daily inspection of excavations over 2 m deep, and good practice adds another check after heavy rain.'],
    ['Which sign warns that the side of an excavation may soon fail?',
      'Cracks in the ground parallel to the edge', ['A uniform dry colour on the whole face of the soil', 'Parallel tooth marks left by the bucket', 'Roots and grass showing in the topsoil'],
      'Cracks behind the edge show that a wedge of soil has begun to move. Everyone must leave the trench.'],
    ['What must be done about gas, water and electric lines before digging starts?',
      'Locate and mark them, then protect or disconnect them', ['Dig carefully with the machine until each line is found', 'Mark them on the as-built plans once the work is over', 'Ask the utility company to repair any that are struck'],
      'A struck gas or power line can kill. Lines are located first and exposed by hand digging where the machine comes near.'],
    ['In what general order is a multi-storey building normally demolished by hand?',
      'From the top storey down', ['From the ground floor up', 'From the middle storey outward', 'From the outer walls inward at all storeys'],
      'Each storey is removed while the ones below still carry it. Taking out lower walls first can bring the whole building down.'],
    ['What must be done with the electric, gas and water services of a building before its demolition?',
      'Shut off and disconnect them', ['Lower their pressure and voltage only', 'Mark them with warning tape and leave them live', 'Shut off the gas only'],
      'Live services can cause electrocution, explosion and flooding. If power or water is needed for the work, a separate temporary line is used.'],
    ['Why is an engineering survey made before a structure is demolished?',
      'To find weak parts and the risk of an unplanned collapse', ['To compute the value of the steel and lumber to be sold', 'To set the elevation of the floor of the new building', 'To record the original cost of the structure for taxes'],
      'The survey checks the framing, floors and walls, and the effect on adjoining structures, so the sequence and the bracing can be planned.'],
    ['An excavation will go deeper than the footings of the house next door. Which work protects the house?',
      'Underpinning', ['Benching', 'Dewatering only', 'Compaction'],
      'Underpinning carries the neighbour’s foundation down to firm soil below the new excavation. Dewatering alone can even make the house settle.'],
  ],

  refs: ['OSHS Rule 1413, excavation', 'OSHS Rule 1417, demolition'],
  status: 'verified',
});
