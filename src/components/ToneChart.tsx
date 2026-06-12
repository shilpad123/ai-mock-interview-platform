import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { SessionResult } from './InterviewSession';
import { useState } from 'react';

interface ToneChartProps {
  results: SessionResult[];
}

export default function ToneChart({ results }: ToneChartProps) {
  const [view, setView] = useState<'bar' | 'radar'>('radar');

  // Average tone metrics
  const avgTone = {
    confidence: Math.round(results.reduce((s, r) => s + r.analysis.toneAnalysis.confidence, 0) / results.length),
    clarity: Math.round(results.reduce((s, r) => s + r.analysis.toneAnalysis.clarity, 0) / results.length),
    professionalism: Math.round(results.reduce((s, r) => s + r.analysis.toneAnalysis.professionalism, 0) / results.length),
    enthusiasm: Math.round(results.reduce((s, r) => s + r.analysis.toneAnalysis.enthusiasm, 0) / results.length),
    structure: Math.round(results.reduce((s, r) => s + r.analysis.structureScore, 0) / results.length),
    keywords: Math.round(results.reduce((s, r) => s + r.analysis.keywordAnalysis.matchPercentage, 0) / results.length),
  };

  const radarData = [
    { subject: 'Confidence', score: avgTone.confidence, fullMark: 100 },
    { subject: 'Clarity', score: avgTone.clarity, fullMark: 100 },
    { subject: 'Professional', score: avgTone.professionalism, fullMark: 100 },
    { subject: 'Enthusiasm', score: avgTone.enthusiasm, fullMark: 100 },
    { subject: 'Structure', score: avgTone.structure, fullMark: 100 },
    { subject: 'Keywords', score: avgTone.keywords, fullMark: 100 },
  ];

  const barData = results.map((r, i) => ({
    name: `Q${i + 1}`,
    Confidence: r.analysis.toneAnalysis.confidence,
    Clarity: r.analysis.toneAnalysis.clarity,
    Professional: r.analysis.toneAnalysis.professionalism,
    Score: r.analysis.overallScore,
  }));

  return (
    <div>
      {/* View toggle */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setView('radar')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            view === 'radar'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
              : 'bg-white/5 text-gray-500 border border-white/[0.06]'
          }`}
        >
          Radar View
        </button>
        <button
          onClick={() => setView('bar')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            view === 'bar'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
              : 'bg-white/5 text-gray-500 border border-white/[0.06]'
          }`}
        >
          Bar Chart
        </button>
      </div>

      {view === 'radar' ? (
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={radarData} outerRadius="75%">
            <PolarGrid stroke="rgba(255,255,255,0.06)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
            />
            <Radar
              name="Score"
              dataKey="score"
              stroke="#a855f7"
              fill="#a855f7"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a2e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={barData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a2e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="Score" fill="#a855f7" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Confidence" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Clarity" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
