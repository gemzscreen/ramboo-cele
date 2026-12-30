// Stage 2 — DOM: load the app shell in jsdom, check IDs are unique, every
// local reference resolves to a file in the repo, nothing is pulled from a
// third-party host, and the app boots without console errors.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { LIVE_FIGURES } from '../js/live/figures.js';
import { settle, numbersOf, meets } from '../js/live/explore.js';
import { LIVE_CONTEXT } from '../js/live/context.js';
import { LIVE_GROUPS } from '../js/live/groups.js';
import { LIVE_VERDICTS, LEVELS } from '../js/live/verdicts.js';
import { TEMPLATES as BANK } from '../js/engine/bank.js';
import { sunIsUp, placeOf, placeHere, nextChange, PLACES } from '../js/engine/sun.js';
import { RELEASES } from '../content/releases.js';
import { LECTURES } from '../content/lectures/index.js';
import { daysPractised, daysUntil, EXAM_KEY } from '../js/ui/home.js';
import { BUNDLES, bundle, offlineFiles, offlineScript } from '../tools/offline-list.js';

const REF_ATTRS = [
  ['link[href]', 'href'],
  ['script[src]', 'src'],
  ['img[src]', 'src'],
  ['source[src]', 'src'],
  ['a[href]', 'href'],
];

// Plays practice sets through the real UI: every subject to the end, plus the
// pause and end-early paths.
// Terms: a round from start to results, one wrong answer, then a round of the
// missed term only.
function termsFlow(doc, handles) {
  const problems = [];
  const root = doc.getElementById('terms');
  const win = doc.defaultView;
  const $ = (s) => root.querySelector(s);
  const press = (role) => $(`[data-role="${role}"]`).click();
  const pick = (name, value) => { const el = $(`input[name="${name}"][value="${value}"]`); el.checked = true; el.dispatchEvent(new win.Event('change', { bubbles: true })); };
  try {
    if (!$('input[name="terms-source"][value="missed"]').disabled) problems.push('terms: nothing is missed yet, so that choice should be off');
    pick('terms-subject', 'HGE');
    press('start');
    let missed;
    for (let i = 0; i < 10; i++) {
      const item = handles.terms.getItem();
      if (item.term.subject !== 'HGE') problems.push('terms: a term from another subject');
      if (!$('[data-role="check"]').disabled) problems.push('terms: Check should wait for a choice');
      if (i === 3) missed = item.term;
      pick('terms-choice', i === 3 ? (item.answerIndex + 1) % 4 : item.answerIndex);
      press('check');
      if (root.querySelectorAll('.choice.is-correct').length !== 1 || root.querySelectorAll('.choice.is-wrong').length !== (i === 3 ? 1 : 0)) problems.push(`terms: marks are wrong on item ${i + 1}`);
      if (root.querySelectorAll('.term-list dt').length !== 3) problems.push('terms: the other three meanings should be shown');
      press('next');
    }
    if (!/9 \/ 10/.test(root.textContent) || !root.textContent.includes(missed.def)) problems.push('terms: results should show 9 / 10 and the missed term');
    press('again');
    pick('terms-source', 'missed');
    press('start');
    if (handles.terms.getItem().term !== missed) problems.push('terms: the missed round should bring back the missed term');
    pick('terms-choice', handles.terms.getItem().answerIndex); press('check'); press('next');
    if (!/1 \/ 1/.test(root.textContent) || handles.terms.store.missed().size) problems.push('terms: a right answer should clear the missed term');
    press('again');
  } catch (err) { problems.push(`terms flow: ${err.message}`); }
  return problems;
}

// Lectures: every topic opens cleanly, and its button sets up a drill on it.
function lecturesFlow(doc, handles) {
  const problems = [];
  const root = doc.getElementById('lectures');
  try {
    let count = 0;
    for (const subject of ['PSAD', 'MSTE', 'HGE']) {
      root.querySelector(`input[value="${subject}"]`).click();
      for (const id of [...root.querySelectorAll('[data-lecture]')].map((b) => b.dataset.lecture)) {
        root.querySelector(`[data-lecture="${id}"]`).click();
        count++;
        if (!root.querySelector('.formula') || !root.querySelector('.solution-fold .solution li')) problems.push(`lectures: ${id} lacks formulas or a worked example`);
        if (/NaN|undefined|[_^]\{/.test(root.textContent)) problems.push(`lectures: ${id} did not render cleanly`);
        root.querySelector('[data-role="back"]').click();
      }
    }
    for (const subject of ['PSAD', 'MSTE', 'HGE']) {
      handles.lectures.showSheet(subject);
      const rows = () => [...root.querySelectorAll('.sheet dl > div')].filter((r) => !r.hidden && !r.closest('section').hidden);
      const want = LECTURES.filter((l) => l.subject === subject).reduce((n, l) => n + l.formulas.length, 0);
      if (rows().length !== want || /NaN|undefined|[_^]\{/.test(root.textContent)) problems.push(`formula sheet: ${subject} shows ${rows().length} of ${want} formulas, or not cleanly`);
      const search = (text) => { const i = root.querySelector('[data-role="sheet-search"]'); i.value = text; i.dispatchEvent(new doc.defaultView.Event('input')); };
      const word = LECTURES.find((l) => l.subject === subject).formulas[0][0].toUpperCase();
      search(word); if (!rows().length || rows().length >= want) problems.push(`formula sheet: ${subject} search for "${word}" shows ${rows().length}`);
      search('zzzz'); if (rows().length || !/No formula/.test(root.querySelector('[data-role="sheet-count"]').textContent)) problems.push(`formula sheet: ${subject} finds what is not there`);
      root.querySelector('[data-role="back"]').click();
    }
    if (count !== 39) problems.push(`lectures: ${count} topics opened, expected 39`);
    handles.lectures.show('hge.hydrostatics');
    root.querySelector('[data-role="practise"]').click();
    const s = handles.practice.getState();
    if (s.subject !== 'HGE' || s.source !== 'topics' || [...s.topics].join() !== 'hge.hydrostatics') problems.push('lectures: Practise this topic did not set up the drill');
    if (doc.defaultView.location.hash !== '#part-problems') problems.push('lectures: Practise this topic did not open the problem sets');
    handles.views.show('home'); // back to where the app opens
    for (const [name, value] of [['practice-source', 'all'], ['practice-subject', 'PSAD']]) doc.querySelector(`#practice input[name="${name}"][value="${value}"]`).click();
  } catch (err) { problems.push(`lectures flow: ${err.message}`); }
  return problems;
}

// Own values: a slider moves the stem, the answers and the solution together,
// stops at the limits of the problem, and can be put back.
function calculatorFlow(doc, handles) {
  const problems = [];
  const win = doc.defaultView;
  const root = doc.getElementById('sample-problem');
  try {
    const sample = handles.sample;
    const press = (role) => root.querySelector(`[data-role="${role}"]`).click();
    const types = () => [...root.querySelectorAll('[data-type]')];
    press('browse');
    if (root.querySelector('.type-panel').hidden || types().length !== BANK.length) problems.push(`problem types: the list shows ${types().length} of ${BANK.length}`);
    root.querySelector('[data-type-subject="HGE"]').click();
    const search = root.querySelector('[data-role="type-search"]');
    search.value = 'gate'; search.dispatchEvent(new win.Event('input', { bubbles: true }));
    if (!types().length || types().some((b) => !b.dataset.type.startsWith('HGE-'))) problems.push('problem types: the search or the subject does not narrow the list');
    root.querySelector('[data-type="HGE-HYDRO-GATE-001"]').click();
    if (!root.querySelector('.type-panel').hidden || sample.getTemplate().id !== 'HGE-HYDRO-GATE-001') problems.push('problem types: a choice in the list did not open the problem');
    press('type-next'); press('type-prev');
    if (sample.getTemplate().id !== 'HGE-HYDRO-GATE-001') problems.push('problem types: next and previous do not lead back');
    search.value = 'zzzz'; search.dispatchEvent(new win.Event('input', { bubbles: true }));
    if (types().length || !/No problem type/.test(root.textContent)) problems.push('problem types: an empty search should say so');
    root.querySelector('[data-role="try-values"]').click();
    const slide = (name, value) => { const el = root.querySelector(`[data-var="${name}"]`); el.value = String(value); el.dispatchEvent(new win.Event('input', { bubbles: true })); };
    const first = root.querySelector('.calculator').textContent;
    slide('b', 2); slide('h', 3); slide('d', 1.5); // the hand-solved reference case
    const answers = [...root.querySelectorAll('[data-answer]')].map((el) => el.textContent.replace(/\u00a0/g, ' ')).join(' | ');
    if (answers !== '177 kN | 3.25 m | 103 kN') problems.push(`own values: the gate answers read "${answers}"`);
    if (root.querySelector('.calculator mark')?.textContent !== '1.5') problems.push('own values: the changed value should be marked in the text');
    root.querySelector('[data-role="restore"]').click();
    if (root.querySelector('.calculator').textContent !== first) problems.push('own values: the first values did not come back');
    sample.choose('HGE-REL-ROTATE-001');
    root.querySelector('[data-role="try-values"]').click();
    // Whatever the drum height drawn, one end of the depth slider is out of reach.
    const stops = [1, 2.5].map((depth) => { slide('d', depth); return /stops here/.test(root.querySelector('[data-role="note"]').textContent); });
    if (!stops.includes(true)) problems.push('own values: a limit should be explained');
  } catch (err) { problems.push(`own values flow: ${err.message}`); }
  return problems;
}

function practiceFlow(doc, handle, remount) {
  const problems = [];
  const root = doc.getElementById('practice');
  if (!root) return ['#practice is missing'];
  const $ = (sel) => root.querySelector(sel);
  const click = (sel) => { const el = $(sel); if (!el) throw new Error(`nothing matches ${sel}`); el.click(); };
  const expectItems = { PSAD: 3, MSTE: 5, HGE: 3 };

  try {
    for (const subject of Object.keys(expectItems)) {
      click(`input[name="practice-subject"][value="${subject}"]`);
      click('[data-role="start"]');
      let answered = 0;
      while ($('[data-role="check"]')) {
        if (!$('[data-role="check"]').disabled) problems.push(`${subject}: Check is enabled before a choice is made`);
        if (!($('.stem') || $('.item-ask')) || /NaN|undefined/.test(root.textContent)) problems.push(`${subject}: question did not render cleanly`);
        const options = root.querySelectorAll('input[name="practice-choice"]');
        if (options.length !== 4) problems.push(`${subject}: ${options.length} choices shown`);
        options[answered % 4].click();
        click('[data-role="check"]');
        if (root.querySelectorAll('.choice.is-correct').length !== 1) problems.push(`${subject}: checked item does not mark exactly one correct choice`);
        if (!$('.practice-feedback').textContent.trim()) problems.push(`${subject}: no feedback after checking`);
        if ([...root.querySelectorAll('input[name="practice-choice"]')].some((i) => !i.disabled)) problems.push(`${subject}: choices stay editable after checking`);
        answered++;
        if (answered > 50) throw new Error('set never ended');
        click('[data-role="next"]');
      }
      if (answered !== expectItems[subject]) problems.push(`${subject}: quick drill had ${answered} items, expected ${expectItems[subject]}`);
      if (!$('.practice-results')) { problems.push(`${subject}: no results screen`); continue; }
      const score = $('.stat dd').textContent;
      const right = root.querySelectorAll('.review li.is-correct').length;
      if (root.querySelectorAll('.review [data-solution]').length !== answered) problems.push(`${subject}: every item in the results should open its solution`);
      root.querySelector('.review li:last-child [data-solution]').click();
      if (![...root.querySelectorAll('.solution-fold')].at(-1).open) problems.push(`${subject}: the solution link did not open the solution`);
      const filter = root.querySelector('input[name="results-show"][value="missed"]');
      if (Boolean(filter) !== (right > 0 && right < answered)) problems.push(`${subject}: the missed filter should show only when some items are right and some wrong`);
      if (filter) { filter.click(); if (!$('.practice-results.only-missed')) problems.push(`${subject}: the missed filter did nothing`); }
      const topic = $('.topic-table [data-topic]');
      topic.click();
      if (doc.querySelector('[data-role="lecture-title"]')?.textContent !== topic.textContent) problems.push(`${subject}: a topic in the results did not open its lecture`);
      doc.querySelector('#lectures [data-role="back"]').click();
      doc.querySelector('[data-view-link="home"]').click();
      if (score !== `${right} / ${answered}`) problems.push(`${subject}: score "${score}" disagrees with the review list (${right} of ${answered})`);
      click('[data-role="again"]');
    }
    if (!/3 sets done/.test(root.textContent)) problems.push('history line does not show the 3 saved sets');

    // Pause hides the problem; ending early needs confirmation and scores blanks as wrong.
    click('[data-role="start"]');
    click('[data-role="pause"]');
    if ($('.stem')) problems.push('the problem stays visible while paused');
    click('[data-role="pause"]');
    if (!$('.stem')) problems.push('resume did not bring the problem back');
    root.querySelector('input[name="practice-choice"]').click(); // selected but never checked
    click('[data-role="end"]');
    if (!$('.practice-confirm') || $('.practice-results')) problems.push('End set must ask for confirmation first');
    click('[data-role="end-no"]');
    if ($('.practice-confirm')) problems.push('"Keep going" did not dismiss the confirmation');
    click('[data-role="end"]');
    click('[data-role="end-yes"]');
    if (!$('.practice-results') || !/^0 \/ /.test($('.stat dd').textContent)) problems.push('ending early should score unchecked items as wrong');
    click('[data-role="again"]');

    // ---- Exam mode: free navigation, nothing revealed before submitting ----
    const setsBefore = Number((root.textContent.match(/(\d+) sets? done/) || [])[1]);
    click('input[name="practice-subject"][value="PSAD"]');
    click('input[name="practice-mode"][value="exam"]');
    click('[data-role="start"]');
    if (doc.activeElement?.name !== 'practice-choice') problems.push('after Start, keyboard focus should be on the first choice');
    const revealed = () => $('.choice.is-correct') || $('.choice.is-wrong') || $('.solution') || $('.practice-feedback');
    if ($('[data-role="check"]')) problems.push('exam: there must be no Check button');
    if (root.querySelectorAll('[data-goto]').length !== 3) problems.push('exam: item navigator should list 3 items');
    root.querySelectorAll('input[name="practice-choice"]')[2].click();
    if (revealed()) problems.push('exam: answering revealed the key');
    click('[data-role="next"]');
    click('[data-role="prev"]');
    if (!root.querySelectorAll('input[name="practice-choice"]')[2].checked) problems.push('exam: the answer was lost when moving between items');
    root.querySelectorAll('input[name="practice-choice"]')[1].click(); // change the answer
    click('[data-goto="2"]');
    if (!/Item 3 of 3/.test($('.practice-progress').textContent)) problems.push('exam: the navigator did not jump to item 3');
    if (root.querySelectorAll('.item-nav-btn.is-answered').length !== 1) problems.push('exam: navigator should show exactly 1 answered item');
    click('[data-role="end"]');
    if (!/2 items are not answered/.test($('.practice-confirm').textContent)) problems.push('exam: submit confirmation should say 2 items are not answered');
    if (revealed()) problems.push('exam: the key is visible before submitting');
    click('[data-role="end-yes"]');
    if (!$('.practice-results')) problems.push('exam: no results after submitting');
    else {
      if (!/ \/ 3$/.test($('.stat dd').textContent)) problems.push('exam: score should be out of 3');
      if (root.querySelectorAll('.review li').length !== 3) problems.push('exam: review should list 3 items');
      if (root.querySelectorAll('.solution-fold .solution li').length === 0) problems.push('exam: results should include the worked solution');
      if (!/not answered/.test($('.review').textContent)) problems.push('exam: unanswered items should be labelled in the review');
    }
    click('[data-role="again"]');
    if (!new RegExp(`${setsBefore + 1} sets done`).test(root.textContent)) problems.push('exam: the submitted set was not saved to history');

    // Discarding saves nothing.
    click('[data-role="start"]');
    root.querySelector('input[name="practice-choice"]').click();
    click('[data-role="end"]');
    click('[data-role="discard"]');
    if (!$('[data-role="start"]') || !new RegExp(`${setsBefore + 1} sets done`).test(root.textContent)) problems.push('discard should return to setup without saving');

    // ---- My mistakes: draws only missed problem types; correct answers clear them ----
    if (!handle) throw new Error('boot() did not return the practice handle');
    const source = (v) => $(`input[name="practice-source"][value="${v}"]`);
    const toFix = () => Number(($('input[name="practice-source"][value="mistakes"] + span small').textContent.match(/\d+/) || [0])[0]);
    const before = toFix();
    if (before === 0 || source('mistakes').disabled) problems.push('mistakes: PSAD should have items to fix after the blank exam');
    const missedTypes = new Set(handle.store.getMistakes().map((m) => m.templateId));
    click('input[name="practice-drill"][value="full"]');
    source('mistakes').click();
    click('[data-role="start"]');
    const live = handle.getState().set;
    if (live.units.some((u) => !missedTypes.has(u.templateId))) problems.push('mistakes: the set drew a problem type that was not missed');
    // Answer every item with the keyed choice, then submit.
    live.questions.forEach(({ unit, item }, i) => {
      if (i > 0) click('[data-role="next"]');
      root.querySelectorAll('input[name="practice-choice"]')[live.units[unit].instance.items[item].answerIndex].click();
    });
    click('[data-role="end"]');
    click('[data-role="end-yes"]');
    if (!/^9 \/ 9$/.test($('.stat dd').textContent)) problems.push(`mistakes: keyed answers scored ${$('.stat dd').textContent}, expected 9 / 9`);
    if (!/cleared from your mistakes/.test($('[data-role="mistake-note"]').textContent)) problems.push('mistakes: results should say items were cleared');
    click('[data-role="again"]');
    const psadTypes = new Set(live.units.map((u) => u.templateId));
    const stillPsad = handle.store.getMistakes().filter((m) => psadTypes.has(m.templateId)).length;
    if (stillPsad !== 0) problems.push(`mistakes: ${stillPsad} PSAD items remain after answering every one correctly`);
    if (toFix() !== 0 || !source('mistakes').disabled || !source('all').checked) problems.push('mistakes: with nothing left to fix, the option should be disabled and "All" selected');

    // Avoid-repeat: every problem shown so far was recorded as seen.
    if (handle.store.getSeen().size < 8) problems.push(`avoid-repeat: only ${handle.store.getSeen().size} problems recorded as seen`);

    // ---- By topic: nothing to start until a topic is ticked; then only that topic is drawn ----
    click('input[name="practice-subject"][value="MSTE"]');
    source('topics').click();
    if (!$('[data-role="start"]').disabled) problems.push('topics: Start should be disabled until a topic is chosen');
    const boxes = () => [...root.querySelectorAll('input[name="practice-topic"]')];
    const wanted = [boxes()[0].value, boxes()[1].value];
    for (const id of wanted) click(`input[name="practice-topic"][value="${id}"]`);
    if (boxes().filter((b) => b.checked).length !== 2) problems.push('topics: ticks were not kept');
    click('[data-role="start"]');
    const byTopic = handle.getState().set;
    if (byTopic.units.length !== 10 || byTopic.units.some((u) => !wanted.includes(u.topicId))) problems.push('topics: the set drew from outside the chosen topics');
    click('[data-role="end"]');
    click('[data-role="discard"]');
    click('input[name="practice-subject"][value="HGE"]');
    if (!$('[data-role="start"]').disabled) problems.push('topics: ticks from another subject should not count');
    click('input[name="practice-subject"][value="PSAD"]'); // nothing to fix here: By topic must stay chosen
    if (toFix() !== 0 || !source('topics').checked) problems.push('topics: the choice was lost on a subject with no mistakes');
    source('all').click();

    // ---- Mock set: board length, saved as it goes, resumed by a fresh page ----
    const setsSaved = handle.store.getHistory().length;
    click('input[name="practice-subject"][value="HGE"]');
    click('input[name="practice-drill"][value="mock"]');
    if (!$('input[name="practice-mode"][value="exam"]').checked) problems.push('mock: Exam mode should be selected');
    if (source('topics') || source('mistakes') || !source('trend')) problems.push('mock: only All and Board trend should be offered');
    source('trend').click();
    if (!/7 past sittings/.test($('[data-role="trend-note"]').textContent)) problems.push('trend: the note on where the frequencies come from is missing');
    click('input[name="practice-subject"][value="PSAD"]');
    if (!/12 past sittings, May 2019/.test($('[data-role="trend-note"]')?.textContent || '')) problems.push('trend: PSAD should say that it is counted over 12 sittings');
    click('input[name="practice-subject"][value="HGE"]');
    click('[data-role="start"]');
    const mock = handle.getState().set;
    if (mock.questions.length !== 50 || root.querySelectorAll('[data-goto]').length !== 50) problems.push(`mock: HGE has ${mock.questions.length} items, expected 50`);
    root.querySelectorAll('input[name="practice-choice"]')[2].click();
    click('[data-goto="49"]');
    if (!/item 2 of 2/.test($('.practice-unit').textContent)) problems.push('mock: the last HGE situation should have 2 items');
    root.querySelectorAll('input[name="practice-choice"]')[1].click();

    const newPage = () => doc.implementation.createHTMLDocument('').body; // stands in for the page after a reload
    const page = newPage();
    const later = remount(page);
    if (!/HGE mock set: 2 of 50 items answered/.test(page.textContent)) problems.push('mock: the unfinished set is not offered after a reload');
    page.querySelector('input[name="practice-drill"][value="mock"]').click();
    if (!page.querySelector('[data-role="start"]').disabled) problems.push('mock: a second mock must not replace the unfinished one');
    page.querySelector('[data-role="resume"]').click();
    if (!/Item 50 of 50/.test(page.querySelector('.practice-progress').textContent) || !page.querySelectorAll('input[name="practice-choice"]')[1].checked) problems.push('mock: resume did not return to the same item and answer');
    if (JSON.stringify(later.getState().set.units) !== JSON.stringify(mock.units)) problems.push('mock: the resumed set has different problems');
    page.querySelector('[data-role="end"]').click();
    page.querySelector('[data-role="discard"]').click();
    if (page.querySelector('[data-role="unfinished"]') || handle.store.getRunning()) problems.push('mock: discard left the saved set behind');

    click('[data-role="end"]');
    click('[data-role="end-yes"]');
    if (!/ \/ 50$/.test($('.stat dd').textContent) || root.querySelectorAll('.solution-fold').length !== 17) problems.push('mock: results should cover 50 items in 17 situations');
    if (!/items 49–50/.test(root.querySelectorAll('.solution-fold summary')[16].textContent)) problems.push('mock: the last situation is numbered wrongly');
    if (handle.store.getRunning()) problems.push('mock: a submitted set should no longer be offered for resuming');
    if (handle.store.getHistory().length !== setsSaved + 1 || handle.store.getHistory().at(-1).source !== 'trend') problems.push('mock: the result was not saved');
    click('[data-role="again"]');

    // Dropping it from the setup screen asks first; a damaged copy is explained.
    click('[data-role="start"]');
    const other = newPage();
    remount(other);
    other.querySelector('[data-role="drop"]').click();
    if (!handle.store.getRunning()) problems.push('mock: dropping must ask for confirmation first');
    other.querySelector('[data-role="drop-no"]').click();
    other.querySelector('[data-role="drop"]').click();
    other.querySelector('[data-role="drop-yes"]').click();
    if (handle.store.getRunning() || other.querySelector('[data-role="unfinished"]')) problems.push('mock: dropping did not remove the saved set');
    handle.store.saveRunning({ version: 1, subject: 'PSAD' });
    const damaged = newPage();
    remount(damaged);
    if (!damaged.querySelector('[data-role="lost"]') || handle.store.getRunning()) problems.push('mock: a damaged saved set should be explained and removed');
    click('[data-role="end"]');
    click('[data-role="discard"]');

    click('input[name="practice-drill"][value="quick"]');
    source('all').click();
    click('input[name="practice-mode"][value="practice"]');
  } catch (err) {
    problems.push(`practice flow broke: ${err.message}`);
  }
  return problems;
}

// Progress: the dashboard agrees with the stored history; Reset KPIs and
// backup restore need confirmation and keep both screens in step.
function progressFlow(doc, handles) {
  const problems = [];
  const root = doc.getElementById('progress');
  if (!root) return ['#progress is missing'];
  const practice = doc.getElementById('practice');
  const { store } = handles.practice;
  const $ = (sel) => root.querySelector(sel);
  const click = (sel) => { const el = $(sel); if (!el) throw new Error(`nothing matches ${sel}`); el.click(); };
  const stat = (n) => root.querySelectorAll('.stat dd')[n]?.textContent;
  try {
    const history = store.getHistory();
    const correct = history.reduce((a, h) => a + h.correct, 0);
    const total = history.reduce((a, h) => a + h.total, 0);
    if (history.length < 5) problems.push(`progress: expected the practice run to leave at least 5 sets, found ${history.length}`);
    if (stat(0) !== String(history.length)) problems.push(`progress: shows ${stat(0)} sets, history has ${history.length} (dashboard did not refresh after a set)`);
    if (stat(1) !== `${correct} / ${total}`) problems.push(`progress: shows "${stat(1)}" correct, history says ${correct} / ${total}`);
    if (/NaN|undefined|Infinity/.test(root.textContent)) problems.push('progress: dashboard did not render cleanly');
    if (root.querySelectorAll('[data-role="subject-table"] tbody tr').length !== 3) problems.push('progress: subject table should have 3 rows');
    const topicRows = [...root.querySelectorAll('[data-role="topic-table"] tbody tr')];
    const topicSum = topicRows.reduce((a, tr) => a + Number(tr.lastElementChild.textContent.match(/\/ (\d+)/)[1]), 0);
    const topicsDone = new Set(history.flatMap((h) => Object.keys(h.topics || {}))).size; // one row per topic practised
    if (topicRows.length !== topicsDone || topicsDone < 3 || topicSum !== total) problems.push(`progress: topic table has ${topicRows.length} rows covering ${topicSum} items, expected ${topicsDone} rows (at least 3) and ${total} items`);
    if (root.querySelectorAll('.chart').length !== 6 || !$('.trend-dot') || root.querySelectorAll('.days li').length !== 28 || root.querySelectorAll('[aria-labelledby="chart-standing"] .bar-row').length !== 4) problems.push('progress: a chart is missing');
    if (!$('[data-role="advice"] li')) problems.push('progress: no study recommendations after sets with wrong answers');
    const weak = $('[data-role="advice"] [data-practise]');
    if (weak) { // depends on the scores of the random sets above
      weak.click();
      const s = handles.practice.getState();
      if (s.source !== 'topics' || [...s.topics].join() !== weak.dataset.practise) problems.push('progress: Practise it did not set up a drill on that topic');
      handles.views.show('home');
    }

    const backup = handles.progress.backupText();

    // A file that is not a backup is refused, with a reason, and changes nothing.
    for (const text of ['{not json', '{"app":"other"}']) {
      if (handles.progress.offerRestore(text) || $('.practice-confirm')) problems.push('progress: a bad backup file was offered for restore');
      if (!$('[data-role="backup-message"]').textContent.trim()) problems.push('progress: no reason shown for a refused backup file');
    }
    if (store.getHistory().length !== history.length) problems.push('progress: a refused backup changed the history');

    // Reset KPIs asks first; cancel keeps everything.
    const mistakesBefore = store.getMistakes().length;
    click('[data-role="reset"]');
    if (!$('.practice-confirm') || store.getHistory().length !== history.length) problems.push('progress: Reset KPIs must ask for confirmation first');
    click('[data-role="confirm-no"]');
    if ($('.practice-confirm') || store.getHistory().length !== history.length) problems.push('progress: Cancel should leave the history alone');
    click('[data-role="reset"]');
    click('[data-role="reset-yes"]');
    if (store.getHistory().length !== 0 || !$('.progress-empty')) problems.push('progress: Reset KPIs did not clear the dashboard');
    if (store.getMistakes().length !== mistakesBefore) problems.push('progress: Reset KPIs must keep the mistakes list');
    if (!$('[data-role="reset"]').disabled) problems.push('progress: Reset KPIs should be disabled with no sets');
    if (/sets? done/.test(practice.textContent)) problems.push('progress: the practice screen still shows the old history after a reset');

    // Restore asks first, then brings everything back on both screens.
    if (!handles.progress.offerRestore(backup) || !$('.practice-confirm')) problems.push('progress: a sound backup should ask before replacing');
    if (store.getHistory().length !== 0) problems.push('progress: restore must not write before it is confirmed');
    click('[data-role="restore-yes"]');
    if (JSON.stringify(store.getHistory()) !== JSON.stringify(history)) problems.push('progress: restored history differs from the backup');
    if (stat(0) !== String(history.length) || stat(1) !== `${correct} / ${total}`) problems.push('progress: dashboard does not match the restored backup');
    if (!new RegExp(`${history.length} sets done`).test(practice.textContent)) problems.push('progress: the practice screen did not pick up the restored history');
  } catch (err) {
    problems.push(`progress flow broke: ${err.message}`);
  }
  return problems;
}

// App shell: one view at a time, the theme switch, the manifest, the About page.
function shellFlow(doc, handles, root) {
  const problems = [];
  const win = doc.defaultView;
  try {
    const views = [...doc.querySelectorAll('[data-view]')];
    const shown = () => views.filter((v) => !v.hidden).map((v) => v.dataset.view).join(',');
    const link = (name) => doc.querySelector(`[data-view-link="${name}"]`);
    if (views.length !== 6) problems.push(`shell: ${views.length} views, expected 6`);
    if (shown() !== 'home' || link('home').getAttribute('aria-current') !== 'page') problems.push(`shell: should open on Home, shows "${shown()}"`);
    for (const v of views) {
      const a = link(v.dataset.view);
      if (!a) { problems.push(`shell: no tab for the ${v.dataset.view} view`); continue; }
      if (a.getAttribute('href') !== `#${v.id}`) problems.push(`shell: the ${v.dataset.view} tab does not link to its view`);
      a.click();
      if (shown() !== v.dataset.view) problems.push(`shell: the ${v.dataset.view} tab shows "${shown()}"`);
      if (doc.querySelectorAll('.tabs [aria-current="page"]').length !== 1 || a.getAttribute('aria-current') !== 'page') problems.push(`shell: exactly the ${v.dataset.view} tab should be marked current`);
      if (!v.querySelector('h1')) problems.push(`shell: the ${v.dataset.view} view has no h1`);
    }
    for (const [old, view, part] of [['#view-practice', 'test', 'part-problems'], ['#view-terms', 'test', 'part-terms'], ['#live-figures', 'live', null], ['#part-types', 'explore', 'part-types']]) {
      handles.views.go(old);
      if (shown() !== view || (part && (doc.getElementById(part).hidden || doc.querySelectorAll(`[data-view="${view}"] [data-part]:not([hidden])`).length !== 1))) problems.push(`shell: ${old} should open ${part || view}`);
    }
    handles.views.show('nonsense');
    if (shown() !== 'home') problems.push('shell: an unknown view name should fall back to Home');
    handles.views.go('#version-history');
    if (shown() !== 'about') problems.push('shell: the version history link should open About');
    const lab = [...doc.querySelectorAll('a[href="https://darkwizlab.com/"]')];
    if (!lab.some((a) => a.closest('.foot')) || !lab.some((a) => a.closest('.appbar'))) problems.push('shell: Darkwiz Lab in the app bar and the footer should link to the site');

    // Version history: same versions and dates as CHANGELOG.md, newest first.
    const logged = [...fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').matchAll(/^## v(\d+\.\d+\.\d+) — (\S+)/gm)].map((m) => `${m[1]} ${m[2]}`).filter((v) => !v.startsWith('0.0.'));
    const listed = RELEASES.map((r) => `${r.version} ${r.date}`).filter((v) => !v.startsWith('0.0.'));
    if (logged.join() !== listed.join()) problems.push(`versions: content/releases.js lists ${listed.join(', ')}; CHANGELOG.md has ${logged.join(', ')}`);
    if (`v${RELEASES[0].version}` !== doc.getElementById('app-version').textContent) problems.push('versions: the newest entry is not the app version');
    const list = doc.getElementById('release-list'); const toggle = doc.querySelector('[data-role="releases-open"]');
    if (list.hidden || toggle.getAttribute('aria-expanded') !== 'true') problems.push('versions: the version history link should open the list');
    toggle.click(); if (!list.hidden) problems.push('versions: the list does not fold'); toggle.click();
    doc.querySelector('[data-role="releases-older"]').click(); if (doc.querySelector('[data-role="releases-rest"]').hidden) problems.push('versions: the older versions do not show');
    if (doc.querySelectorAll('#releases details').length !== RELEASES.length) problems.push('versions: the About page does not show them all');

    // Theme: Auto has no attribute; Day and Night set it, are remembered, and move the browser colour.
    const html = doc.documentElement;
    const theme = doc.getElementById('theme-button');
    const says = (name) => theme.textContent.trim() === name && theme.getAttribute('aria-label').startsWith(`Theme: ${name}.`);
    const colours = () => [...doc.querySelectorAll('meta[name="theme-color"]')].map((m) => m.getAttribute('content')).join(',');
    const sun = () => (sunIsUp(win.Date.now(), placeHere()) ? 'day' : 'night');
    const auto = { day: '#e6e9e4,#e6e9e4', night: '#0f1318,#0f1318' };
    // The page looks at the sun when it opens and once a minute, so a sunset during this run may not show yet.
    const start = [sun(), sunIsUp(win.Date.now() - 600000, placeHere()) ? 'day' : 'night'].find((look) => look === html.dataset.theme);
    if (!start || !says('Auto') || colours() !== auto[start]) problems.push('theme: should start on Auto, by the sun');
    theme.click();
    if (html.dataset.theme !== 'day' || !says('Day') || colours() !== '#e6e9e4,#e6e9e4') problems.push('theme: Day was not applied');
    theme.click();
    if (html.dataset.theme !== 'night' || !says('Night') || win.localStorage.getItem('ramboo-cele.theme') !== 'night' || colours() !== '#0f1318,#0f1318') problems.push('theme: Night was not applied, saved, or sent to the browser colour');
    theme.click();
    if (html.dataset.theme !== sun() || !says('Auto') || colours() !== auto[sun()] || win.localStorage.getItem('ramboo-cele.theme') !== 'auto') problems.push('theme: Auto should go back to the sun');
    const init = fs.readFileSync(path.join(root, 'js/theme-init.js'), 'utf8');
    if (!init.includes("'ramboo-cele.theme'")) problems.push('theme: js/theme-init.js must read the same storage key as js/ui/theme.js');
    // The copy of the sun in theme-init.js gives the same theme as js/engine/sun.js, anywhere and at any time.
    for (let i = 0; i < 400; i++) {
      const at = Date.UTC(2026, 0, 1) + i * 37 * 3600000 + i * 60000 * 13; const zone = [...Object.keys(PLACES), 'Africa/Lagos'][i % 21]; const offset = -60;
      const page = { dataset: {} };
      new Function('window', 'document', 'Intl', 'Date', init)({ localStorage: { getItem: () => 'auto' } }, { documentElement: page }, { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: zone }) }) }, class { getTime() { return at; } getTimezoneOffset() { return offset; } });
      if (page.dataset.theme !== (sunIsUp(at, placeOf(zone, offset)) ? 'day' : 'night')) { problems.push(`theme: js/theme-init.js and js/engine/sun.js differ for ${zone} at ${new Date(at).toISOString()}`); break; }
    }
    // Manila, 24 December 2026: sunrise at about 6:17 AM and sunset at about 5:32 PM.
    const manila = PLACES['Asia/Manila']; const rise = nextChange(Date.UTC(2026, 11, 23, 16), manila); const set = nextChange(rise + 3600000, manila);
    if (Math.abs(rise - Date.UTC(2026, 11, 23, 22, 17)) > 240000 || Math.abs(set - Date.UTC(2026, 11, 24, 9, 32)) > 240000) problems.push('theme: sunrise or sunset in Manila is off by more than 4 minutes');
    const tokens = fs.readFileSync(path.join(root, 'css/tokens.css'), 'utf8');
    const vars = (block) => [...block.matchAll(/(--[a-z-]+):\s*([^;]+);/g)].map((m) => `${m[1]}=${m[2].trim()}`).sort().join('|');
    const media = tokens.match(/:root:not\(\[data-theme="day"\]\) \{([^}]*)\}/);
    const forced = tokens.match(/:root\[data-theme="night"\] \{([^}]*)\}/);
    if (!media || !forced || vars(media[1]) !== vars(forced[1])) problems.push('theme: the two Night blocks in css/tokens.css differ');

    // A backup holds progress only; the theme is a per-device setting.
    if (/theme/.test(handles.progress.backupText())) problems.push('theme: the backup should hold progress only');

    // About: same disclaimer as the footer; version shown.
    const text = (id) => doc.getElementById(id)?.textContent.replace(/\s+/g, ' ').trim();
    if (!text('disclaimer') || text('about-disclaimer') !== text('disclaimer')) problems.push('about: the disclaimer must match the footer disclaimer word for word');
    if (text('about-version') !== text('app-version')) problems.push('about: version differs from the app bar');
    if (/actual board question|official prc key/i.test(doc.body.textContent.replace(/not an official PRC key|not past board questions/gi, ''))) problems.push('about: must not claim actual board questions or an official key');

    // Fonts: every face points at a file in the repo, and every weight the CSS asks for has a face.
    const fontCss = fs.readFileSync(path.join(root, 'css/fonts.css'), 'utf8');
    const faces = [...fontCss.matchAll(/@font-face \{([^}]*)\}/g)].map((m) => ({
      family: (m[1].match(/font-family:\s*"([^"]+)"/) || [])[1],
      weight: (m[1].match(/font-weight:\s*(\d+)/) || [])[1],
      url: (m[1].match(/url\("([^"]+)"\)/) || [])[1],
    }));
    if (faces.length === 0) problems.push('fonts: css/fonts.css declares no faces');
    for (const face of faces) {
      if (!face.url || /^([a-z]+:)?\/\//i.test(face.url) || !fs.existsSync(path.join(root, 'css', face.url))) problems.push(`fonts: ${face.family} ${face.weight} points at "${face.url}", which is not a file in the repo`);
    }
    if (!fs.existsSync(path.join(root, 'fonts/OFL.txt'))) problems.push('fonts: the licence file fonts/OFL.txt is missing');
    const have = (family, weight) => faces.some((x) => x.family === family && x.weight === weight);
    for (const w of ['400', '600', '700']) if (!have('Barlow', w)) problems.push(`fonts: no Barlow ${w} face`);
    for (const w of ['600', '700']) if (!have('Barlow Condensed', w)) problems.push(`fonts: no Barlow Condensed ${w} face`);
    const used = new Set();
    for (const file of ['base.css', 'components.css', 'figures.css']) for (const m of fs.readFileSync(path.join(root, 'css', file), 'utf8').matchAll(/font-weight:\s*(\d+)/g)) used.add(m[1]);
    for (const w of used) if (!['400', '600', '700'].includes(w)) problems.push(`fonts: the CSS uses weight ${w}, which has no self-hosted face`);

    if (!/^Good (morning|afternoon|evening)\. \S+, .+\d:\d\d/.test(text('greeting') || '')) problems.push(`shell: greeting reads "${text('greeting')}"`);

    // Manifest: relative start and scope (GitHub Pages sub-path), icons exist at their stated size.
    const href = doc.querySelector('link[rel="manifest"]')?.getAttribute('href');
    const manifest = JSON.parse(fs.readFileSync(path.join(root, href), 'utf8'));
    if (manifest.start_url !== './' || manifest.scope !== './') problems.push('manifest: start_url and scope must be "./"');
    if (manifest.display !== 'standalone' || !manifest.name || !manifest.short_name || manifest.short_name.length > 12) problems.push('manifest: needs name, a short_name of at most 12 characters, and display standalone');
    const sizes = new Set();
    for (const icon of manifest.icons || []) {
      const file = path.join(root, icon.src);
      if (!fs.existsSync(file)) { problems.push(`manifest: icon ${icon.src} does not exist`); continue; }
      if (icon.type === 'image/png') {
        const png = fs.readFileSync(file);
        const size = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
        if (size !== icon.sizes) problems.push(`manifest: ${icon.src} is ${size}, stated ${icon.sizes}`);
        sizes.add(`${icon.sizes}/${icon.purpose}`);
      }
    }
    for (const need of ['192x192/any', '512x512/any', '512x512/maskable']) if (!sizes.has(need)) problems.push(`manifest: no ${need} PNG icon`);
  } catch (err) {
    problems.push(`shell flow broke: ${err.message}`);
  }
  return problems;
}

// One HTML page as delivered: unique ids, resolving references, nothing remote.
function staticChecks(doc, root) {
  const failures = [];
  let checked = 0;
  // IDs unique
  const seen = new Map();
  for (const el of doc.querySelectorAll('[id]')) {
    checked++;
    seen.set(el.id, (seen.get(el.id) || 0) + 1);
  }
  for (const [id, n] of seen) if (n > 1) failures.push(`duplicate id "${id}" (${n} elements)`);

  // In-page references resolve
  for (const el of doc.querySelectorAll('[for], [aria-labelledby], [aria-describedby], [aria-controls]')) {
    for (const attr of ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls']) {
      for (const id of (el.getAttribute(attr) || '').split(/\s+/).filter(Boolean)) {
        checked++;
        if (!seen.has(id)) failures.push(`${attr}="${id}" points at a missing id`);
      }
    }
  }

  // File references resolve; scripts/styles/images must be local
  for (const [selector, attr] of REF_ATTRS) {
    for (const el of doc.querySelectorAll(selector)) {
      const ref = el.getAttribute(attr);
      checked++;
      if (ref.startsWith('#')) {
        if (ref.length > 1 && !seen.has(ref.slice(1))) failures.push(`link ${ref} points at a missing id`);
        continue;
      }
      if (/^(mailto:|tel:|data:)/.test(ref)) continue;
      if (/^([a-z]+:)?\/\//i.test(ref)) {
        if (el.tagName !== 'A') failures.push(`<${el.tagName.toLowerCase()}> loads from a remote host: ${ref}`);
        continue;
      }
      if (ref.startsWith('/')) {
        failures.push(`root-absolute path "${ref}" breaks under the GitHub Pages sub-path; use a relative path`);
        continue;
      }
      const file = path.join(root, ref.split(/[?#]/)[0]);
      if (!fs.existsSync(file)) failures.push(`${attr}="${ref}" does not exist`);
    }
  }
  return { checked, failures };
}

// Draft review page: every draft renders with its key and a hand-check that
// agrees; decisions are saved, exported, and dropped when the draft changes.
// Home: figures from the stored sets, a quick drill, and the way back to a running set.
function homeFlow(doc, handles) {
  const problems = [];
  const home = doc.getElementById('home');
  try {
    const { store } = handles.practice;
    const now = Date.now();
    if (daysPractised([{ at: now }, { at: now - 1000 }, { at: now - 9 * 86400000 }], now) < 1 || daysPractised([{ at: now - 9 * 86400000 }], now) !== 0) problems.push('home: days practised is wrong');
    if (daysUntil('2027-01-02', new Date(2026, 11, 30, 23, 0).getTime()) !== 3 || daysUntil('', now) !== null) problems.push('home: days to the exam are wrong');
    const later = new Date(now + 40 * 86400000); const pad = (n) => String(n).padStart(2, '0');
    const enter = (date) => { const input = home.querySelector('#exam-date'); input.value = date; input.dispatchEvent(new doc.defaultView.Event('change')); };
    enter(`${later.getFullYear()}-${pad(later.getMonth() + 1)}-${pad(later.getDate())}`);
    if (home.querySelector('.home-days strong')?.textContent !== '40' || !doc.defaultView.localStorage.getItem(EXAM_KEY)) problems.push('home: the exam date is not shown or not kept');
    enter('');
    if (doc.defaultView.localStorage.getItem(EXAM_KEY) !== null || !/When is your exam/.test(home.textContent)) problems.push('home: the exam date cannot be cleared');
    if (!home.querySelector('.home-beam svg [data-drag]') || !/live figure/i.test(home.querySelector('.home-beam h2')?.textContent) || !home.querySelector('.home-beam .verdict-text')?.textContent) problems.push('home: no labelled beam to play with');
    store.clearHistory(); handles.views.show('home');
    if (home.querySelector('.stat') || !/quick drill/.test(home.textContent)) problems.push('home: with no sets it should invite a first drill');
    store.saveResult({ at: now, subject: 'HGE', drill: 'quick', mode: 'practice', correct: 1, total: 4, seconds: 60, topics: { 'hge.hydrostatics': { name: 'Hydrostatics', correct: 1, total: 4 } } });
    handles.views.show('home');
    const stats = [...home.querySelectorAll('.stat dd')].map((d) => d.textContent);
    if (stats[0] !== '25%' || stats[1] !== '1' || stats[3] !== '1 / 7') problems.push(`home: figures read ${stats.join(', ')}`);
    if (!/Review Hydrostatics/.test(home.querySelector('.home-next').textContent)) problems.push('home: should say what to study next');
    for (const a of home.querySelectorAll('[data-go]')) if (!doc.getElementById(a.getAttribute('href').slice(1))) problems.push(`home: ${a.getAttribute('href')} leads nowhere`);
    home.querySelector('[data-start="MSTE"]').click();
    const s = handles.practice.getState();
    if (handles.views.current !== 'test' || s.view !== 'question' || s.subject !== 'MSTE') problems.push('home: Start MSTE did not start a drill');
    handles.views.show('home');
    if (!/MSTE set is still running/.test(home.textContent)) problems.push('home: should point back to the running set');
    if (/NaN|undefined/.test(home.textContent)) problems.push('home: did not render cleanly');
    home.querySelector('[data-role="home-continue"]').click();
    if (handles.views.current !== 'test' || handles.practice.getState().set !== s.set) problems.push('home: Back to the set lost the set');
    // The answer sheet has a row for each item, and a checked answer is marked on it.
    const practice = doc.getElementById('practice'); const rows = () => [...practice.querySelectorAll('.item-nav-btn')];
    if (rows().length !== s.set.questions.length || rows().some((r) => r.querySelectorAll('.bubble').length !== 4)) problems.push('answer sheet: rows or circles are missing');
    const pickOne = practice.querySelector('input[name="practice-choice"]'); pickOne.checked = true; pickOne.dispatchEvent(new doc.defaultView.Event('change'));
    practice.querySelector('[data-role="check"]').click();
    if (rows()[0].querySelectorAll('.is-right, .is-wrong').length !== 1) problems.push('answer sheet: a checked answer is not marked');
  } catch (err) { problems.push(`home flow: ${err.message}`); }
  return problems;
}

// Live Figures: every one at every corner of its sliders, and every handle
// sits where a drag to that spot gives back the same values.
function liveFlow(doc, handles) {
  const problems = [];
  const root = doc.getElementById('live');
  const live = handles.live;
  const extra = Object.keys(LIVE_CONTEXT).filter((id) => !LIVE_FIGURES.some((d) => d.id === id));
  if (extra.length) problems.push(`live: context for figures that do not exist: ${extra.join(', ')}`);
  const strays = Object.keys(LIVE_VERDICTS).filter((id) => !LIVE_FIGURES.some((d) => d.id === id));
  if (strays.length) problems.push(`live: verdicts for figures that do not exist: ${strays.join(', ')}`);
  const topics = new Set(BANK.map((t) => `${t.subject} ${t.topic_id}`));
  for (const def of LIVE_FIGURES) {
    try {
      root.querySelector(`[data-live="${def.id}"]`).click();
      if (def.subject === 'Plumbing' ? def.topic !== null || root.querySelector('[data-role="live-practise"]') : !topics.has(`${def.subject} ${def.topic}`)) problems.push(`live ${def.id}: topic ${def.topic} is not in the bank`);
      if (JSON.stringify(settle(def, def.start)) !== JSON.stringify(def.start)) problems.push(`live ${def.id}: the first values are not on the sliders`);
      const keys = Object.keys(def.vars);
      let sets = [{}];
      for (const k of keys) { const { min, max } = def.vars[k]; sets = sets.flatMap((s) => [min, min + 0.37 * (max - min), max].map((x) => ({ ...s, [k]: x }))); }
      for (const raw of sets) {
        const v = settle(def, raw); const r = def.solve(v);
        if (JSON.stringify(settle(def, v)) !== JSON.stringify(v)) { problems.push(`live ${def.id}: ${JSON.stringify(v)} is not on the sliders`); break; }
        const all = `${def.figure(v, r)} ${def.stats(v, r).flat().join(' ')} ${def.look(v, r)}`;
        // What it means in the real world: a known level, a headline that fits a phone and a whole sentence, at any values.
        const [level, head, note] = LIVE_VERDICTS[def.id](v, def.solve(v));
        if (!LEVELS[level] || !head || head.length > 52 || note.length < 25 || note.length > 240 || !/[.?!]$/.test(note) || /NaN|undefined|Infinity|\bnull\b|\[object|<|&/.test(head + note)) { problems.push(`live ${def.id}: verdict "${level} | ${head} | ${note}" at ${JSON.stringify(v)}`); break; }
        if (/NaN|undefined|Infinity/.test(all)) { problems.push(`live ${def.id}: broken at ${JSON.stringify(v)}`); break; }
        const box = doc.createElement('div'); box.innerHTML = def.figure(v, r);
        const names = [...box.querySelectorAll('[data-drag]')].map((g) => g.dataset.drag);
        if (names.sort().join() !== Object.keys(def.drag).sort().join()) { problems.push(`live ${def.id}: handles ${names.join()} do not match`); break; }
        for (const g of box.querySelectorAll('[data-drag]')) {
          const c = g.querySelector('.fig-handle');
          const back = settle(def, { ...v, ...def.drag[g.dataset.drag](Number(c.getAttribute('cx')), Number(c.getAttribute('cy')), v, r) });
          const off = keys.find((k) => Math.abs(back[k] - v[k]) > def.vars[k].step * 1.01 && !(def.id === 'mohr' && (r.R === 0 || Math.abs(Math.abs(back[k] - v[k]) - 180) <= 1)));
          if (off) { problems.push(`live ${def.id}: dragging ${g.dataset.drag} at ${JSON.stringify(v)} gives ${off} = ${back[off]}`); break; }
        }
      }
      const context = LIVE_CONTEXT[def.id];
      if (!context || context.seen.length < 40 || !context.rules.length) problems.push(`live ${def.id}: no note on where it is met, or no formula`);
      if (/<(?!\/?(sub|sup)>)|&(?!amp;|gt;)/.test(def.look(def.start, def.solve(def.start)))) problems.push(`live ${def.id}: markup in the note`);
      // The challenge can be met from its own answer, and the prediction is right about what follows.
      for (let i = 0; i < 6; i++) {
        root.querySelector('[data-role="challenge-new"]').click(); const c = live.getChallenge();
        if (!c || !meets(numbersOf(def, c.answer)[c.stat], c.target)) { problems.push(`live ${def.id}: a challenge that cannot be met`); break; }
        if (c.done) { problems.push(`live ${def.id}: a challenge that is already met`); break; }
        root.querySelector('[data-role="predict-new"]')?.click(); const g = live.getGuess();
        if (!g) { problems.push(`live ${def.id}: no prediction`); break; }
        const [was, then] = [live.getVars(), g.after].map((x) => Math.abs(numbersOf(def, x)[g.stat]));
        if ((then > was ? 'more' : then < was ? 'less' : 'same') !== g.answer) { problems.push(`live ${def.id}: a wrong prediction about ${g.label}`); break; }
      }
      const c = live.getChallenge(); live.change(c.answer);
      if (!live.solved.has(def.id) || !root.querySelector('.lab-meter.is-done')) problems.push(`live ${def.id}: meeting the challenge is not marked`);
      root.querySelector('[data-role="live-reset"]').click();
      root.querySelector(`[data-guess="${live.getGuess().answer}"]`).click();
      if (!/^Right/.test(root.querySelector('[data-role="predict-now"]').textContent)) problems.push(`live ${def.id}: the right prediction is not accepted`);
      root.querySelector('[data-role="live-reset"]').click();
      if (!root.querySelector('.live-chart polyline')) problems.push(`live ${def.id}: the chart is empty`);
      const key = keys[0]; const slider = root.querySelector(`#live-${key}`); const before = root.querySelector('.live-stats').textContent + root.querySelector('[data-role="figure"] svg').outerHTML;
      slider.value = String(def.vars[key].max); slider.dispatchEvent(new doc.defaultView.Event('input'));
      if (before === root.querySelector('.live-stats').textContent + root.querySelector('[data-role="figure"] svg').outerHTML) problems.push(`live ${def.id}: the first slider changes nothing`);
      root.querySelector('[data-role="live-reset"]').click();
      if (JSON.stringify(live.getVars()) !== JSON.stringify(def.start)) problems.push(`live ${def.id}: reset does not bring back the first values`);
    } catch (err) { problems.push(`live ${def.id}: ${err.message}`); }
  }
  // Plumbing sits right after HGE and shows its own figures. Its water moves, and can be stopped.
  root.querySelector('[data-role="live-all"]').click();
  const tabs = [...root.querySelectorAll('[data-live-subject]')]; if (tabs.map((b) => b.dataset.liveSubject).join() !== 'PSAD,MSTE,HGE,Plumbing') problems.push('live: the subjects are not PSAD, MSTE, HGE, Plumbing');
  // The page is sorted: every figure once, under its own subject, and a topic button shows the figures of that topic only.
  for (const [subject, topics] of Object.entries(LIVE_GROUPS)) {
    const want = LIVE_FIGURES.filter((d) => d.subject === subject).map((d) => d.id).sort().join(); const have = topics.flatMap((t) => t.ids).sort().join();
    if (want !== have) problems.push(`live: the topics of ${subject} do not hold each of its figures once`);
    tabs.find((b) => b.dataset.liveSubject === subject).click();
    for (const t of topics) { root.querySelector(`[data-topics-of="${subject}"] [data-live-topic="${t.name}"]`).click(); const now = [...root.querySelectorAll('.live-card:not([hidden])')].map((b) => b.dataset.live).join(); if (now !== t.ids.join()) problems.push(`live: the topic ${t.name} shows ${now}`); }
    [...root.querySelectorAll(`[data-topics-of="${subject}"] button`)].at(-1).click();
    if (root.querySelectorAll('.live-card:not([hidden])').length !== want.split(',').length) problems.push(`live: All topics does not show all of ${subject}`);
    root.querySelector(`[data-topics-of="${subject}"] button`).click();
  }
  live.show('twist'); if (!/Mechanics of materials/.test(root.querySelector('.live-path').textContent)) problems.push('live: a figure does not say where it belongs');
  root.querySelector('[data-role="live-all"]').click(); if (root.querySelector('[data-topics-of="PSAD"] [aria-pressed="true"]').dataset.liveTopic !== 'Mechanics of materials') problems.push('live: the way back does not open the topic of the figure');
  tabs[3].click(); const cards = [...root.querySelectorAll('.live-card:not([hidden])')];
  if (!cards.length || cards.some((b) => LIVE_FIGURES.find((d) => d.id === b.dataset.live).subject !== 'Plumbing')) problems.push('live: the Plumbing tab does not show the plumbing figures');
  cards[0].click(); const halt = root.querySelector('[data-role="live-pause"]'); if (halt.hidden || !root.querySelector('.fig-flow')) problems.push('live: no moving water in Plumbing');
  halt.click(); if (!root.querySelector('[data-role="figure"].is-paused')) problems.push('live: the water cannot be stopped'); halt.click();
  // The gallery says that the mark is the visitor's own progress, with the right count.
  root.querySelector('[data-role="live-all"]').click();
  const score = root.querySelector('[data-role="live-score"]').textContent;
  if (!score.includes(`${live.solved.size} of ${LIVE_FIGURES.length}`) || !/does not mean that the figure is verified/.test(score)) problems.push(`live: the note on the solved mark reads "${score}"`);
  if (root.querySelectorAll('.live-card.is-solved').length !== live.solved.size) problems.push('live: the solved marks do not match the challenges solved');
  return problems.slice(0, 12);
}

async function reviewFlow(root) {
  const dom = new JSDOM(fs.readFileSync(path.join(root, 'review.html'), 'utf8'), { url: 'https://localhost/review.html' });
  const doc = dom.window.document;
  const win = dom.window;
  const { checked, failures: problems } = staticChecks(doc, root);
  try {
    if (!/noindex/.test(doc.querySelector('meta[name="robots"]')?.content || '')) problems.push('review: the page must be noindex');
    if (/review\.html/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8'))) problems.push('review: the app must not link to the review page');
    const load = (file) => import(pathToFileURL(path.join(root, file)).href);
    const { bootReview } = await load('js/review-main.js');
    const { TEMPLATES } = await load('js/engine/bank.js');
    const { createReviewStore, fingerprint } = await load('js/engine/review.js');
    const drafts = TEMPLATES.filter((t) => t.status === 'draft');
    const { review, store } = bootReview(doc);
    const el = doc.getElementById('review');
    if (drafts.length === 0) return { checked, failures: problems }; // nothing left to review
    const $ = (sel) => el.querySelector(sel);
    const click = (role) => { const b = $(`[data-role="${role}"]`); if (!b) throw new Error(`no ${role} button`); b.click(); };
    const pick = (id) => { const s = $('#review-draft'); s.value = id; s.dispatchEvent(new win.Event('change')); };
    const note = (text) => { const n = $('#review-note'); n.value = text; n.dispatchEvent(new win.Event('input')); };
    if ($('#review-draft').options.length !== drafts.length) problems.push(`review: lists ${$('#review-draft').options.length} drafts, the bank has ${drafts.length}`);

    for (const t of drafts) {
      pick(t.id);
      if (review.getCurrent() !== t) { problems.push(`review: could not open ${t.id}`); continue; }
      if (/NaN|undefined|\[object/.test(el.textContent)) problems.push(`review: ${t.id} did not render cleanly`);
      if (el.querySelectorAll('.choice.is-correct').length !== t.items.length) problems.push(`review: ${t.id} should mark one key per item`);
      const rows = [...el.querySelectorAll('[data-role="hand-check"] tbody tr')];
      if (rows.length !== t.items.length || rows.some((r) => !r.textContent.includes('✓'))) problems.push(`review: ${t.id} hand-check does not agree`);
    }
    click('new');
    if (!$('[data-role="reference"]')) problems.push('review: no way back to the hand-solved values');

    // Approve moves on; Needs fix stays for the note; both are exported.
    const [first, second] = drafts;
    pick(first.id);
    click('approve');
    if (drafts.length > 1) {
      if (review.getCurrent() !== second) problems.push('review: Approve should open the next undecided draft');
      note('check <b>units</b>');
      click('fix');
      if (review.getCurrent() !== second || $('#review-note').value !== 'check <b>units</b>') problems.push('review: Needs fix should stay on the draft and keep the note');
      const out = JSON.parse(review.exportText());
      const got = out.decisions.map((d) => `${d.id}:${d.decision}:${d.note}`).join('|');
      if (got !== `${first.id}:approve:|${second.id}:fix:check <b>units</b>`) problems.push(`review: export holds "${got}"`);
      if (out.not_reviewed.length !== drafts.length - 2) problems.push('review: export should list the drafts not reviewed yet');
      const again = createReviewStore(win.localStorage, TEMPLATES, 'x').counts();
      if (again.approve !== 1 || again.fix !== 1) problems.push('review: decisions were not saved in the browser');
    }
    const edited = { ...first, stem: `${first.stem} Edited.` };
    const later = createReviewStore(win.localStorage, [edited], 'x').get(first.id);
    if (later.decision !== null || !later.stale) problems.push('review: a decision must not carry over to a changed draft');
    // A figure added later keeps the decision and asks for a look at the drawing.
    const drawn = { ...first, figure: () => '<svg>new</svg>' };
    const seenBefore = createReviewStore(win.localStorage, [drawn], 'x');
    if (seenBefore.get(first.id).decision !== 'approve' || !seenBefore.get(first.id).newFigure) problems.push('review: a new figure should keep the decision and be flagged');
    if (seenBefore.exportData(0).decisions[0]?.new_figure_not_seen !== true) problems.push('review: the export should say the new figure was not seen');
    // Decisions saved by v0.0.18 have no figure field.
    const old = JSON.stringify({ version: 1, entries: { [first.id]: { decision: 'approve', note: '', fingerprint: fingerprint(first) } } });
    const carried = createReviewStore({ getItem: () => old, setItem() {} }, TEMPLATES, 'x').get(first.id);
    if (carried.decision !== 'approve' || carried.newFigure !== !!first.figure) problems.push('review: a decision saved by v0.0.18 was not carried over');
    if (store.counts().total !== drafts.length) problems.push('review: the counter total is wrong');

    // Clipboard refused (jsdom has none): the text is offered to copy by hand.
    click('copy');
    await new Promise((r) => setTimeout(r, 0));
    if (JSON.parse($('#review-text')?.value || '{}').decisions?.length !== Math.min(2, drafts.length)) problems.push('review: no text to copy by hand when the clipboard is refused');
  } catch (err) {
    problems.push(`review flow broke: ${err.message}`);
  }
  return { checked: checked + 1, failures: problems };
}

// While the problems are on their way: the screens work, a pressed Start waits
// and then begins, and a failed download is told.
async function waitingFlow(root, practiceOn) {
  const failures = [];
  const practice = practiceOn(new JSDOM('<div></div>').window.document.querySelector('div'));
  const { problemsFollow, whenProblems } = await import(pathToFileURL(path.join(root, 'js/engine/problems.js')).href);
  let arrive; let lose; const heard = [];
  const on = { onWait: (waits) => heard.push(waits), onFail: () => heard.push('failed') };
  const here = problemsFollow(() => new Promise((resolve) => { arrive = resolve; }), on);
  practice.startQuick('MSTE');
  if (practice.status().running) failures.push('waiting: a set began before its problems were here');
  arrive(); await here;
  if (practice.status().running?.subject !== 'MSTE') failures.push('waiting: the set did not begin when the problems came');
  if (heard.join() !== 'true,false') failures.push(`waiting: the notes were ${heard}`);
  heard.length = 0;
  const gone = problemsFollow(() => new Promise((_, reject) => { lose = reject; }), on);
  let ran = false; whenProblems(() => { ran = true; });
  lose(new Error('offline')); await gone;
  if (ran || heard.join() !== 'true,failed') failures.push(`waiting: a failed download gave ${heard}`);
  await problemsFollow(() => Promise.resolve(), on); // whole again, for the checks after this
  return failures;
}

export async function run(root) {
  const failures = [];
  let checked = 0;

  const htmlPath = path.join(root, 'index.html');
  if (!fs.existsSync(htmlPath)) return { checked, failures: ['index.html is missing'] };
  const dom = new JSDOM(fs.readFileSync(htmlPath, 'utf8'), { url: 'https://localhost/' });
  const doc = dom.window.document;

  const page = staticChecks(doc, root);
  checked += page.checked;
  failures.push(...page.failures);

  // Boot the app against this document; no console errors or warnings allowed
  const captured = [];
  const original = { error: console.error, warn: console.warn };
  console.error = (...args) => captured.push(`console.error: ${args.join(' ')}`);
  console.warn = (...args) => captured.push(`console.warn: ${args.join(' ')}`);
  try {
    const main = await import(pathToFileURL(path.join(root, 'js/main.js')).href);
    checked++;
    if (typeof main.boot !== 'function') {
      failures.push('js/main.js must export boot(document)');
    } else {
      const handles = main.boot(doc);
      if (doc.documentElement.dataset.ready !== 'true') failures.push('boot() did not mark the document ready');
      // Mounted components add markup; IDs must still be unique and labels resolve.
      const after = new Map();
      for (const el of doc.querySelectorAll('[id]')) after.set(el.id, (after.get(el.id) || 0) + 1);
      for (const [id, n] of after) { checked++; if (n > 1) failures.push(`after boot: duplicate id "${id}" (${n} elements)`); }
      for (const el of doc.querySelectorAll('label[for], output[for]')) {
        checked++;
        if (!after.has(el.getAttribute('for'))) failures.push(`after boot: for="${el.getAttribute('for')}" points at a missing id`);
      }
      // What visitors download must be made from the sources as they are now.
      const made = await bundle(root);
      for (const file of BUNDLES) if (!fs.existsSync(path.join(root, file)) || fs.readFileSync(path.join(root, file), 'utf8') !== made[file]) failures.push(`${file} is out of date: run "npm run offline-list"`);
      // A newer stored version is offered, the running one is not.
      let hear; const pretend = { document: doc, navigator: { serviceWorker: { addEventListener: (type, f) => { hear = f; }, register: () => Promise.resolve() } } };
      main.keepOffline(pretend); hear({ data: { version: doc.getElementById('app-version').textContent.slice(1) } });
      if (!doc.getElementById('app-update').hidden) failures.push('update: the running version is offered as new');
      hear({ data: { version: '99.0.0' } });
      if (doc.getElementById('app-update').hidden || !doc.getElementById('app-version').hidden) failures.push('update: a new version is not offered');
      doc.getElementById('app-update').hidden = true; doc.getElementById('app-version').hidden = false;
      // Offline copy: sw.js must list this version's files, and each must exist.
      if (fs.readFileSync(path.join(root, 'sw.js'), 'utf8') !== offlineScript(root, made)) failures.push('sw.js is out of date: run "npm run offline-list"');
      const offline = offlineFiles(root);
      if (offline.length < 15) failures.push(`sw.js lists only ${offline.length} files`);
      for (const f of offline) if (!fs.existsSync(path.join(root, f))) failures.push(`sw.js lists ${f}, which does not exist`);
      const { mountPractice } = await import(pathToFileURL(path.join(root, 'js/ui/practice.js')).href);
      const { TEMPLATES } = await import(pathToFileURL(path.join(root, 'js/engine/bank.js')).href);
      const remount = (el) => mountPractice(el, { templates: TEMPLATES, store: handles.practice.store, win: doc.defaultView });
      failures.push(...practiceFlow(doc, handles && handles.practice, remount));
      checked++;
      failures.push(...termsFlow(doc, handles));
      checked++;
      failures.push(...lecturesFlow(doc, handles));
      checked++;
      failures.push(...calculatorFlow(doc, handles));
      checked += LIVE_FIGURES.length;
      failures.push(...liveFlow(doc, handles));
      checked++;
      failures.push(...progressFlow(doc, handles));
      checked++;
      failures.push(...shellFlow(doc, handles, root));
      checked++;
      failures.push(...homeFlow(doc, handles));
      checked++;
      const reviewed = await reviewFlow(root);
      failures.push(...reviewed.failures);
      checked += reviewed.checked;

      failures.push(...await waitingFlow(root, remount));
      checked++;

      const { APP_VERSION } = await import(pathToFileURL(path.join(root, 'js/version.js')).href);
      const shown = doc.getElementById('app-version')?.textContent;
      checked++;
      if (shown !== `v${APP_VERSION}`) failures.push(`version badge shows "${shown}", expected "v${APP_VERSION}"`);
      const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
      checked++;
      if (pkg.version !== APP_VERSION) failures.push(`package.json version ${pkg.version} != APP_VERSION ${APP_VERSION}`);
    }
  } catch (err) {
    failures.push(`app failed to boot: ${err.stack || err}`);
  } finally {
    console.error = original.error;
    console.warn = original.warn;
  }
  failures.push(...captured);

  return { checked, failures };
}
