(() => {
  const modules = window.databaseModules;
  const banks = window.databaseRevisedBanks;
  const definitionBanks = window.databaseDefinitionBanks;
  const originalBanks = window.databaseBanks;
  const combined = modules.flatMap((_, index) => banks[index + 1]);
  const definitionCombined = modules.flatMap((_, index) => definitionBanks[index + 1]);
  const originalCombined = modules.flatMap((_, index) => originalBanks[index + 1]);
  const exams = modules.map(([title, detail], index) => ({
    id: index + 1, title: 'Module ' + (index + 1) + ' · ' + title, subtitle: 'Module ' + (index + 1),
    detail, size: banks[index + 1].length
  }));
  exams.push({ id: 12, title: 'Comprehensive Review', subtitle: 'Modules 1–11',
    detail: 'Practice all 11 modules in Training or take a timed test. See your score by module after submitting.', size: combined.length, final: true });
  const engine = window.practiceEngine;
  const main = document.querySelector('#main');
  const modal = document.querySelector('#confirmation');
  const announcement = document.querySelector('#announcement');
  const header = document.querySelector('#header-context');
  const themeSelect = document.querySelector('#theme-select');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = 'database-module-practice.v1';
  const themeKey = 'database-module-theme';
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const labels = {
    training: 'Training', testing: 'Testing', 'shuffled-training': 'Shuffled Training',
    correct: 'Correct', incorrect: 'Incorrect', unanswered: 'Unanswered'
  };
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let saveAvailable = true;
  let state = load();
  let view;
  let mode = 'training';
  let count = 100;
  let customSize = false;
  const setupChoices = new Map();
  let resultFilter = 'review';
  let historySort = 'newest';
  let themePreference;

  function rememberResult(saved, attempt) {
    if (!attempt.submitted) return;
    attempt.resultId ??= `${attempt.examId}-${attempt.submitted}`;
    saved.history[attempt.resultId] ??= attempt;
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.attempts && saved?.testingOrders) {
        saved.history ??= {};
        for (const attempt of Object.values(saved.attempts)) rememberResult(saved, attempt);
        return saved;
      }
    } catch (error) {
      if (!(error instanceof SyntaxError)) saveAvailable = false;
    }
    return { attempts: {}, testingOrders: {}, history: {} };
  }

  function persist(attempt) {
    attempt.updated = Date.now();
    rememberResult(state, attempt);
    try {
      const stored = load();
      const next = {
        attempts: { ...stored.attempts, [attempt.examId]: attempt },
        testingOrders: { ...stored.testingOrders },
        history: { ...state.history, ...stored.history }
      };
      if (state.testingOrders[attempt.examId]) next.testingOrders[attempt.examId] = state.testingOrders[attempt.examId];
      localStorage.setItem(storageKey, JSON.stringify(next));
      state = next;
      saveAvailable = true;
    } catch {
      if (saveAvailable) announce('Progress is available in this tab. Browser storage is unavailable.');
      saveAvailable = false;
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function announce(message) {
    announcement.textContent = message;
  }

  function destination(screen, id, resultId) {
    return `#${screen}${id ? `/${id}` : ''}${resultId ? `/${resultId}` : ''}`;
  }

  function navigate(screen, id, resultId) {
    const hash = destination(screen, id, resultId);
    if (location.hash === hash) readRoute();
    else location.hash = hash;
  }

  function expire(attempt) {
    if (!attempt?.submitted && attempt?.mode === 'testing' && engine.remaining(attempt) === 0) {
      attempt.submitted = Date.now();
      attempt.expired = true;
      persist(attempt);
      return true;
    }
    return false;
  }

  function questionsFor(examId, attempt) {
    if (attempt && !attempt.definitionQuestions) return examId === 12 ? originalCombined : originalBanks[examId];
    if (attempt && !attempt.revisedChoices) return examId === 12 ? definitionCombined : definitionBanks[examId];
    return examId === 12 ? combined : banks[examId];
  }

  function readRoute() {
    if (location.hash === '#main') return;
    const [, name, idText, resultId] = /^#(exam|setup|take|results|reviewer)\/(\d+)(?:\/([\w-]+))?$/.exec(location.hash) ?? [];
    const exam = exams.find(item => item.id === Number(idText));
    for (const saved of Object.values(state.attempts)) expire(saved);
    let screen = exam ? name : location.hash === '#history' ? 'history' : 'home';
    let attempt = state.attempts[exam?.id];
    if (screen === 'results' && resultId) {
      const archived = state.history[resultId];
      attempt = archived?.examId === exam.id ? archived : undefined;
    }
    if ((screen === 'take' || screen === 'results') && !attempt) screen = 'exam';
    if (screen === 'take' && attempt.submitted) screen = 'results';
    if (screen === 'results' && !attempt.submitted) screen = 'take';
    if (view?.screen !== screen || view?.exam !== exam || view?.attempt !== attempt) {
      if (screen === 'setup') {
        const choices = setupChoices.get(exam.id);
        mode = choices?.mode ?? (exam.final ? 'testing' : 'training');
        count = choices?.count ?? 100;
        customSize = choices?.customSize ?? false;
      }
      if (screen === 'reviewer' && exam.final) screen = 'exam';
      if (screen === 'results') resultFilter = 'review';
    }
    const questions = questionsFor(exam?.id, attempt);
    view = { screen, exam, questions, attempt };
    if (screen === 'take' && engine.restoreRetries(attempt, questions)) persist(attempt);
    if (modal.open) modal.close();
    render(true);
  }

  function backLink(text, hash = '#home') {
    return `<a class="back-link" href="${hash}">${text}</a>`;
  }

  function storageNotice() {
    return saveAvailable ? '' : '<p class="notice">Browser storage is unavailable. Keep this tab open to retain progress.</p>';
  }

  function timestamp(value) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(value);
  }

  function applyTheme() {
    const saved = themePreference === 'dark' ? 'midnight' : themePreference;
    const theme = ['light', 'charcoal', 'midnight'].includes(saved) ? saved : systemTheme.matches ? 'charcoal' : 'light';
    document.documentElement.dataset.theme = theme;
    themeSelect.value = theme;
    themeColor.content = theme === 'charcoal' ? '#101010' : '#142b34';
  }

  function renderHome() {
    const rows = exams.map(exam => {
      const saved = state.attempts[exam.id];
      const questionCount = exam.final ? '50, 100, or 200 questions' : `${exam.size} questions in pool`;
      const status = saved ? `<span class="status-tag">${saved.submitted ? 'Completed' : 'In progress'}</span>` : '';
      return `<article class="exam-row">
        <span class="exam-number" aria-hidden="true">${exam.id}</span>
        <div class="exam-info">
          <h3>${exam.title}</h3>
          <p>${exam.subtitle}</p>
        </div>
        <div class="exam-meta"><span>${questionCount}</span>${status}</div>
        <a class="button secondary exam-action" aria-label="Open ${exam.title}" href="#exam/${exam.id}">${saved ? 'Open exam' : 'Start'}</a>
      </article>`;
    }).join('');
    main.innerHTML = `<section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <h1 id="page-title">Information Management Practice Test</h1>
        <p class="small"><strong>Original practice questions based on the course modules.</strong></p>
        <p>Review database design, Oracle SQL, and PL/SQL with 11 module quizzes and one cumulative test.</p>
        <p class="good-luck">GOOD LUCK SA ATING LAHAT</p>
      </div>
      <dl class="hero-modes">
        <div><dt>Training</dt><dd>Instant explanations and a results review</dd></div>
        <div><dt>Testing</dt><dd>Timed attempts with feedback after submission</dd></div>
        <div><dt>Shuffled Training</dt><dd>Untimed practice in random order</dd></div>
      </dl>
    </section>
    ${storageNotice()}
    <section class="exam-list" aria-labelledby="exam-list-title">
      <div class="list-heading"><h2 id="exam-list-title">Choose an exam</h2><a class="button secondary" href="#history">Results History</a></div>
      ${rows}
    </section>
    <div class="actions right">
      <p class="small muted" id="records-status" role="status"></p>
      <button class="secondary" type="button" data-action="clear-records">Clear Local Records</button>
    </div>`;
  }

  function renderExam() {
    const { exam, attempt } = view;
    const available = exam.final ? 'Training or Testing · 50, 100, or 200 questions'
      : `${exam.size} questions · Training, Shuffled Training, and Testing`;
    let saved = '';
    if (attempt && !attempt.submitted) {
      const progress = engine.progress(attempt);
      saved = `<article class="surface start-card">
        <div><h2>Saved attempt</h2><p>Last saved ${timestamp(attempt.updated)}</p></div>
        <dl class="quick-facts"><div><dt>Mode</dt><dd>${labels[attempt.mode]}</dd></div><div><dt>Progress</dt><dd>${progress.answered} / ${progress.total} answered</dd></div></dl>
        <a class="button primary" href="${destination('take', exam.id)}">Resume Test</a>
      </article>`;
    }
    main.innerHTML = `<div class="narrow">
      ${backLink('All exams')}
      <div class="page-intro"><p class="eyebrow">${exam.subtitle}</p><h1>${exam.title}</h1><p>${exam.detail}</p></div>
      ${storageNotice()}
      <div class="start-cards">
        <article class="surface start-card">
          <div><h2>New attempt</h2><p>${available}</p></div>
          <div class="actions">
            ${exam.final ? '' : `<a class="button secondary" href="#reviewer/${exam.id}">Keyword Review</a>`}
            <a class="button primary" href="#setup/${exam.id}">New Test</a>
          </div>
        </article>
        ${saved}
      </div>
      <section class="exam-history" aria-labelledby="exam-history-title">
        <div class="list-heading"><h2 id="exam-history-title">Results history</h2>${historySortControl()}</div>
        <div id="history-rows">${historyRows(exam)}</div>
      </section>
    </div>`;
  }

  function historySortControl() {
    const sorts = { newest: 'Newest first', oldest: 'Oldest first', highest: 'Highest score', lowest: 'Lowest score' };
    return `<div class="history-sort"><label for="history-sort">Sort by</label>
      <select id="history-sort">${Object.entries(sorts).map(([value, label]) => `<option value="${value}" ${value === historySort ? 'selected' : ''}>${label}</option>`).join('')}</select>
    </div>`;
  }

  function historyRows(exam) {
    const entries = Object.values(state.history).filter(attempt => !exam || attempt.examId === exam.id).map(attempt => ({
      attempt,
      result: engine.summarize(attempt, questionsFor(attempt.examId, attempt))
    }));
    entries.sort((a, b) => {
      const byDate = b.attempt.submitted - a.attempt.submitted;
      if (historySort === 'oldest') return -byDate;
      if (historySort === 'highest') return b.result.score - a.result.score || byDate;
      if (historySort === 'lowest') return a.result.score - b.result.score || byDate;
      return byDate;
    });
    return entries.map(({ attempt, result }) => {
      const name = exams.find(item => item.id === attempt.examId).title;
      const mode = labels[attempt.mode];
      const date = timestamp(attempt.submitted);
      return `<article class="surface history-row">
        <div class="history-entry"><h3>${exam ? mode : name}</h3>
          <p>${exam ? '' : `${mode} · `}<time datetime="${new Date(attempt.submitted).toISOString()}">${date}</time></p></div>
        <div class="history-score"><strong>${result.score}</strong> <span>/ 1,000</span><small>${result.correct} of ${result.items.length} correct</small></div>
        <a class="button secondary" aria-label="View result for ${escapeHtml(name)}, ${escapeHtml(date)}, score ${result.score}" href="${destination('results', attempt.examId, attempt.resultId)}">View Results</a>
      </article>`;
    }).join('') || '<p class="surface empty-result">No completed tests yet.</p>';
  }

  function renderHistory() {
    main.innerHTML = `<div class="narrow">
      ${backLink('All exams')}
      <div class="page-intro"><h1>Results history</h1></div>
      ${storageNotice()}
      <div class="list-heading history-controls">${historySortControl()}</div>
      <div id="history-rows">${historyRows()}</div>
    </div>`;
  }

  function setupFacts() {
    const { exam } = view;
    const validSize = validCount(exam, count);
    const description = {
      training: exam.final ? 'Practice questions from all 11 modules at your own pace. Check each answer for immediate feedback.'
        : 'Work through the module in order. Check each answer for immediate feedback.',
      'shuffled-training': 'Get feedback after each answer. Missed questions return once after about 10 more questions, or at the end of a shorter attempt.',
      testing: 'The timer starts with the attempt. Correct answers and explanations appear after submission.'
    }[mode];
    return `<p class="mode-description">${description}</p>
      <dl class="setup-facts">
        <div><dt>Questions</dt><dd>${validSize ? count : '—'}</dd></div>
        <div><dt>Time allowed</dt><dd>${mode === 'testing' ? (validSize ? `${count} min` : '—') : 'Unlimited'}</dd></div>
        <div><dt>Feedback</dt><dd>${mode === 'testing' ? 'After submission' : 'After each answer'}</dd></div>
      </dl>
      ${exam.final ? '<p class="small">All 11 modules are represented. Their questions are mixed throughout the exam.</p>' : ''}`;
  }

  function startLabel() {
    return mode === 'testing' ? 'Start Test' : 'Start Training';
  }

  function validCount(exam, value) {
    return exam.final ? [50, 100, 200].includes(value) : Number.isInteger(value) && value >= 1 && value <= exam.size;
  }

  function updateSetup() {
    setupChoices.set(view.exam.id, { mode, count, customSize });
    document.querySelector('#setup-facts').innerHTML = setupFacts();
    const start = document.querySelector('[data-action="start"]');
    start.textContent = startLabel();
    start.disabled = !validCount(view.exam, count);
  }

  function renderSetup() {
    const { exam } = view;
    const modes = exam.final ? ['training', 'testing'] : ['training', 'shuffled-training', 'testing'];
    const sizes = exam.final ? [50, 100, 200] : [...new Set([30, 50, 100, exam.size])].filter(size => size <= exam.size);
    const options = modes.map(value => `<option value="${value}" ${mode === value ? 'selected' : ''}>${labels[value]}</option>`).join('');
    const sizeOptions = sizes.map(size => `<option value="${size}" ${!customSize && count === size ? 'selected' : ''}>${size}${!exam.final && size === exam.size ? ' (full pool)' : ''}</option>`).join('');
    main.innerHTML = `<div class="narrow">
      ${backLink('Exam overview', destination('exam', exam.id))}
      <div class="page-intro"><p class="eyebrow">${exam.title}</p><h1>Test setup</h1><p>${exam.detail}</p></div>
      <section class="surface setup-panel" aria-label="Test settings">
        <div class="setup-fields">
          <label for="mode-select">Mode<select id="mode-select">${options}</select></label>
          <label for="size-select">Question count<select id="size-select">${sizeOptions}${exam.final ? '' : `<option value="custom" ${customSize ? 'selected' : ''}>Custom amount</option>`}</select></label>
          ${exam.final ? '' : `<label id="custom-size-wrap" for="custom-size" ${customSize ? '' : 'hidden'}>Custom question count<input id="custom-size" type="number" min="1" max="${exam.size}" step="1" value="${Number.isFinite(count) ? count : ''}" aria-describedby="custom-size-hint"><span class="small muted" id="custom-size-hint">Choose 1 to ${exam.size} questions.</span></label>`}
        </div>
        <div id="setup-facts">${setupFacts()}</div>
        <div class="actions right">${exam.final ? '' : `<a class="button secondary" href="#reviewer/${exam.id}">Keyword Review</a>`}<a class="button secondary" href="#exam/${exam.id}">Cancel</a><button class="primary" data-action="start" ${validCount(exam, count) ? '' : 'disabled'}>${startLabel()}</button></div>
      </section>
    </div>`;
  }

  function renderReviewer() {
    const { exam } = view;
    const terms = window.databaseReview[exam.id];
    main.innerHTML = `<div class="narrow">
      ${backLink('Exam overview', destination('exam', exam.id))}
      <div class="page-intro"><p class="eyebrow">${exam.title}</p><h1>Keyword review</h1></div>
      <section aria-labelledby="quick-review-title">
        <h2 class="review-section-title" id="quick-review-title">Quick review</h2>
        <dl class="surface keyword-notes">${keywordRows(terms)}</dl>
      </section>
      <section class="glossary" aria-labelledby="glossary-title">
        <h2 class="review-section-title" id="glossary-title">Module glossary</h2>
        <div class="glossary-controls">
          <label for="keyword-search">Find a term<input type="search" id="keyword-search" placeholder="Search terms or definitions"></label>
          <p class="small muted" role="status" id="keyword-count"></p>
        </div>
        <dl class="surface keyword-notes" id="glossary-items"></dl>
        <p class="surface empty-result" id="glossary-empty" hidden>No matching terms.</p>
      </section>
      <div class="actions right"><a class="button primary" href="#setup/${exam.id}">Test Setup</a></div>
    </div>`;
    filterGlossary('');
  }

  function keywordRows(terms) {
    return terms.map(([term, note]) => `<div><dt>${escapeHtml(term)}</dt><dd>${escapeHtml(note)}</dd></div>`).join('');
  }

  function filterGlossary(search) {
    const normalize = text => text.toLowerCase().replace(/[-–—]+/g, ' ');
    const words = normalize(search).trim().split(/\s+/).filter(Boolean);
    const terms = window.databaseGlossary[view.exam.id];
    const matches = terms.filter(term => words.every(word => normalize(term.join(' ')).includes(word)))
      .sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true }));
    const list = document.querySelector('#glossary-items');
    list.innerHTML = keywordRows(matches);
    list.hidden = !matches.length;
    document.querySelector('#glossary-empty').hidden = !!matches.length;
    document.querySelector('#keyword-count').textContent = `${matches.length} of ${terms.length} terms`;
  }

  function currentCard() {
    return view.attempt.cards[view.attempt.current];
  }

  function codeBlock(code) {
    return `<pre class="code-panel db-code"><code>${escapeHtml(code)}</code></pre>`;
  }

  function radioOptions(question, card) {
    return `<fieldset class="choices" ${card.checked ? 'disabled' : ''}>
      <legend class="sr-only">Select one answer</legend>
      ${card.order.map((choice, position) => {
        const selected = card.response[0] === choice;
        const correct = question.answer === choice;
        const status = card.checked ? correct ? 'graded-correct' : selected ? 'graded-incorrect' : '' : '';
        return `<label class="choice ${status}">
        <input type="radio" name="answer" value="${choice}" ${card.response[0] === choice ? 'checked' : ''}>
        <span class="choice-letter">${alphabet[position]}</span>
        <span class="choice-text">${escapeHtml(question.choices[choice])}${status ? `<span class="sr-only"> (${correct ? 'correct option' : 'incorrect option'})</span>` : ''}</span>
        <span class="choice-indicator" aria-hidden="true"></span>
      </label>`;
      }).join('')}
    </fieldset>`;
  }

  function answerText(question, values) {
    return values[0] == null ? '<span class="muted">Unanswered</span>' : escapeHtml(question.choices[values[0]]).replace(/\n/g, '<br>');
  }

  function expected(question) {
    return answerText(question, [question.answer]);
  }

  function trainingFeedback(question, card) {
    if (!card.checked) return '';
    const grade = engine.grade(question, card);
    const retryScheduled = grade === 'incorrect' && !card.retry && view.attempt.mode === 'shuffled-training';
    return `<section class="feedback ${grade}" id="answer-feedback" tabindex="-1" aria-label="Answer feedback">
      <h3>${grade === 'correct' ? 'Correct answer' : 'Incorrect answer'}</h3>
      ${grade === 'incorrect' ? `<p><strong>Correct answer</strong> ${expected(question)}</p>` : ''}
      <p>${escapeHtml(question.explanation)}</p>
      ${retryScheduled ? '<p>This question will return for a retry.</p>' : ''}
    </section>`;
  }

  function progressLabel(progress) {
    return `${progress.answered} of ${progress.total} answered`;
  }

  function formatClock(seconds) {
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function renderQuiz() {
    const { exam, attempt, questions } = view;
    const card = currentCard();
    const question = questions[card.questionIndex];
    const progress = engine.progress(attempt);
    const original = attempt.order.indexOf(card.questionIndex) + 1;
    const title = card.retry ? `Retry of Question ${original}` : `Question ${original} of ${progress.total}`;
    const training = attempt.mode !== 'testing';
    const content = `${question.code ? codeBlock(question.code) : ''}${radioOptions(question, card)}`;
    main.innerHTML = `<div class="quiz">
      <div class="quiz-top">
        <div><p class="eyebrow">${exam.title}</p><h1>${labels[attempt.mode]} attempt</h1></div>
        <div class="quiz-status">${training ? '<span class="mode-pill">Untimed</span>' : `<div class="clock" aria-label="Time remaining"><span>Time remaining</span><strong id="timer">${formatClock(engine.remaining(attempt))}</strong></div>`}
          <button class="secondary" data-action="overview">Question Overview</button></div>
      </div>
      ${storageNotice()}
      <div class="surface question-card">
        <div class="question-progress">
          <div><span id="progress-label">${progressLabel(progress)}</span>
          ${progress.pendingRetries ? `<span>${progress.pendingRetries} ${progress.pendingRetries === 1 ? 'retry' : 'retries'} pending</span>` : ''}</div>
          <progress id="exam-progress" aria-label="Answered questions" value="${progress.answered}" max="${progress.total}"></progress>
        </div>
        <div class="question-body">
          <div class="question-meta"><span>${title}</span><span>Multiple choice</span></div>
          <h2 tabindex="-1" id="question-title">${escapeHtml(question.prompt).replace(/\n/g, '<br>')}</h2>
          ${content}
          ${training ? trainingFeedback(question, card) : ''}
          ${training && !card.checked ? '<div class="check-row"><button class="primary" id="check-answer" data-action="check">Check Answer</button></div>' : ''}
        </div>
        <div class="quiz-controls">
          <button class="secondary" data-action="previous" ${attempt.current === 0 ? 'disabled' : ''}>Previous</button>
          <button class="text-button" id="reset-answer" data-action="reset">Reset</button>
          <button class="text-button mark" id="mark-answer" data-action="mark" aria-pressed="${card.marked}">${card.marked ? 'Marked for Review' : 'Mark for Review'}</button>
          <button class="text-button push" data-action="skip" ${card.checked ? 'disabled' : ''}>Skip</button>
          <button class="primary" data-action="next">${attempt.current === attempt.cards.length - 1 ? 'Finish' : 'Next'}</button>
        </div>
      </div>
      <div class="quiz-footer"><button class="text-button" data-action="submit">Submit Exam</button></div>
    </div>`;
    updateQuiz();
  }

  function updateQuiz() {
    const progress = engine.progress(view.attempt);
    const card = currentCard();
    document.querySelector('#progress-label').textContent = progressLabel(progress);
    document.querySelector('#exam-progress').value = progress.answered;
    document.querySelector('#reset-answer').disabled = card.checked || card.response.every(value => value === null);
    const check = document.querySelector('#check-answer');
    if (check) check.disabled = card.response.some(value => value === null);
  }

  function renderResults() {
    const { exam, questions, attempt } = view;
    const result = engine.summarize(attempt, questions);
    const items = resultFilter === 'review' ? result.items.filter(item => item.result !== 'correct') : result.items;
    const details = items.map(({ index, question, card, result: status, retry, retryResult }) => {
      const answerSummary = card.skipped ? '<span class="muted">Skipped</span>' : answerText(question, card.response);
      return `<article class="surface result-item"><div class="result-item-top"><span>Question ${index + 1}</span>
        <span class="status-tag ${status}">${card.skipped ? 'Skipped' : labels[status]}</span></div>
        <h3>${escapeHtml(question.prompt).replace(/\n/g, '<br>')}</h3>
        ${question.code ? codeBlock(question.code) : ''}
        <dl class="answer-summary"><div><dt>Your answer</dt><dd>${answerSummary}</dd></div>
        <div><dt>Correct answer</dt><dd>${expected(question)}</dd></div>
        ${retry ? `<div><dt>Retry</dt><dd>${retry.skipped ? 'Skipped' : labels[retryResult]}</dd></div>` : ''}
        </dl>
        <p>${escapeHtml(question.explanation)}</p></article>`;
    }).join('');
    main.innerHTML = `<div class="narrow results">
      <div class="result-links">${backLink('Exam overview', destination('exam', exam.id))}${backLink('All results', '#history')}</div>
      <div class="page-intro"><p class="eyebrow">${exam.title} · ${labels[attempt.mode]}</p><h1>Exam results</h1>
      <p>Completed ${timestamp(attempt.submitted)}</p>
      ${attempt.expired ? '<p>Time expired and your answers were submitted.</p>' : ''}</div>
      <section class="surface result-summary" aria-label="Score summary">
        <div class="score"><span>${attempt.mode === 'shuffled-training' ? 'First-pass score' : 'Score'}</span><strong>${result.score}<small> / 1,000</small></strong>
        </div>
        <dl class="result-stats">
          <div><dt>Correct</dt><dd class="text-correct">${result.correct}</dd></div>
          <div><dt>Incorrect</dt><dd class="text-incorrect">${result.incorrect}</dd></div>
          <div><dt>Unanswered</dt><dd>${result.unanswered}</dd></div>
          ${attempt.cards.some(card => card.retry) ? `<div><dt>Correct on retry</dt><dd class="text-correct">${result.recovered}</dd></div>` : ''}
        </dl>
      </section>
      ${exam.final ? domainResults(result.items) : ''}
      <div class="review-heading"><h2>Review answers</h2>
        <div class="filter-group" aria-label="Filter answers">
          <button class="secondary" data-action="filter" data-filter="review" aria-pressed="${resultFilter === 'review'}">Needs review</button>
          <button class="secondary" data-action="filter" data-filter="all" aria-pressed="${resultFilter === 'all'}">All answers</button>
        </div></div>
      ${details || '<p class="surface empty-result">All questions were answered correctly on the first pass.</p>'}
      <div class="actions right"><a href="#setup/${exam.id}" class="button primary">New Test</a></div>
    </div>`;
  }

  function domainResults(items) {
    const rows = modules.map(([name], group) => {
      const questions = items.filter(item => item.question.module === group + 1);
      const correct = questions.filter(item => item.result === 'correct').length;
      return `<li><span>${name}</span><strong>${correct} / ${questions.length} correct</strong></li>`;
    }).join('');
    return `<section class="surface domain-results"><h2>Performance by module</h2><ul>${rows}</ul></section>`;
  }

  function render(focus = false) {
    header.hidden = view.screen !== 'take';
    if (view.screen === 'home') renderHome();
    if (view.screen === 'history') renderHistory();
    if (view.screen === 'exam') renderExam();
    if (view.screen === 'setup') renderSetup();
    if (view.screen === 'reviewer') renderReviewer();
    if (view.screen === 'take') renderQuiz();
    if (view.screen === 'results') renderResults();
    if (focus) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }

  function dialog(title, content, controls) {
    modal.innerHTML = `<h2 id="confirmation-title">${title}</h2>${content}<div class="actions right">${controls}</div>`;
    if (!modal.open) modal.showModal();
  }

  function clearRecords() {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      document.querySelector('#records-status').textContent = 'Could not clear local records. Try again.';
      return;
    }
    state = load();
    renderHome();
    main.querySelector('[data-action="clear-records"]').focus({ preventScroll: true });
    document.querySelector('#records-status').textContent = 'Local records cleared.';
  }

  function openOverview(filter = 'all') {
    const { attempt } = view;
    const progress = engine.progress(attempt);
    const list = attempt.cards.map((card, index) => {
      const answered = card.response.every(value => value !== null);
      if (filter === 'marked' && !card.marked) return '';
      if (filter === 'unanswered' && answered) return '';
      const original = attempt.order.indexOf(card.questionIndex) + 1;
      const status = card.marked ? 'Marked' : card.skipped ? 'Skipped' : answered ? 'Answered' : 'Open';
      return `<button class="secondary overview-item" data-action="jump" data-index="${index}" ${index === attempt.current ? 'aria-current="step"' : ''}>
        <strong>${card.retry ? 'Retry Q' : 'Q'}${original}</strong><span>${status}</span></button>`;
    }).join('');
    const unanswered = `${progress.total - progress.answered} unanswered · `;
    const details = `${progressLabel(progress)} · ${unanswered}${progress.marked} marked for review${progress.pendingRetries ? ` · ${progress.pendingRetries} ${progress.pendingRetries === 1 ? 'retry' : 'retries'} pending` : ''}`;
    const filters = `<div class="filter-group" aria-label="Filter exam summary">
      ${[['all', 'All questions'], ['unanswered', 'Unanswered'], ['marked', 'Marked for review']].map(([value, label]) =>
        `<button class="secondary" data-action="summary-filter" data-filter="${value}" aria-pressed="${filter === value}">${label}</button>`).join('')}
    </div>`;
    dialog('Question overview', `<p>${details}</p>${filters}${list ? `<div class="overview-grid">${list}</div>` : '<p>No questions match this filter.</p>'}`,
      '<button class="secondary" data-action="close">Keep working</button><button class="primary" data-action="finish-from-summary">Submit Exam</button>');
  }

  function openSubmit() {
    const { attempt } = view;
    const progress = engine.progress(attempt);
    const incomplete = progress.total - progress.answered;
    const unanswered = incomplete ? `<p>${incomplete} ${incomplete === 1 ? 'question is' : 'questions are'} unanswered and will receive zero points.</p>` : '';
    const retries = progress.pendingRetries ? `<p>${progress.pendingRetries} ${progress.pendingRetries === 1 ? 'retry is' : 'retries are'} still pending.</p>` : '';
    dialog('Submit this exam?', `<p>${progressLabel(progress)}. Your answers will be graded and your results will open.</p>${unanswered}${retries}`,
      '<button class="secondary" data-action="close">Keep working</button><button class="primary" data-action="confirm-submit">Confirm Submission</button>');
  }

  function startAttempt() {
    const { exam, attempt: saved } = view;
    if (!validCount(exam, count)) return;
    const questions = questionsFor(exam.id);
    const previousOrder = mode === 'testing' ? state.testingOrders[exam.id] : saved?.order;
    const attempt = engine.create(exam, questions, mode, count, previousOrder);
    attempt.definitionQuestions = true;
    attempt.revisedChoices = true;
    attempt.resultId = `${exam.id}-${Array.from(crypto.getRandomValues(new Uint32Array(2))).join('-')}`;
    if (mode === 'testing') state.testingOrders[exam.id] = attempt.order;
    state.attempts[exam.id] = attempt;
    persist(attempt);
    navigate('take', exam.id);
  }

  function submitAttempt() {
    const { attempt } = view;
    if (attempt.submitted) return;
    attempt.submitted = Date.now();
    persist(attempt);
    navigate('results', attempt.examId, attempt.resultId);
  }

  function move(index) {
    const { attempt } = view;
    attempt.current = index;
    persist(attempt);
    renderQuiz();
    document.querySelector('#question-title').focus();
  }

  function setAnswer(slot, value) {
    const card = currentCard();
    if (card.checked) return;
    card.response[slot] = value;
    card.skipped = false;
    persist(view.attempt);
    updateQuiz();
  }

  function checkAnswer() {
    const grade = engine.check(view.attempt, view.questions);
    if (grade === 'unanswered') return;
    persist(view.attempt);
    renderQuiz();
    document.querySelector('#answer-feedback').focus();
  }

  function next(skip = false) {
    const { attempt } = view;
    const card = currentCard();
    if (skip) {
      card.response.fill(null);
      card.skipped = true;
      persist(attempt);
    } else if (attempt.mode !== 'testing' && !card.checked && card.response.every(value => value !== null)) {
      checkAnswer();
      return;
    }
    if (attempt.current < attempt.cards.length - 1) move(attempt.current + 1);
    else {
      if (skip) renderQuiz();
      openOverview();
    }
  }

  function syncClock() {
    const attempt = view?.attempt;
    if (view?.screen !== 'take' || attempt.mode !== 'testing') return false;
    if (expire(attempt) || attempt.submitted) {
      navigate('results', attempt.examId, attempt.resultId);
      return true;
    }
    const timer = document.querySelector('#timer');
    const seconds = engine.remaining(attempt);
    if (timer) {
      timer.textContent = formatClock(seconds);
      timer.classList.toggle('low-time', seconds <= 60);
    }
    return false;
  }

  main.addEventListener('click', event => {
    const control = event.target.closest('[data-action]');
    if (!control || syncClock()) return;
    switch (control.dataset.action) {
      case 'clear-records':
        dialog('Clear all local records?',
          '<p>This deletes all saved scores, answers, and in-progress attempts for every exam in this browser. You can’t undo it.</p>',
          '<button class="secondary" data-action="close">Cancel</button><button class="danger" data-action="confirm-clear-records">Clear Records</button>');
        break;
      case 'start':
        if (view.attempt && !view.attempt.submitted) {
          dialog('Replace saved attempt?', '<p>Starting a new test replaces this exam’s saved progress.</p>',
            '<button class="secondary" data-action="close">Cancel</button><button class="primary" data-action="replace">Start New Test</button>');
        } else startAttempt();
        break;
      case 'overview': openOverview(); break;
      case 'previous': move(view.attempt.current - 1); break;
      case 'next': next(); break;
      case 'skip': next(true); break;
      case 'submit': openSubmit(); break;
      case 'check': checkAnswer(); break;
      case 'reset':
        currentCard().response.fill(null);
        currentCard().skipped = false;
        persist(view.attempt);
        renderQuiz();
        document.querySelector('#question-title').focus({ preventScroll: true });
        announce('Answer reset.');
        break;
      case 'mark': {
        const card = currentCard();
        card.marked = !card.marked;
        control.setAttribute('aria-pressed', String(card.marked));
        control.textContent = card.marked ? 'Marked for Review' : 'Mark for Review';
        persist(view.attempt);
        break;
      }
      case 'filter':
        resultFilter = control.dataset.filter;
        renderResults();
        main.querySelector(`[data-filter="${resultFilter}"]`).focus();
        break;
    }
  });

  main.addEventListener('change', event => {
    const control = event.target;
    if (syncClock()) return;
    if (control.id === 'mode-select') {
      mode = control.value;
      updateSetup();
    } else if (control.id === 'size-select') {
      const custom = document.querySelector('#custom-size');
      customSize = control.value === 'custom';
      if (custom) document.querySelector('#custom-size-wrap').hidden = !customSize;
      count = customSize ? custom.valueAsNumber : Number(control.value);
      updateSetup();
    } else if (control.id === 'history-sort') {
      historySort = control.value;
      document.querySelector('#history-rows').innerHTML = historyRows(view.exam);
    } else if (control.name === 'answer') setAnswer(0, Number(control.value));
  });

  main.addEventListener('input', event => {
    if (event.target.id === 'keyword-search') {
      filterGlossary(event.target.value);
      return;
    }
    if (event.target.id !== 'custom-size') return;
    count = event.target.valueAsNumber;
    updateSetup();
  });

  modal.addEventListener('click', event => {
    const control = event.target.closest('[data-action]');
    if (!control || syncClock()) return;
    if (control.dataset.action === 'summary-filter') {
      openOverview(control.dataset.filter);
      modal.querySelector('[aria-pressed="true"]').focus();
      return;
    }
    if (control.dataset.action === 'finish-from-summary') {
      modal.close();
      openSubmit();
      return;
    }
    modal.close();
    if (control.dataset.action === 'confirm-clear-records') clearRecords();
    if (control.dataset.action === 'confirm-submit') submitAttempt();
    if (control.dataset.action === 'replace') startAttempt();
    if (control.dataset.action === 'jump') move(Number(control.dataset.index));
  });

  header.addEventListener('click', () => {
    if (syncClock()) return;
    persist(view.attempt);
    navigate('exam', view.exam.id);
  });

  try {
    themePreference = localStorage.getItem(themeKey);
  } catch {}
  applyTheme();
  themeSelect.addEventListener('change', () => {
    themePreference = themeSelect.value;
    applyTheme();
    try {
      localStorage.setItem(themeKey, themePreference);
    } catch {}
  });
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('hashchange', readRoute);
  window.addEventListener('storage', event => {
    if (event.storageArea !== localStorage) return;
    if (event.key === themeKey) {
      themePreference = event.newValue;
      applyTheme();
    } else if (event.key === storageKey && event.newValue === null) {
      state = load();
      navigate('home');
      announce('Local records were cleared in another tab.');
    } else if (event.key === storageKey) {
      state.history = load().history;
      const rows = document.querySelector('#history-rows');
      if (rows) rows.innerHTML = historyRows(view.exam);
    }
  });
  document.addEventListener('visibilitychange', syncClock);
  window.setInterval(syncClock, 500);
  readRoute();
})();
