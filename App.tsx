
import React, { useState, useCallback } from 'react';
import type { Answers, AppState, Recommendation } from './types';
import Intro from './components/Intro';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { getFashionRecommendation } from './services/geminiService';
import { questions } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('intro');
  const [answers, setAnswers] = useState<Answers>({});
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartQuiz = useCallback(() => {
    setAppState('quiz');
  }, []);
  
  const handleQuizComplete = useCallback(async (finalAnswers: Answers) => {
    setAnswers(finalAnswers);
    setAppState('loading');
    setError(null);
    try {
      const result = await getFashionRecommendation(finalAnswers);
      setRecommendation(result);
      setAppState('result');
    } catch (err) {
      console.error(err);
      setError('추천을 받아오는 데 실패했어요. 잠시 후 다시 시도해주세요!');
      setAppState('result'); 
    }
  }, []);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setRecommendation(null);
    setError(null);
    setAppState('intro');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'intro':
        return <Intro onStart={handleStartQuiz} />;
      case 'quiz':
        return <Quiz questions={questions} onComplete={handleQuizComplete} />;
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-pink-400"></div>
            <p className="mt-4 text-xl font-gaegu text-gray-700">번니박사가 열심히 옷을 고르고 있어요...</p>
          </div>
        );
      case 'result':
        return <Result recommendation={recommendation} error={error} onRestart={handleRestart} />;
      default:
        return <Intro onStart={handleStartQuiz} />;
    }
  };

  return (
    <div className="bg-amber-50 min-h-screen flex items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-6 md:p-10 border-4 border-dashed border-amber-300 transform -rotate-1">
        <div className="transform rotate-1">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
