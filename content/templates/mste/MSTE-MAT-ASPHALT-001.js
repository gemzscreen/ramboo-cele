// MSTE-MAT-ASPHALT-001 — asphalt and bituminous materials: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-MAT-ASPHALT-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.bituminous',
  archetype: 'Asphalt and bituminous materials',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which test measures the hardness of asphalt by the depth a loaded needle sinks into it at 25°C?',
      'Penetration test', ['Ductility test', 'Flash point test', 'Vicat test'],
      'The depth is in tenths of a millimeter after 5 seconds under 100 g. A lower number means a harder asphalt.'],
    ['An asphalt has a penetration grade of 60/70 and another has 85/100. Which one is harder?',
      '60/70, because the needle sinks less', ['85/100, because its number is larger', 'Both have the same hardness', 'It cannot be told from the grade'],
      'The grade is the range of the needle’s depth in tenths of a millimeter. Harder grades suit hot climates.'],
    ['Which test gives the temperature at which asphalt vapors catch fire briefly when a flame is passed over them?',
      'Flash point test', ['Softening point test', 'Penetration test', 'Ductility test'],
      'It shows the temperature at which the vapors become a fire hazard. Asphalt must be heated to well below its flash point.'],
    ['In which test is a steel ball placed on a ring of asphalt that is slowly heated?',
      'Softening point test', ['Flash and fire point test', 'Ductility test', 'Penetration test'],
      'The temperature when the asphalt sags with the ball by 25 mm is its softening point.'],
    ['What is a cutback asphalt?',
      'Asphalt thinned with a petroleum solvent', ['Asphalt mixed with fine mineral dust', 'Asphalt hardened by blowing air through it', 'Asphalt reclaimed from an old pavement'],
      'The solvent evaporates and leaves the asphalt. Naphtha gives rapid curing, kerosene gives medium curing.'],
    ['What is an asphalt emulsion?',
      'Fine drops of asphalt suspended in water', ['Asphalt thinned with kerosene or naphtha', 'Asphalt mixed with portland cement powder', 'Asphalt recovered by milling an old road'],
      'The emulsion breaks when the water leaves and the drops join. It can be applied without strong heating or solvents.'],
    ['Asphalt is sprayed on a finished granular base before the first asphalt layer is laid. What is this application called?',
      'Prime coat', ['Tack coat', 'Seal coat', 'Slurry seal'],
      'The prime soaks into the granular base, binds it and helps the next layer to stick. A tack coat goes between two asphalt or concrete surfaces.'],
    ['What is the thin asphalt film sprayed on an old pavement just before an overlay called?',
      'Tack coat', ['Prime coat', 'Slurry seal', 'Base course'],
      'It glues the overlay to the old surface. Without it, the new layer can slide and crack.'],
    ['In the grade PG 64-22, what does the number 64 stand for?',
      'The highest pavement temperature, in °C, that it is graded for', ['The average depth of penetration, in tenths of a millimeter', 'The percentage of aggregate that passes the design sieve', 'The mixing temperature at the plant, in °F'],
      'It is the highest average 7-day pavement temperature for that grade. The second number, −22, is the lowest pavement temperature in °C. The pair shows the climate that suits the binder.'],
    ['Long grooves form in the wheel paths of an asphalt road under heavy trucks in hot weather. What is this distress called?',
      'Rutting', ['Raveling', 'Alligator cracking', 'Bleeding'],
      'The mix or the layers below deform for good. Too much binder and a soft grade make it worse.'],
    ['What does a mineral filler, passing the 0.075 mm sieve, do in an asphalt mix?',
      'Fills the small voids and stiffens the binder', ['Speeds up the evaporation of the light oils in the binder', 'Serves as the main stone that carries the wheel loads', 'Raises the voids so that water can drain through'],
      'Stone dust, lime or cement is used. Too much of it makes the mix dry and brittle.'],
  ],

  refs: ['ASTM D5, penetration', 'ASTM D36, softening point', 'ASTM D92, flash point', 'ASTM D113, ductility', 'AASHTO M 320, performance grading'],
  status: 'verified',
});
