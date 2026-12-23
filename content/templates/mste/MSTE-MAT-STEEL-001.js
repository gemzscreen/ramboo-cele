// MSTE-MAT-STEEL-001 — steel, metals and corrosion: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-MAT-STEEL-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.steel-metals',
  archetype: 'Steel, metals and corrosion',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which property lets a steel member stretch a lot before it breaks, so that it gives warning?',
      'Ductility', ['Brittleness', 'Hardness', 'Stiffness'],
      'Ductility is measured by elongation or reduction of area in a tension test. Seismic design depends on it.'],
    ['Which property measures the resistance of a metal to scratching or denting?',
      'Hardness', ['Ductility', 'Resilience', 'Toughness'],
      'The Brinell and Rockwell tests press a ball or cone into the surface to measure it.'],
    ['What happens to structural steel as its carbon content goes up?',
      'It gets stronger but less ductile and harder to weld', ['It gets more ductile but loses its yield strength', 'It resists rust better but becomes easier to bend', 'It keeps its strength but its elastic modulus doubles'],
      'Carbon adds strength at the price of ductility and weldability. The modulus stays near 200 GPa for all steels.'],
    ['Which alloying element gives stainless steel its resistance to corrosion?',
      'Chromium', ['Carbon', 'Manganese', 'Phosphorus'],
      'At about 10.5% or more, chromium forms a thin oxide film that protects and repairs itself.'],
    ['How does galvanizing protect steel?',
      'A zinc coating shields the steel and corrodes in its place', ['A copper coating hardens the surface against scratches', 'A chromium oxide film forms all through the steel', 'An oil film keeps water away until it is washed off'],
      'Zinc is more active than iron, so it is used up first, even where the coating is scratched.'],
    ['Which measure protects a buried steel pipeline by connecting it to blocks of zinc or magnesium?',
      'Cathodic protection', ['Hot-dip galvanizing', 'Stress-relief annealing', 'Fusion-bonded coating'],
      'The blocks are sacrificial anodes. They corrode so that the pipe, as the cathode, does not.'],
    ['Which finish for aluminum window frames is sprayed on as dry, electrically charged particles and then baked into a hard film?',
      'Electrostatic powder coating', ['Anodizing', 'Hot-dip galvanizing', 'Bituminous painting'],
      'The heat melts the powder and makes it flow into an even film with no solvent. Anodizing thickens the metal’s own oxide in an acid bath.'],
    ['Reinforcing bars are bent and stretched at room temperature. What is the effect on the steel?',
      'Its yield strength rises and its ductility drops', ['Its yield strength drops and its ductility rises', 'Both rise', 'Both drop'],
      'This is strain hardening, or cold working. It is one reason for the minimum bend diameters in the code.'],
    ['Steel is heated and then cooled slowly to soften it and relieve its stresses. What is this treatment called?',
      'Annealing', ['Quenching', 'Case hardening', 'Galvanizing'],
      'Slow cooling gives a soft, ductile structure. Quenching cools quickly and makes the steel hard.'],
    ['A steel part breaks after millions of load cycles, at a stress below its yield strength. What is this failure called?',
      'Fatigue', ['Creep', 'Buckling', 'Yielding'],
      'A small crack grows with each cycle until the part snaps. Crane girders and bridge details are checked for it.'],
    ['What keeps reinforcing steel from rusting inside sound concrete?',
      'The high alkalinity of the concrete', ['The low temperature of the concrete', 'The complete absence of moisture', 'The pressure of the concrete cover'],
      'The alkaline paste keeps a protective film on the bars. Carbonation and chlorides destroy it, which is why the cover must be thick and dense.'],
  ],

  refs: ['ASTM A370, mechanical testing of steel', 'ASTM A615, deformed bars'],
  status: 'verified',
});
