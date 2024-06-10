import {
  getQuizHistory,
  saveQuizResult,
  clearQuizHistory,
  getHistoryStats,
} from '../utils';

const sampleResult = {
  totalQuestions: 5,
  correctAnswers: 4,
  score: 80,
  grade: 'B-',
  timeTaken: 60000,
  category: 'General Knowledge',
  difficulty: 'Easy',
};

describe('storage', () => {
  beforeEach(() => {
    clearQuizHistory();
  });

  it('returns an empty array when there is no history', () => {
    expect(getQuizHistory()).toEqual([]);
  });

  it('saves a result and reads it back, newest first', () => {
    saveQuizResult({ ...sampleResult, score: 40 });
    saveQuizResult({ ...sampleResult, score: 90 });

    const history = getQuizHistory();
    expect(history).toHaveLength(2);
    expect(history[0].score).toEqual(90);
    expect(history[0]).toHaveProperty('id');
    expect(history[0]).toHaveProperty('date');
  });

  it('clears all stored history', () => {
    saveQuizResult(sampleResult);
    expect(getQuizHistory()).toHaveLength(1);

    clearQuizHistory();
    expect(getQuizHistory()).toEqual([]);
  });

  it('computes zeroed stats for empty history', () => {
    expect(getHistoryStats([])).toMatchObject({
      gamesPlayed: 0,
      bestScore: 0,
      averageScore: 0,
    });
  });

  it('computes summary stats across results', () => {
    saveQuizResult({ ...sampleResult, score: 50, correctAnswers: 2 });
    saveQuizResult({ ...sampleResult, score: 100, correctAnswers: 5 });

    const stats = getHistoryStats();
    expect(stats.gamesPlayed).toEqual(2);
    expect(stats.bestScore).toEqual(100);
    expect(stats.averageScore).toEqual(75);
    expect(stats.totalCorrect).toEqual(7);
  });
});
