window.practiceEngine = (() => {
  const passMark = 700;
  const retryGap = 10;
  const indices = length => Array.from({ length }, (_, index) => index);

  function shuffled(values) {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index--) {
      const next = Math.floor(Math.random() * (index + 1));
      [result[index], result[next]] = [result[next], result[index]];
    }
    return result;
  }

  function select(questions, count, previous = [], byModule = false) {
    const seen = new Set(previous);
    const groups = new Map();
    for (const index of shuffled(indices(questions.length))) {
      const key = byModule ? questions[index].module : questions[index].topic;
      if (!groups.has(key)) groups.set(key, { fresh: [], seen: [] });
      groups.get(key)[seen.has(index) ? 'seen' : 'fresh'].push(index);
    }
    const order = [];
    // Take one item from each group per round for broad coverage.
    // Module retakes exhaust unseen items before drawing a repeat.
    const pools = [...groups.values()];
    const slots = byModule ? ['balanced'] : ['fresh', 'seen'];
    for (const slot of slots) {
      while (order.length < count) {
        const available = pools.filter(pool => slot === 'balanced' ? pool.fresh.length || pool.seen.length : pool[slot].length);
        if (!available.length) break;
        for (const pool of shuffled(available)) {
          order.push((slot === 'balanced' ? (pool.fresh.length ? pool.fresh : pool.seen) : pool[slot]).pop());
          if (order.length === count) break;
        }
      }
    }
    return shuffled(order);
  }

  function create(exam, questions, mode, count, previous, now = Date.now()) {
    const orderedTraining = mode === 'training' && !exam.final;
    const order = orderedTraining ? indices(count) : select(questions, count, previous, exam.final);
    const cycle = shuffled([0, 1, 2, 3]);
    const positions = shuffled(order.map((_, index) => cycle[index % 4]));
    const cards = order.map((questionIndex, index) => {
      const question = questions[questionIndex];
      const options = shuffled(indices(question.choices.length));
      const from = options.indexOf(question.answer);
      const to = positions[index];
      [options[from], options[to]] = [options[to], options[from]];
      return { questionIndex, order: options, response: [null], checked: false, marked: false, skipped: false };
    });
    return {
      examId: exam.id, mode, order, cards, current: 0,
      deadline: mode === 'testing' ? now + count * 60000 : null,
      ...(mode === 'shuffled-training' ? { retryQueueReady: true } : {}),
      updated: now, submitted: null, expired: false
    };
  }

  function grade(question, card) {
    if (card.response[0] === null) return 'unanswered';
    return card.response[0] === question.answer ? 'correct' : 'incorrect';
  }

  function check(attempt, questions) {
    const card = attempt.cards[attempt.current];
    const result = grade(questions[card.questionIndex], card);
    if (attempt.mode === 'testing' || card.checked || result === 'unanswered') return result;
    card.checked = true;
    if (attempt.mode === 'shuffled-training' && result === 'incorrect' && !card.retry) {
      queueRetry(attempt, card, attempt.current);
    }
    return result;
  }

  function queueRetry(attempt, card, afterIndex) {
    const { cards } = attempt;
    if (cards.some(other => other.retry && other.questionIndex === card.questionIndex)) return;
    let insertAt = cards.indexOf(card) + 1;
    let intervening = 0;
    while (insertAt < cards.length && intervening < retryGap) {
      if (!cards[insertAt].retry) intervening++;
      insertAt++;
    }
    insertAt = Math.max(insertAt, afterIndex + 1);
    while (cards[insertAt]?.retry) insertAt++;
    cards.splice(insertAt, 0, {
      questionIndex: card.questionIndex, order: shuffled(card.order),
      response: [null], checked: false, marked: false, skipped: false, retry: true
    });
  }

  function restoreRetries(attempt, questions) {
    if (attempt.mode !== 'shuffled-training' || attempt.submitted || attempt.retryQueueReady) return false;
    const missed = attempt.cards.filter(card =>
      !card.retry && card.checked && grade(questions[card.questionIndex], card) === 'incorrect');
    for (const card of missed) queueRetry(attempt, card, attempt.current);
    attempt.retryQueueReady = true;
    return true;
  }

  function remaining(attempt, now = Date.now()) {
    return attempt.deadline === null ? null : Math.max(0, Math.ceil((attempt.deadline - now) / 1000));
  }

  function progress(attempt) {
    const originals = attempt.cards.filter(card => !card.retry);
    return {
      total: originals.length, answered: originals.filter(card => card.response[0] !== null).length,
      marked: attempt.cards.filter(card => card.marked).length,
      pendingRetries: attempt.cards.filter(card => card.retry && !card.checked && !card.skipped).length
    };
  }

  function summarize(attempt, questions) {
    const retries = new Map(attempt.cards.filter(card => card.retry).map(card => [card.questionIndex, card]));
    const items = attempt.cards.filter(card => !card.retry).map((card, index) => {
      const question = questions[card.questionIndex];
      const retry = retries.get(card.questionIndex);
      return { card, index, question, result: grade(question, card), retry, retryResult: retry ? grade(question, retry) : null };
    });
    const correct = items.filter(item => item.result === 'correct').length;
    const incorrect = items.filter(item => item.result === 'incorrect').length;
    const unanswered = items.length - correct - incorrect;
    const score = Math.round(correct * 1000 / items.length);
    const recovered = items.filter(item => item.retryResult === 'correct').length;
    return { items, correct, incorrect, unanswered, recovered, score, passed: correct * 1000 >= passMark * items.length };
  }
  return { passMark, create, grade, check, restoreRetries, remaining, progress, summarize };
})();
