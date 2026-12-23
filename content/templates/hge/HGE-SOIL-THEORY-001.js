// HGE-SOIL-THEORY-001 — Soil properties: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'HGE-SOIL-THEORY-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.index-properties',
  archetype: 'Soil properties: theory',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['A laboratory finds the consistency limits of a clay sample from a road project.', [
      ['At which limit does the clay pass from the plastic to the liquid state?',
        'Liquid limit', ['Plastic limit', 'Shrinkage limit', 'Sticky limit'],
        'In the Casagrande cup, it is the water content at which the groove closes over 13 mm at 25 blows.'],
      ['What is the difference between the liquid limit and the plastic limit called?',
        'Plasticity index', ['Liquidity index', 'Consistency index', 'Activity'],
        'It is the range of water content in which the soil is plastic. A high value points to a highly plastic, often compressible clay. Activity is this index divided by the percent of clay-size grains.'],
      ['The natural water content is above the liquid limit. What can be said of the clay in place?',
        'It is likely very soft and may flow if disturbed', ['It is stiff and close to its shrinkage limit', 'It is dry and will not shrink any more', 'It is dense and has a high friction angle'],
        'Its liquidity index is above 1. If the structure of the clay is broken, it can behave like a thick liquid.'],
    ]],
    ['An engineer compares the phase relations of several soil samples.', [
      ['Which ratio can be greater than 1.0 in a very loose or soft soil?',
        'Void ratio', ['Porosity', 'Degree of saturation', 'Relative density'],
        'The void ratio compares voids with solids, so it has no upper limit of 1. Porosity compares voids with the total volume.'],
      ['Water is added to a partly saturated soil at constant volume. Which quantity stays the same?',
        'Dry unit weight', ['Moist unit weight', 'Water content', 'Degree of saturation'],
        'The dry unit weight counts only the solids in the total volume, and neither one changed.'],
      ['All the voids of a soil are filled with water. What is its degree of saturation?',
        '100%', ['0%', '50%', 'It depends on the specific gravity'],
        'The degree of saturation is the volume of water over the volume of voids. The specific gravity affects the weight, not this ratio.'],
    ]],
    ['A sieve test and a hydrometer test are run on soil from a borrow pit.', [
      ['Which particles are measured by the hydrometer test and not by sieves?',
        'Silt and clay', ['Fine and medium sand', 'Coarse sand and gravel', 'Cobbles and boulders'],
        'Grains finer than the 0.075 mm sieve are sized by how fast they settle in water.'],
      ['Which law relates the size of a small grain to its settling speed in water?',
        'Stokes’ law', ['Darcy’s law', 'Hooke’s law', 'Pascal’s law'],
        'The speed grows with the square of the diameter, so large grains settle first.'],
      ['What is the effective size D₁₀ of a soil?',
        'The size for which 10% of the soil by weight is finer', ['The size for which 10% of the soil by weight is coarser', 'The mean size of the ten largest grains', 'One-tenth of the size of the largest grain'],
        'It is read from the grain-size curve. The flow of water through sand is closely tied to this size.'],
    ]],
    ['A clean sand is tested for use as fill under a tank.', [
      ['Which quantity tells how close the sand is to its densest state?',
        'Relative density', ['Plasticity index', 'Specific gravity', 'Coefficient of curvature'],
        'It compares the void ratio in place with the loosest and densest void ratios of the same sand.'],
      ['The void ratio in place equals the largest void ratio found in the laboratory. What is the relative density?',
        '0%', ['50%', '100%', 'It cannot be found without the water content'],
        'At the largest void ratio, the sand is in its loosest state.'],
      ['What is the main danger of loose, saturated sand during a strong earthquake?',
        'Liquefaction', ['Swelling', 'Secondary compression', 'Shrinkage cracking'],
        'Shaking makes the grains try to pack closer, the water pressure rises, and the sand loses its strength.'],
    ]],
    ['Two clays are compared for a housing site. Clay A has a natural strength of 80 kPa that drops to 10 kPa when it is remolded at the same water content. Clay B shows almost no drop.', [
      ['Which property is the ratio of the undisturbed to the remolded strength?',
        'Sensitivity', ['Activity', 'Thixotropy', 'Plasticity'],
        'For Clay A it is 80/10 = 8, which is a sensitive clay.'],
      ['Clay A slowly regains part of its strength while it rests at constant water content. What is this called?',
        'Thixotropy', ['Consolidation', 'Capillarity', 'Dilatancy'],
        'The particles slowly arrange themselves again. No water leaves the soil, so it is not consolidation.'],
      ['Which should be avoided when driving piles or digging in Clay A?',
        'Remolding the clay around the work', ['Using piles that displace little soil', 'Digging in small, shallow stages', 'Letting the clay rest before loading the piles'],
        'A sensitive clay loses most of its strength once it is remolded.'],
    ]],
  ],

  refs: ['Soil mechanics: phase relations, consistency limits and grain size', 'ASTM D4318, liquid and plastic limits; ASTM D6913 and D7928, grain size; ASTM D4253 and D4254, densest and loosest states'],
  status: 'verified',
});
