import { useState, useEffect } from 'react';
import { ThemeSwitcher, Theme } from './components/ThemeSwitcher';
import { HealthScore } from './components/HealthScore';
import { TestStatusGrid } from './components/TestStatusGrid';
import { ChartsSection } from './components/ChartsSection';
import { RecommendationsPanel } from './components/RecommendationsPanel';
import { DataTable } from './components/DataTable';
import { LogViewer } from './components/LogViewer';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Activity, Smartphone, Package, Monitor } from 'lucide-react';
import { generateMockData } from './utils/mockData';
import TerminalDashboard from './TerminalDashboard';

export default function App() {
  const [data, setData] = useState(generateMockData());
  const [isLive, setIsLive] = useState(true);
  const [theme, setTheme] = useState<Theme>('modern');
  const [dashboardView, setDashboardView] = useState<'device' | 'terminal'>('device');

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setData(generateMockData());
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getThemeStyles = () => {
    switch (theme) {
      case 'terminal':
        return {
          bg: 'bg-black',
          header: 'bg-gradient-to-r from-green-900 to-emerald-900 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]',
          text: 'text-green-300 font-mono',
          accent: 'text-green-400',
          button: 'bg-green-600 hover:bg-green-700 text-black shadow-[0_0_15px_rgba(34,197,94,0.5)]',
          statusBg: 'bg-green-950/60',
        };
      default:
        return {
          bg: 'bg-gradient-to-br from-blue-50 via-white to-orange-50',
          header: 'bg-white border-slate-200 shadow-lg',
          text: 'text-slate-900',
          accent: 'text-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          statusBg: 'bg-white',
        };
    }
  };

  const styles = getThemeStyles();
  const statusConfig = {
    running: { bg: theme === 'terminal' ? 'bg-green-600' : 'bg-blue-600', text: 'Running', pulse: true },
    complete: { bg: 'bg-green-600', text: 'Complete', pulse: false },
    error: { bg: 'bg-orange-600', text: 'Error', pulse: false },
    idle: { bg: 'bg-slate-400', text: 'Idle', pulse: false },
  };
  const status = statusConfig[data.testStatus];

  // If terminal dashboard is selected, render it instead
  if (dashboardView === 'terminal') {
    return <TerminalDashboard />;
  }

  return (
    <div className={`min-h-screen ${styles.bg} relative overflow-hidden`}>
      {/* Background image for modern theme */}
      {theme === 'modern' && (
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1624315031258-a7bc917ba454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXdhaWklMjB0cm9waWNhbCUyMG5hdHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjQxMjQ0NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Hawaii landscape"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-[1800px] mx-auto p-4 space-y-4 relative">
        {/* Header */}
        <header className={`${styles.header} rounded-xl border-2 p-4`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${theme === 'terminal' ? 'bg-green-600 shadow-[0_0_15px_rgba(34,197,94,0.6)]' : 'bg-blue-600'} rounded-lg flex items-center justify-center`}>
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={styles.text}>Device Stress Test Dashboard</h1>
                <div className="flex items-center gap-3 mt-1">
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.bg} bg-opacity-20 border border-current`}>
                    <div className={`w-2 h-2 rounded-full ${status.bg} ${status.pulse ? 'animate-pulse' : ''}`} />
                    <span className={`text-xs ${styles.text}`}>{status.text}</span>
                  </div>
                  <div className={`flex items-center gap-2 ${styles.text} text-xs`}>
                    <Smartphone className="w-3 h-3" />
                    <span>{data.deviceInfo.model}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
              <button
                onClick={() => setDashboardView(dashboardView === 'device' ? 'terminal' : 'device')}
                className={`px-4 py-2 rounded-lg transition-all ${theme === 'terminal' ? 'bg-cyan-600 hover:bg-cyan-700 text-black' : 'bg-purple-600 hover:bg-purple-700 text-white'}`}
              >
                <Monitor className="w-4 h-4 inline mr-2" />
                {dashboardView === 'device' ? 'Terminal View' : 'Device View'}
              </button>
              <button
                onClick={() => setIsLive(!isLive)}
                className={`px-4 py-2 rounded-lg transition-all ${styles.button}`}
              >
                {isLive ? '● LIVE' : '⏸ PAUSED'}
              </button>
            </div>
          </div>
        </header>

        {/* Main Dashboard Grid */}
        <div className="space-y-4">
          {/* Charts */}
          <ChartsSection 
            memoryData={data.memoryData}
            batteryData={data.batteryData}
            stabilityEvents={data.stabilityEvents}
            theme={theme}
          />
        </div>

        {/* Data Tables & Logs Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className={`${styles.text} mb-3 ml-1`}>Real-Time Metrics</h3>
            <DataTable data={data.tableData} theme={theme} />
          </div>
          <div>
            <h3 className={`${styles.text} mb-3 ml-1`}>System Logs</h3>
            <LogViewer logs={data.logs} theme={theme} />
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <RecommendationsPanel recommendations={data.recommendations} theme={theme} />
        </div>
      </div>
    </div>
  );
}