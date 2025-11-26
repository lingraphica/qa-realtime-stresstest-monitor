import { AlertTriangle, Info, XCircle, CheckCircle } from 'lucide-react';
import { Theme } from './ThemeSwitcher';

interface Recommendation {
  id: string;
  severity: 'info' | 'warning' | 'error' | 'success';
  title: string;
  description: string;
}

interface RecommendationsPanelProps {
  recommendations: Recommendation[];
  theme: Theme;
}

const severityConfig = {
  error: { 
    icon: XCircle, 
    bg: 'bg-red-50', 
    border: 'border-red-300', 
    iconColor: 'text-red-600',
    titleColor: 'text-red-900'
  },
  warning: { 
    icon: AlertTriangle, 
    bg: 'bg-orange-50', 
    border: 'border-orange-300', 
    iconColor: 'text-orange-600',
    titleColor: 'text-orange-900'
  },
  info: { 
    icon: Info, 
    bg: 'bg-blue-50', 
    border: 'border-blue-300', 
    iconColor: 'text-blue-600',
    titleColor: 'text-blue-900'
  },
  success: { 
    icon: CheckCircle, 
    bg: 'bg-green-50', 
    border: 'border-green-300', 
    iconColor: 'text-green-600',
    titleColor: 'text-green-900'
  },
};

export function RecommendationsPanel({ recommendations, theme }: RecommendationsPanelProps) {
  const getContainerClass = () => {
    if (theme === 'terminal') return 'bg-black/80 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]';
    return 'bg-white border border-slate-200 shadow-lg';
  };

  const getTextColor = () => {
    if (theme === 'terminal') return 'text-green-400 font-mono';
    return 'text-slate-900';
  };

  const getSubtextColor = () => {
    if (theme === 'terminal') return 'text-green-500';
    return 'text-slate-500';
  };

  const getSeverityConfig = (severity: string) => {
    if (theme === 'terminal') {
      const configs = {
        error: { bg: 'bg-red-900/40', border: 'border-red-500', iconColor: 'text-red-400', titleColor: 'text-red-300' },
        warning: { bg: 'bg-yellow-900/40', border: 'border-yellow-500', iconColor: 'text-yellow-400', titleColor: 'text-yellow-300' },
        info: { bg: 'bg-cyan-900/40', border: 'border-cyan-500', iconColor: 'text-cyan-400', titleColor: 'text-cyan-300' },
        success: { bg: 'bg-green-900/40', border: 'border-green-500', iconColor: 'text-green-400', titleColor: 'text-green-300' },
      };
      return configs[severity as keyof typeof configs];
    }
    return severityConfig[severity as keyof typeof severityConfig];
  };

  return (
    <div className={`${getContainerClass()} rounded-xl p-5`}>
      <div className="mb-4">
        <h2 className={getTextColor()}>Recommendations</h2>
        <p className={`${getSubtextColor()} text-sm mt-1`}>Actionable insights from test results</p>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec) => {
          const config = getSeverityConfig(rec.severity);
          const Icon = severityConfig[rec.severity].icon;

          return (
            <div
              key={rec.id}
              className={`${config.bg} border ${config.border} rounded-lg p-3 transition-all hover:scale-[1.01]`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <Icon className={`w-5 h-5 ${config.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`${config.titleColor} mb-1 text-sm`}>
                    {rec.title}
                  </h3>
                  <p className={`${getSubtextColor()} text-sm leading-relaxed`}>
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}