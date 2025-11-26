import { useEffect, useState } from 'react';
import { Theme } from './ThemeSwitcher';

interface HealthScoreProps {
  score: number;
  theme: Theme;
}

export function HealthScore({ score, theme }: HealthScoreProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  const getColor = (value: number) => {
    if (theme === 'terminal') {
      if (value >= 80) return { stroke: '#22c55e', bg: 'from-green-400 to-green-600', text: 'text-green-400' };
      if (value >= 60) return { stroke: '#facc15', bg: 'from-yellow-400 to-yellow-600', text: 'text-yellow-400' };
      return { stroke: '#ef4444', bg: 'from-red-400 to-red-600', text: 'text-red-400' };
    }
    if (value >= 80) return { stroke: '#16a34a', bg: 'from-green-600 to-green-700', text: 'text-green-700' };
    if (value >= 60) return { stroke: '#FF6B35', bg: 'from-orange-500 to-orange-600', text: 'text-orange-600' };
    return { stroke: '#dc2626', bg: 'from-red-600 to-red-700', text: 'text-red-600' };
  };

  const getThemeContainer = () => {
    if (theme === 'terminal') {
      return 'bg-black/80 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]';
    }
    return 'bg-white border border-slate-200 shadow-lg';
  };

  const getTextColor = () => {
    if (theme === 'terminal') return 'text-green-400 font-mono';
    return 'text-slate-700';
  };

  const color = getColor(score);
  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  const progress = (animatedScore / 100) * circumference;

  return (
    <div className={`${getThemeContainer()} rounded-xl p-6 h-full flex flex-col items-center justify-center`}>
      <h2 className={`${getTextColor()} mb-4 uppercase tracking-wider text-sm`}>
        {theme === 'terminal' ? '>>> ' : ''}Overall Health Score{theme === 'terminal' ? ' <<<' : ''}
      </h2>
      
      <div className="relative w-64 h-64">
        <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 240 240">
          {/* Background circle */}
          <circle
            cx="120"
            cy="120"
            r={radius}
            stroke="#e2e8f0"
            strokeWidth="16"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="120"
            cy="120"
            r={radius}
            stroke={color.stroke}
            strokeWidth="16"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{ filter: 'drop-shadow(0 0 8px currentColor)' }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`bg-gradient-to-br ${color.bg} bg-clip-text text-transparent`}>
            <span className="text-6xl">{animatedScore}</span>
          </div>
          <span className="text-slate-500 mt-1">/ 100</span>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className={`${color.text}`}>
          {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Attention'}
        </p>
        <p className="text-slate-500 text-sm mt-1">Device Performance Status</p>
      </div>
    </div>
  );
}