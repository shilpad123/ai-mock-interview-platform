import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic, MicOff, Clock, ChevronRight, ArrowLeft, Brain,
  Lightbulb, AlertCircle, Type, Volume2, SkipForward, Send
} from 'lucide-react';
import { InterviewQuestion } from '../data/questions';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useTimer } from '../hooks/useTimer';
import { analyzeResponse, ResponseAnalysis } from '../engine/nlpAnalyzer';

interface InterviewSessionProps {
  questions: InterviewQuestion[];
  categoryName: string;
  onComplete: (results: SessionResult[]) => void;
  onBack: () => void;
}

export interface SessionResult {
  question: InterviewQuestion;
  answer: string;
  analysis: ResponseAnalysis;
  timeTaken: number;
}

export default function InterviewSession({ questions, categoryName, onComplete, onBack }: InterviewSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<SessionResult[]>([]);
  const [textInput, setTextInput] = useState('');
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('voice');
  const [showTips, setShowTips] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const { transcript, isListening, isSupported, startListening, stopListening, resetTranscript, error: speechError } = useSpeechRecognition();
  const timer = useTimer();

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  // Initial countdown
  useEffect(() => {
    if (!isReady && countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    } else if (countdown === 0) {
      setIsReady(true);
    }
  }, [countdown, isReady]);

  // Speak question aloud
  const speakQuestion = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const handleSubmitAnswer = useCallback(() => {
    const answer = inputMode === 'voice' ? transcript : textInput;
    if (!answer.trim()) return;

    setIsAnalyzing(true);
    timer.stop();

    // Simulate analysis delay
    setTimeout(() => {
      const analysis = analyzeResponse(answer, currentQuestion.keywords, timer.seconds, currentQuestion.timeLimit);
      const result: SessionResult = {
        question: currentQuestion,
        answer: answer.trim(),
        analysis,
        timeTaken: timer.seconds,
      };

      const newAnswers = [...answers, result];
      setAnswers(newAnswers);

      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setTextInput('');
        resetTranscript();
        timer.reset();
        setIsAnalyzing(false);
        if (isListening) stopListening();
      } else {
        onComplete(newAnswers);
      }
    }, 1500);
  }, [inputMode, transcript, textInput, currentQuestion, timer, answers, currentIndex, questions.length, resetTranscript, isListening, stopListening, onComplete]);

  const handleSkip = useCallback(() => {
    timer.stop();
    const analysis = analyzeResponse('', currentQuestion.keywords, 0, currentQuestion.timeLimit);
    const result: SessionResult = {
      question: currentQuestion,
      answer: '(Skipped)',
      analysis,
      timeTaken: 0,
    };

    const newAnswers = [...answers, result];
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setTextInput('');
      resetTranscript();
      timer.reset();
      if (isListening) stopListening();
    } else {
      onComplete(newAnswers);
    }
  }, [currentQuestion, timer, answers, currentIndex, questions.length, resetTranscript, isListening, stopListening, onComplete]);

  const toggleRecording = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      startListening();
      timer.start();
    }
  }, [isListening, stopListening, resetTranscript, startListening, timer]);

  const handleStartTyping = useCallback(() => {
    timer.start();
  }, [timer]);

  const currentAnswer = inputMode === 'voice' ? transcript : textInput;
  const wordCount = currentAnswer.trim().split(/\s+/).filter(w => w.length > 0).length;

  // Countdown screen
  if (!isReady) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-8xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
            {countdown || 'Go!'}
          </div>
          <p className="text-gray-400 text-lg">Preparing your {categoryName} interview...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Exit Interview</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-sm">
            <Clock className="w-4 h-4 text-purple-400" />
            <span className="font-mono">{timer.formattedTime}</span>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-white/5 text-sm">
            {currentIndex + 1} / {questions.length}
          </div>
        </div>
      </header>

      {/* Progress bar */}
      <div className="relative z-10 h-1 bg-white/[0.06]">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Main content */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {isAnalyzing ? (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-purple-500/20" />
                <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin" />
                <Brain className="absolute inset-0 m-auto w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Analyzing your response...</h3>
              <p className="text-gray-400">Our AI is evaluating tone, keywords, and structure</p>
            </motion.div>
          ) : (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Question card */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    currentQuestion.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                    currentQuestion.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                    'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {currentQuestion.difficulty}
                  </span>
                  <span className="text-gray-500 text-sm capitalize">{currentQuestion.category}</span>
                </div>

                <div className="p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-xl md:text-2xl font-semibold leading-relaxed flex-1">
                      {currentQuestion.question}
                    </h2>
                    <button
                      onClick={() => speakQuestion(currentQuestion.question)}
                      className="shrink-0 w-10 h-10 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 flex items-center justify-center text-purple-400 transition-colors"
                      title="Listen to question"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tips toggle */}
              <div className="mb-6">
                <button
                  onClick={() => setShowTips(!showTips)}
                  className="flex items-center gap-2 text-sm text-amber-400/80 hover:text-amber-400 transition-colors"
                >
                  <Lightbulb className="w-4 h-4" />
                  {showTips ? 'Hide tips' : 'Show tips'}
                </button>
                <AnimatePresence>
                  {showTips && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                        <ul className="space-y-2">
                          {currentQuestion.tips.map((tip, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-amber-300/80">
                              <span className="text-amber-500 mt-0.5">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input mode toggle */}
              <div className="flex items-center gap-2 mb-4">
                <button
                  onClick={() => setInputMode('voice')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    inputMode === 'voice'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : 'bg-white/5 text-gray-400 border border-white/[0.06] hover:bg-white/10'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  Voice
                </button>
                <button
                  onClick={() => setInputMode('text')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    inputMode === 'text'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : 'bg-white/5 text-gray-400 border border-white/[0.06] hover:bg-white/10'
                  }`}
                >
                  <Type className="w-4 h-4" />
                  Type
                </button>
              </div>

              {/* Answer area */}
              <div className="mb-6">
                {inputMode === 'voice' ? (
                  <div className="space-y-4">
                    {/* Voice recording UI */}
                    <div className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] min-h-[180px]">
                      {!isSupported && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          Speech recognition is not supported in this browser. Please use Chrome or Edge, or switch to text mode.
                        </div>
                      )}
                      {speechError && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          {speechError}
                        </div>
                      )}

                      {transcript ? (
                        <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{transcript}</p>
                      ) : (
                        <p className="text-gray-600 italic">
                          {isListening ? 'Listening... Speak your answer clearly.' : 'Click the microphone button to start recording your answer.'}
                        </p>
                      )}

                      {isListening && (
                        <div className="absolute bottom-4 right-4 flex items-center gap-2">
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div
                                key={i}
                                className="w-1 bg-purple-500 rounded-full animate-pulse"
                                style={{
                                  height: `${12 + Math.random() * 20}px`,
                                  animationDelay: `${i * 0.15}s`,
                                }}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-purple-400">Recording</span>
                        </div>
                      )}
                    </div>

                    {/* Mic button */}
                    <div className="flex items-center justify-center">
                      <button
                        onClick={toggleRecording}
                        disabled={!isSupported}
                        className={`group relative w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                          isListening
                            ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30'
                            : 'bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-500/20 disabled:opacity-50'
                        }`}
                      >
                        {isListening ? (
                          <MicOff className="w-7 h-7" />
                        ) : (
                          <Mic className="w-7 h-7" />
                        )}
                        {isListening && (
                          <div className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping opacity-50" />
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      onFocus={handleStartTyping}
                      placeholder="Type your answer here... Be detailed and specific."
                      rows={7}
                      className="w-full p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] focus:border-purple-500/30 focus:ring-1 focus:ring-purple-500/20 outline-none text-gray-200 placeholder-gray-600 resize-none transition-all"
                    />
                  </div>
                )}
              </div>

              {/* Word count & actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className={`text-sm ${wordCount > 0 ? 'text-gray-400' : 'text-gray-600'}`}>
                    {wordCount} words
                  </span>
                  {wordCount > 0 && wordCount < 20 && (
                    <span className="text-xs text-amber-400/80">Try to elaborate more</span>
                  )}
                  {wordCount >= 50 && wordCount <= 200 && (
                    <span className="text-xs text-green-400/80">Good length!</span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleSkip}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/[0.06] transition-all"
                  >
                    <SkipForward className="w-4 h-4" />
                    Skip
                  </button>
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!currentAnswer.trim()}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-500/20"
                  >
                    {currentIndex < questions.length - 1 ? (
                      <>
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Finish
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
