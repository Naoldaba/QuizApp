/**
 * Local persistence for quiz results.
 *
 * Results are stored in `localStorage` under a single key as a JSON array,
 * newest first. All reads/writes are defensive so a corrupted or unavailable
 * store never crashes the app.
 */

const STORAGE_KEY = 'quizapp:history';
const MAX_ENTRIES = 50;

const isStorageAvailable = () => {
  try {
    const testKey = '__quizapp_test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * Returns the stored quiz history, newest first. Always returns an array.
 */
export const getQuizHistory = () => {
  if (!isStorageAvailable()) return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
};

/**
 * Persists a completed quiz result. Returns the updated history array.
 *
 * @param {Object} result
 * @param {number} result.totalQuestions
 * @param {number} result.correctAnswers
 * @param {number} result.score - percentage (0-100)
 * @param {string} result.grade
 * @param {number} result.timeTaken - milliseconds
 * @param {string} [result.category]
 * @param {string} [result.difficulty]
 */
export const saveQuizResult = result => {
  if (!isStorageAvailable()) return getQuizHistory();

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString(),
    totalQuestions: result.totalQuestions,
    correctAnswers: result.correctAnswers,
    score: result.score,
    grade: result.grade,
    timeTaken: result.timeTaken,
    category: result.category || 'Any Category',
    difficulty: result.difficulty || 'any',
  };

  const history = [entry, ...getQuizHistory()].slice(0, MAX_ENTRIES);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (e) {
    // Storage full or unavailable — fail silently, the quiz already ran.
  }

  return history;
};

/**
 * Removes all stored quiz history.
 */
export const clearQuizHistory = () => {
  if (!isStorageAvailable()) return;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // no-op
  }
};

/**
 * Computes summary statistics across all stored results.
 */
export const getHistoryStats = (history = getQuizHistory()) => {
  if (!history.length) {
    return {
      gamesPlayed: 0,
      bestScore: 0,
      averageScore: 0,
      totalCorrect: 0,
      totalQuestions: 0,
    };
  }

  const totals = history.reduce(
    (acc, item) => {
      acc.score += Number(item.score) || 0;
      acc.correct += Number(item.correctAnswers) || 0;
      acc.questions += Number(item.totalQuestions) || 0;
      acc.best = Math.max(acc.best, Number(item.score) || 0);
      return acc;
    },
    { score: 0, correct: 0, questions: 0, best: 0 }
  );

  return {
    gamesPlayed: history.length,
    bestScore: Number(totals.best.toFixed(2)),
    averageScore: Number((totals.score / history.length).toFixed(2)),
    totalCorrect: totals.correct,
    totalQuestions: totals.questions,
  };
};

const storage = {
  getQuizHistory,
  saveQuizResult,
  clearQuizHistory,
  getHistoryStats,
};

export default storage;
