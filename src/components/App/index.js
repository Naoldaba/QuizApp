import React, { useState } from 'react';

import Layout from '../Layout';
import Loader from '../Loader';
import Main from '../Main';
import Quiz from '../Quiz';
import Result from '../Result';
import History from '../History';

import {
  shuffle,
  calculateScore,
  calculateGrade,
  saveQuizResult,
} from '../../utils';

const App = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(null);
  const [data, setData] = useState(null);
  const [countdownTime, setCountdownTime] = useState(null);
  const [quizConfig, setQuizConfig] = useState(null);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [isViewingHistory, setIsViewingHistory] = useState(false);
  const [resultData, setResultData] = useState(null);

  const startQuiz = (data, countdownTime, config = null) => {
    setLoading(true);
    setLoadingMessage({
      title: 'Loading your quiz...',
      message: "It won't be long!",
    });
    setCountdownTime(countdownTime);
    setQuizConfig(config);

    setTimeout(() => {
      setData(data);
      setIsQuizStarted(true);
      setLoading(false);
    }, 1000);
  };

  const endQuiz = resultData => {
    setLoading(true);
    setLoadingMessage({
      title: 'Fetching your results...',
      message: 'Just a moment!',
    });

    const score = calculateScore(
      resultData.totalQuestions,
      resultData.correctAnswers
    );
    const { grade } = calculateGrade(score) || {};

    saveQuizResult({
      totalQuestions: resultData.totalQuestions,
      correctAnswers: resultData.correctAnswers,
      score,
      grade,
      timeTaken: resultData.timeTaken,
      category: quizConfig && quizConfig.category,
      difficulty: quizConfig && quizConfig.difficulty,
    });

    setTimeout(() => {
      setIsQuizStarted(false);
      setIsQuizCompleted(true);
      setResultData(resultData);
      setLoading(false);
    }, 2000);
  };

  const viewHistory = () => setIsViewingHistory(true);

  const goHome = () => setIsViewingHistory(false);

  const replayQuiz = () => {
    setLoading(true);
    setLoadingMessage({
      title: 'Getting ready for round two.',
      message: "It won't take long!",
    });

    const shuffledData = shuffle(data);
    shuffledData.forEach(element => {
      element.options = shuffle(element.options);
    });

    setData(shuffledData);

    setTimeout(() => {
      setIsQuizStarted(true);
      setIsQuizCompleted(false);
      setResultData(null);
      setLoading(false);
    }, 1000);
  };

  const resetQuiz = () => {
    setLoading(true);
    setLoadingMessage({
      title: 'Loading the home screen.',
      message: 'Thank you for playing!',
    });

    setTimeout(() => {
      setData(null);
      setCountdownTime(null);
      setIsQuizStarted(false);
      setIsQuizCompleted(false);
      setResultData(null);
      setLoading(false);
    }, 1000);
  };

  return (
    <Layout>
      {loading && <Loader {...loadingMessage} />}
      {!loading &&
        !isQuizStarted &&
        !isQuizCompleted &&
        !isViewingHistory && (
          <Main startQuiz={startQuiz} viewHistory={viewHistory} />
        )}
      {!loading &&
        !isQuizStarted &&
        !isQuizCompleted &&
        isViewingHistory && <History goHome={goHome} />}
      {!loading && isQuizStarted && (
        <Quiz data={data} countdownTime={countdownTime} endQuiz={endQuiz} />
      )}
      {!loading && isQuizCompleted && (
        <Result {...resultData} replayQuiz={replayQuiz} resetQuiz={resetQuiz} />
      )}
    </Layout>
  );
};

export default App;
