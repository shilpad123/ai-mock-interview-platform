import { useEffect, useState } from 'react';

interface ScoreGaugeProps {
  score: number;
  size?: number;
}

export default function ScoreGauge({ score, size = 200 }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(score * eased);
      setAnimatedScore(start);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const center = size / 2;
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference * 0.75;
  const startAngle = 135;
  const rotation = startAngle;

  const getColor = (s: number) => {
    if (s >= 80) return { stroke: '#22c55e', glow: '#22c55e40' };
    if (s >= 60) return { stroke: '#3b82f6', glow: '#3b82f640' };
    if (s >= 40) return { stroke: '#eab308', glow: '#eab30840' };
    return { stroke: '#ef4444', glow: '#ef444440' };
  };

  const colors = getColor(animatedScore);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          transform={`rotate(${rotation} ${center} ${center})`}
        />
        {/* Score arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(${rotation} ${center} ${center})`}
          style={{
            filter: `drop-shadow(0 0 8px ${colors.glow})`,
            transition: 'stroke 0.3s',
          }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold" style={{ color: colors.stroke }}>
          {animatedScore}
        </span>
        <span className="text-sm text-gray-500 mt-1">out of 100</span>
      </div>
    </div>
  );
}
