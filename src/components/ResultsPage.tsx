import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Target, TrendingUp, AlertTriangle, CheckCircle2,
  ChevronDown, ChevronUp, BarChart3, Clock, MessageSquare, Sparkles,
  RotateCcw, Home, Brain
} from 'lucide-react';
import { SessionResult } from './InterviewSession';
import ScoreGauge from './ScoreGauge';
import ToneChart from './ToneChart';

interface ResultsPageProps {
  results: SessionResult[];
  onRetry: () => void;
  onHome: () => void;
}

export default function ResultsPage({ results, onRetry, onHome }: ResultsPageProps) {
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(0);

  const avgScore = Math.round(results.reduce((sum, r) => sum + r.analysis.overallScore, 0) / results.length);
  const totalTime = results.reduce((sum, r) => sum + r.timeTaken, 0);
  const totalWords = results.reduce((sum, r) => sum + r.analysis.wordCount, 0);
  const avgConfidence = Math.round(results.reduce((sum, r) => sum + r.analysis.toneAnalysis.confidence, 0) / results.length);
  const totalFillers = results.reduce((sum, r) => sum + r.analysis.fillerWordCount, 0);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-500/10 border-green-500/20';
    if (score >= 60) return 'bg-blue-500/10 border-blue-500/20';
    if (score >= 40) return 'bg-yellow-500/10 border-yellow-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  const getScoreEmoji = (score: number) => {
    if (score >= 80) return '🏆';
    if (score >= 60) return '👍';
    if (score >= 40) return '📝';
    return '💪';
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <button onClick={onHome} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Home</span>
        </button>
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-400" />
          <span className="font-semibold text-sm">Interview Results</span>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-8 md:py-12">
        {/* Overall Score Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Interview Complete
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-8">Your Performance Report</h1>

          <div className="flex justify-center mb-8">
            <ScoreGauge score={avgScore} size={200} />
          </div>

          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-4xl">{getScoreEmoji(avgScore)}</span>
            <span className={`text-2xl font-bold ${getScoreColor(avgScore)}`}>
              {getScoreLabel(avgScore)}
            </span>
          </div>
          <p className="text-gray-400">Overall Score: {avgScore}/100</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { icon: <MessageSquare className="w-5 h-5" />, label: 'Questions', value: results.length, color: 'text-purple-400' },
            { icon: <Clock className="w-5 h-5" />, label: 'Total Time', value: formatTime(totalTime), color: 'text-blue-400' },
            { icon: <BarChart3 className="w-5 h-5" />, label: 'Avg. Confidence', value: `${avgConfidence}%`, color: 'text-cyan-400' },
            { icon: <Target className="w-5 h-5" />, label: 'Total Words', value: totalWords, color: 'text-green-400' },
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center">
              <div className={`flex justify-center mb-2 ${stat.color}`}>{stat.icon}</div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Tone Analysis Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Tone Analysis Overview
          </h2>
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <ToneChart results={results} />
          </div>
        </motion.div>

        {/* Overall Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12"
        >
          {/* Strengths */}
          <div className="p-6 rounded-2xl bg-green-500/5 border border-green-500/10">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-green-400 mb-4">
              <CheckCircle2 className="w-5 h-5" />
              Key Strengths
            </h3>
            <ul className="space-y-3">
              {Array.from(new Set(results.flatMap(r => r.analysis.strengths))).slice(0, 5).map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-green-500 mt-1 shrink-0">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-amber-400 mb-4">
              <AlertTriangle className="w-5 h-5" />
              Areas to Improve
            </h3>
            <ul className="space-y-3">
              {Array.from(new Set(results.flatMap(r => r.analysis.improvements))).slice(0, 5).map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-amber-500 mt-1 shrink-0">→</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Filler Words Summary */}
        {totalFillers > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12 p-6 rounded-2xl bg-red-500/5 border border-red-500/10"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold text-red-400 mb-3">
              <AlertTriangle className="w-5 h-5" />
              Filler Words Detected: {totalFillers}
            </h3>
            <p className="text-sm text-gray-400 mb-3">
              Reducing filler words will make you sound more confident and polished.
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from(new Set(results.flatMap(r => r.analysis.fillerWords))).map((word, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                  "{word}"
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Per-question breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-12"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            Question-by-Question Breakdown
          </h2>

          <div className="space-y-4">
            {results.map((result, index) => (
              <div key={index} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
                <button
                  onClick={() => setExpandedQuestion(expandedQuestion === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className={`shrink-0 w-12 h-12 rounded-xl ${getScoreBg(result.analysis.overallScore)} border flex items-center justify-center font-bold ${getScoreColor(result.analysis.overallScore)}`}>
                      {result.analysis.overallScore}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate pr-4">Q{index + 1}: {result.question.question}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500">{result.analysis.wordCount} words</span>
                        <span className="text-xs text-gray-500">{formatTime(result.timeTaken)}</span>
                        <span className={`text-xs ${getScoreColor(result.analysis.overallScore)}`}>
                          {getScoreLabel(result.analysis.overallScore)}
                        </span>
                      </div>
                    </div>
                  </div>
                  {expandedQuestion === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                  )}
                </button>

                {expandedQuestion === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-white/[0.06]"
                  >
                    <div className="p-5 space-y-6">
                      {/* Your answer */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-400 mb-2">Your Answer</h4>
                        <p className="text-gray-300 text-sm leading-relaxed p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                          {result.answer || '(No answer provided)'}
                        </p>
                      </div>

                      {/* Score breakdown */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-400 mb-3">Score Breakdown</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {[
                            { label: 'Confidence', value: result.analysis.toneAnalysis.confidence },
                            { label: 'Clarity', value: result.analysis.toneAnalysis.clarity },
                            { label: 'Professionalism', value: result.analysis.toneAnalysis.professionalism },
                            { label: 'Keywords', value: result.analysis.keywordAnalysis.matchPercentage },
                            { label: 'Structure', value: result.analysis.structureScore },
                            { label: 'Specificity', value: result.analysis.specificityScore },
                          ].map((metric, i) => (
                            <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs text-gray-500">{metric.label}</span>
                                <span className={`text-sm font-semibold ${getScoreColor(metric.value)}`}>{metric.value}%</span>
                              </div>
                              <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${metric.value}%` }}
                                  transition={{ duration: 0.8, delay: 0.1 * i }}
                                  className={`h-full rounded-full ${
                                    metric.value >= 80 ? 'bg-green-500' :
                                    metric.value >= 60 ? 'bg-blue-500' :
                                    metric.value >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Keywords */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-400 mb-3">
                          Keywords Coverage ({result.analysis.keywordAnalysis.matchPercentage}%)
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {result.analysis.keywordAnalysis.matched.map((kw, i) => (
                            <span key={`m-${i}`} className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs">
                              ✓ {kw}
                            </span>
                          ))}
                          {result.analysis.keywordAnalysis.missing.map((kw, i) => (
                            <span key={`x-${i}`} className="px-3 py-1 rounded-full bg-white/5 border border-white/[0.06] text-gray-500 text-xs">
                              ✗ {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Feedback */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                          <h4 className="text-sm font-medium text-green-400 mb-2 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Strengths
                          </h4>
                          <ul className="space-y-1.5">
                            {result.analysis.strengths.map((s, i) => (
                              <li key={i} className="text-xs text-gray-400 flex items-start gap-1.5">
                                <span className="text-green-500 mt-0.5">•</span>{s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                          <h4 className="text-sm font-medium text-amber-400 mb-2 flex items-center gap-1">
                            <Target className="w-4 h-4" /> Improvements
                          </h4>
                          <ul className="space-y-1.5">
                            {result.analysis.improvements.map((s, i) => (
                              <li key={i} className="text-xs text-gray-400 flex items-start gap-1.5">
                                <span className="text-amber-500 mt-0.5">→</span>{s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Additional stats */}
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <span>Sentences: {result.analysis.sentenceCount}</span>
                        <span>Avg words/sentence: {result.analysis.avgWordsPerSentence}</span>
                        <span>Speaking pace: {result.analysis.speakingPace}</span>
                        <span>Dominant tone: {result.analysis.toneAnalysis.dominantTone}</span>
                        {result.analysis.fillerWordCount > 0 && (
                          <span className="text-amber-400">Filler words: {result.analysis.fillerWordCount}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-12"
        >
          <button
            onClick={onRetry}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all text-lg font-semibold shadow-lg shadow-purple-500/25"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
          <button
            onClick={onHome}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/[0.06] transition-all text-lg font-medium"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </motion.div>
      </main>
    </div>
  );
}
