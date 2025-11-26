import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';
import { TrendingUp, AlertCircle } from 'lucide-react';
import { Theme } from './ThemeSwitcher';

interface ChartsSectionProps {
  memoryData: Array<{ time: string; memory: number; threshold: number }>;
  batteryData: Array<{ time: string; battery: number; temperature: number }>;
  stabilityEvents: Array<{ time: string; uptime: number; events: number }>;
  theme: Theme;
}

export function ChartsSection({ memoryData, batteryData, stabilityEvents, theme }: ChartsSectionProps) {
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

  const getAccentColor = () => {
    if (theme === 'terminal') return 'text-green-400';
    return 'text-blue-600';
  };

  const getPrimaryStroke = () => {
    if (theme === 'terminal') return '#22c55e';
    return '#0066B2';
  };

  const getGridColor = () => {
    if (theme === 'terminal') return '#22c55e50';
    return '#e2e8f0';
  };

  return (
    <div className="space-y-4">
      {/* Memory Over Time */}
      <div className={`${getContainerClass()} rounded-xl p-5`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={getTextColor()}>Memory Performance</h2>
            <p className={`${getSubtextColor()} text-sm mt-1`}>Real-time memory usage tracking</p>
          </div>
          <div className={`flex items-center gap-2 ${getAccentColor()}`}>
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Peak: {Math.max(...memoryData.map(d => d.memory)).toFixed(0)}MB</span>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={memoryData}>
            <defs>
              <linearGradient id="memoryGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={getPrimaryStroke()} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={getPrimaryStroke()} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={getGridColor()} />
            <XAxis 
              dataKey="time" 
              stroke={theme === 'modern' ? '#94a3b8' : getPrimaryStroke()}
              style={{ fontSize: '11px' }}
            />
            <YAxis 
              stroke={theme === 'modern' ? '#94a3b8' : getPrimaryStroke()}
              style={{ fontSize: '11px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: theme === 'modern' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.9)', 
                border: `1px solid ${getPrimaryStroke()}`,
                borderRadius: '8px',
                color: theme === 'modern' ? '#000' : '#fff'
              }}
            />
            <ReferenceLine 
              y={800} 
              stroke="#ef4444" 
              strokeDasharray="5 5"
            />
            <Area 
              type="monotone" 
              dataKey="memory" 
              stroke={getPrimaryStroke()} 
              strokeWidth={2}
              fill="url(#memoryGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Battery & Temperature */}
        <div className={`${getContainerClass()} rounded-xl p-5`}>
          <div className="mb-4">
            <h2 className={getTextColor()}>Battery & Temperature</h2>
            <p className={`${getSubtextColor()} text-sm mt-1`}>Drain rate and thermal monitoring</p>
          </div>
          
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={batteryData}>
              <CartesianGrid strokeDasharray="3 3" stroke={getGridColor()} />
              <XAxis 
                dataKey="time" 
                stroke={theme === 'modern' ? '#94a3b8' : getPrimaryStroke()}
                style={{ fontSize: '10px' }}
              />
              <YAxis 
                yAxisId="left"
                stroke={theme === 'retro' ? '#22d3ee' : theme === 'terminal' ? '#22c55e' : '#16a34a'}
                style={{ fontSize: '10px' }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="#FF6B35"
                style={{ fontSize: '10px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: theme === 'modern' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.9)', 
                  border: `1px solid ${getPrimaryStroke()}`,
                  borderRadius: '8px',
                  color: theme === 'modern' ? '#000' : '#fff'
                }}
              />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="battery" 
                stroke={theme === 'terminal' ? '#22c55e' : '#16a34a'} 
                strokeWidth={2}
                dot={false}
                name="Battery %"
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="temperature" 
                stroke="#FF6B35" 
                strokeWidth={2}
                dot={false}
                name="Temperature °C"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Stability Timeline */}
        <div className={`${getContainerClass()} rounded-xl p-5`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className={getTextColor()}>Stability Metrics</h2>
              <p className={`${getSubtextColor()} text-sm mt-1`}>Uptime tracking</p>
            </div>
            <div className={`flex items-center gap-2 ${theme === 'retro' ? 'text-pink-400' : 'text-red-600'}`}>
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">{stabilityEvents.reduce((acc, curr) => acc + curr.events, 0)} events</span>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={stabilityEvents}>
              <defs>
                <linearGradient id="uptimeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={getPrimaryStroke()} stopOpacity={0.4}/>
                  <stop offset="95%" stopColor={getPrimaryStroke()} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={getGridColor()} />
              <XAxis 
                dataKey="time" 
                stroke={theme === 'modern' ? '#94a3b8' : getPrimaryStroke()}
                style={{ fontSize: '10px' }}
              />
              <YAxis 
                stroke={theme === 'modern' ? '#94a3b8' : getPrimaryStroke()}
                style={{ fontSize: '10px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: theme === 'modern' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.9)', 
                  border: `1px solid ${getPrimaryStroke()}`,
                  borderRadius: '8px',
                  color: theme === 'modern' ? '#000' : '#fff'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="uptime" 
                stroke={getPrimaryStroke()} 
                strokeWidth={2}
                fill="url(#uptimeGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}