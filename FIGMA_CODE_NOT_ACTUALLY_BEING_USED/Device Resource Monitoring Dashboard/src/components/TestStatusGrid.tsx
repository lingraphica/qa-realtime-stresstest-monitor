import { Activity, Battery, Cpu, Wifi, Zap, Thermometer } from 'lucide-react';
import { Sparkline } from './Sparkline';
import { Theme } from './ThemeSwitcher';

interface Test {
  id: string;
  name: string;
  status: 'pass' | 'fail' | 'running' | 'pending' | 'warning';
  metric: string;
  duration: string;
  sparklineData?: number[];
  icon: string;
}

interface TestStatusGridProps {
  tests: Test[];
  theme: Theme;
}

const iconMap: Record<string, any> = {
  memory: Activity,
  battery: Battery,
  stability: Cpu,
  network: Wifi,
  ui: Zap,
  thermal: Thermometer,
};

const statusConfig = {
  pass: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-300', badge: 'bg-green-600 text-white' },
  fail: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-300', badge: 'bg-red-600 text-white' },
  running: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-300', badge: 'bg-blue-600 text-white' },
  pending: { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-300', badge: 'bg-slate-400 text-white' },
  warning: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-300', badge: 'bg-orange-600 text-white' },
};

export function TestStatusGrid({ tests, theme }: TestStatusGridProps) {
  const getStatusConfig = (status: string) => {
    if (theme === 'terminal') {
      const configs = {
        pass: { border: 'border-green-500', badge: 'bg-green-600', textColor: 'text-green-300' },
        fail: { border: 'border-red-500', badge: 'bg-red-600', textColor: 'text-red-300' },
        running: { border: 'border-cyan-500', badge: 'bg-cyan-600', textColor: 'text-cyan-300' },
        pending: { border: 'border-yellow-500', badge: 'bg-yellow-600', textColor: 'text-yellow-300' },
        warning: { border: 'border-orange-500', badge: 'bg-orange-600', textColor: 'text-orange-300' },
      };
      return configs[status as keyof typeof configs];
    }
    return statusConfig[status as keyof typeof statusConfig];
  };

  const getContainerClass = () => {
    if (theme === 'terminal') return 'bg-black/80 shadow-[0_0_15px_rgba(34,197,94,0.2)]';
    return 'bg-white shadow-lg';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {tests.map((test) => {
        const Icon = iconMap[test.icon];
        const config = getStatusConfig(test.status);

        return (
          <div
            key={test.id}
            className={`${getContainerClass()} rounded-lg border-2 ${config.border} p-4 transition-all hover:scale-[1.01]`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className={`w-8 h-8 rounded ${theme === 'terminal' ? 'bg-green-900/40' : 'bg-blue-50'} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${config.textColor}`} />
              </div>
              <span className={`px-2 py-0.5 rounded text-xs uppercase tracking-wide ${config.badge} text-white`}>
                {test.status}
              </span>
            </div>

            <h3 className={`${config.textColor} mb-2 text-sm ${theme === 'terminal' ? 'font-mono' : ''}`}>{test.name}</h3>
            
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className={`text-lg ${config.textColor} ${theme === 'terminal' ? 'font-mono' : ''}`}>{test.metric}</span>
                <span className={`text-xs ${theme === 'terminal' ? 'text-green-500' : 'text-slate-500'}`}>{test.duration}</span>
              </div>

              {test.sparklineData && test.sparklineData.length > 0 && (
                <div className="h-10">
                  <Sparkline 
                    data={test.sparklineData}
                    color={test.status === 'pass' ? (theme === 'terminal' ? '#22c55e' : '#10b981') : test.status === 'fail' ? '#ef4444' : (theme === 'terminal' ? '#06b6d4' : '#3b82f6')}
                    width={200}
                    height={40}
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}