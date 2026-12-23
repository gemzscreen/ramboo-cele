// Concept types: definition and judgement questions, whose choices are words and
// not numbers. A concept type is an ordinary template with one value, k, the
// number of the problem in its list, so sets, saving, mistakes and the
// avoid-repeat rule treat it like any other type. MSTE has single questions; PSAD
// and HGE have situations of three questions, as on the board.
//   questions   [question, right answer, [three or more wrong answers], why]
//   situations  [stem, [three of the above]]
export const WRONG_CONCEPT = 'otherConcept';
export const SITUATION_ITEMS = 3;

export const isConcept = (template) => template.kind === 'concept';

export function conceptType({ questions, situations = null, ...meta }) {
  const problems = situations || questions;
  return {
    ...meta, kind: 'concept', format: situations ? 'situation' : 'single', difficulty: 1,
    situations, questions: situations ? situations.flatMap(([, three]) => three) : questions,
    vars: { k: { min: 0, max: problems.length - 1, step: 1, unit: '' } },
    constraints: [], figure: null, live: null, items: [], bank_version: null,
    model: ({ k }) => ({ k }),
  };
}

// How many problems the list holds, and how many questions each problem asks.
export const conceptCount = (template) => (template.situations || template.questions).length;
const perProblem = (template) => (template.situations ? SITUATION_ITEMS : 1);

// A missed question is stored by its place in `questions`; this is the problem it is in.
export const problemOfQuestion = (template, question) => Math.floor(question / perProblem(template));

// The problem's questions, each with three wrong answers and the right one in random order.
export function buildConcept(template, vars, shuffle) {
  const [stem, questions] = template.situations ? template.situations[vars.k] : ['', [template.questions[vars.k]]];
  const items = questions.map(([ask, right, wrong]) => {
    const choices = shuffle([
      { text: right, correct: true },
      ...shuffle(wrong).slice(0, 3).map((text) => ({ text, correct: false, mistake: WRONG_CONCEPT })),
    ]);
    return { ask, unit: '', choices, answerIndex: choices.findIndex((c) => c.correct), answerText: right };
  });
  return {
    templateId: template.id, vars, result: { k: vars.k }, stem, items,
    solution: template.situations
      ? questions.map(([, right, , why]) => `<b>${right}.</b> ${why}`)
      : [`<b>${questions[0][1]}.</b>`, questions[0][3]],
  };
}
