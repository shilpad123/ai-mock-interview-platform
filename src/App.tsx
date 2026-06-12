import { useState, useCallback, useMemo } from 'react';
import LandingPage from './components/LandingPage';
import InterviewSession from './components/InterviewSession';
import { SessionResult } from './components/InterviewSession';
import ResultsPage from './components/ResultsPage';
import { getRandomQuestions, interviewCategories } from './data/questions';

type AppView = 'landing' | 'interview' | 'results';

interface InterviewConfig {
  categoryId: string;
  categoryName: string;
  sessionId: number;
}

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [config, setConfig] = useState<InterviewConfig | null>(null);
  const [results, setResults] = useState<SessionResult[]>([]);

  const handleSelectCategory = useCallback((categoryId: string) => {
    const category = interviewCategories.find(c => c.id === categoryId);
    setConfig({
      categoryId,
      categoryName: category?.name || 'Mixed',
      sessionId: Date.now(),
    });
    setView('interview');
  }, []);

  const handleStartQuick = useCallback(() => {
    setConfig({
      categoryId: 'all',
      categoryName: 'Mixed',
      sessionId: Date.now(),
    });
    setView('interview');
  }, []);

  const handleComplete = useCallback((sessionResults: SessionResult[]) => {
    setResults(sessionResults);
    setView('results');
  }, []);

  const handleRetry = useCallback(() => {
    setConfig(prev => prev ? { ...prev, sessionId: Date.now() } : null);
    setView('interview');
  }, []);

  const handleHome = useCallback(() => {
    setView('landing');
    setConfig(null);
    setResults([]);
  }, []);

  const handleBack = useCallback(() => {
    setView('landing');
  }, []);

  const interviewQuestions = useMemo(() => {
    if (!config) return [];
    return getRandomQuestions(5, config.categoryId === 'all' ? undefined : config.categoryId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config?.sessionId]);

  return (
    <>
      {view === 'landing' && (
        <LandingPage
          onSelectCategory={handleSelectCategory}
          onStartQuick={handleStartQuick}
        />
      )}
      {view === 'interview' && config && (
        <InterviewSession
          key={config.sessionId}
          questions={interviewQuestions}
          categoryName={config.categoryName}
          onComplete={handleComplete}
          onBack={handleBack}
        />
      )}
      {view === 'results' && results.length > 0 && (
        <ResultsPage
          results={results}
          onRetry={handleRetry}
          onHome={handleHome}
        />
      )}
    </>
  );
}
