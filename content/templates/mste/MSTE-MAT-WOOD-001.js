// MSTE-MAT-WOOD-001 — timber and masonry: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-MAT-WOOD-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.masonry-timber',
  archetype: 'Timber and masonry',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['At which moisture condition are the cell walls of wood full of water while the cell cavities are empty?',
      'Fiber saturation point', ['Oven-dry condition', 'Equilibrium moisture content', 'Green condition'],
      'It is near 25% to 30% moisture. Shrinkage starts only when wood dries below this point.'],
    ['In which direction does lumber shrink the most as it dries?',
      'Tangential to the growth rings', ['Along the grain', 'Radial, across the growth rings', 'Equally in all directions'],
      'Tangential shrinkage is about twice the radial. Shrinkage along the grain is very small. The difference makes boards cup and warp.'],
    ['In which direction is wood strongest?',
      'Parallel to the grain', ['Perpendicular to the grain, across the rings', 'Perpendicular to the grain, along the rings', 'At 45° to the grain'],
      'Wood fibers run along the trunk like a bundle of straws. Across the grain, they crush and split easily.'],
    ['Why is lumber seasoned before use?',
      'To lower its moisture, so that it shrinks and warps less in service', ['To raise its moisture, so that nails can be driven without splitting', 'To close its pores, so that paint and glue are not needed', 'To turn its sapwood into heartwood, so that it resists termites'],
      'Dry lumber is also stronger, lighter and less open to decay.'],
    ['What makes plywood strong and stable in both directions of the sheet?',
      'The grain of each layer runs at right angles to the next', ['The grain of all layers runs along the length of the sheet', 'The layers are stitched together with steel staples', 'The sheet is pressed from chips and sawdust with resin'],
      'Each ply restrains the shrinkage of its neighbours. Boards of sawdust or chips and resin are particle boards.'],
    ['What do a knot and its surrounding slanted grain do to a wooden beam?',
      'Reduce its strength, mostly on the tension side', ['Increase its strength, mostly on the tension side', 'Leave its strength as it is but lower its weight', 'Reduce only its stiffness along the neutral axis'],
      'The grain bends around the knot, so the tension pulls partly across the fibers. That is why stress grades limit the size and place of knots.'],
    ['White powder appears on a new brick wall after rain. What is this defect?',
      'Efflorescence', ['Carbonation', 'Spalling', 'Segregation'],
      'Water carries soluble salts to the surface and leaves them there as it dries. It spoils the look and shows that water is moving through the wall.'],
    ['What is the purpose of grout in a reinforced hollow-block wall?',
      'To fill the cells and bond the bars to the blocks', ['To level the footing before the first course', 'To seal the outer face against rain', 'To join each block to the next one'],
      'Grout is a fluid mix that flows into the cells. Mortar is stiffer and joins one block to the next.'],
    ['What mainly separates a load-bearing concrete block from a non-load-bearing one?',
      'The compressive strength required', ['The number of cells in each block', 'The colour of the cement used', 'The height of the wall being built'],
      'Load-bearing units have a higher specified strength, and usually thicker shells and webs.'],
    ['Which organism causes decay in damp timber?',
      'Fungi', ['Algae', 'Moss', 'Termites'],
      'Fungi need moisture, air, warmth and food. Keeping wood below about 20% moisture stops them. Termites also destroy timber, but by eating it and not by decay.'],
  ],

  refs: ['ASTM D2395 and D4442, wood density and moisture', 'ASTM C90 and C129, load-bearing and non-load-bearing concrete masonry units'],
  status: 'verified',
});
