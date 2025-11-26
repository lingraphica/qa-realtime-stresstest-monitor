import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Server, Activity, Globe, Cpu, HardDrive } from 'lucide-react';

// Mock data generators
const generateTransactionData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: `${String(i).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    value: 20 + Math.random() * 60 + Math.sin(i / 3) * 20,
  }));
};

const generateErrorData = () => {
  return Array.from({ length: 15 }, (_, i) => ({
    time: `${String(i).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    errors: Math.random() * 30,
  }));
};

const generateThroughputData = () => {
  return Array.from({ length: 6 }, (_, i) => ({
    label: `Q${i + 1}`,
    value: 200 + Math.random() * 300,
  }));
};

const generateLatencyData = () => {
  return Array.from({ length: 15 }, (_, i) => ({
    time: i,
    latency: 5 + Math.random() * 10,
  }));
};

const generateServerData = () => {
  const processes = ['nginx', 'node', 'redis', 'mysql', 'postgres', 'apache', 'mongodb', 'elastic'];
  return processes.map((name, i) => ({
    name,
    pid: 1000 + i,
    cpu: (Math.random() * 100).toFixed(1),
    memory: (Math.random() * 100).toFixed(1),
  }));
};

const generateLogEntries = () => {
  const levels = ['INFO', 'WARN', 'ERROR', 'DEBUG'];
  const messages = [
    'Database connection established',
    'API request processed',
    'Cache invalidated',
    'User authentication success',
    'Background job completed',
    'SSL certificate renewed',
    'Memory threshold warning',
    'Network latency spike detected',
  ];
  
  return Array.from({ length: 12 }, (_, i) => {
    const level = levels[Math.floor(Math.random() * levels.length)];
    const message = messages[Math.floor(Math.random() * messages.length)];
    const timestamp = new Date(Date.now() - (11 - i) * 5000).toLocaleTimeString();
    return { level, message, timestamp };
  });
};

export default function TerminalDashboard() {
  const [transactionData, setTransactionData] = useState(generateTransactionData());
  const [errorData, setErrorData] = useState(generateErrorData());
  const [throughputData, setThroughputData] = useState(generateThroughputData());
  const [latencyData, setLatencyData] = useState(generateLatencyData());
  const [serverData, setServerData] = useState(generateServerData());
  const [logs, setLogs] = useState(generateLogEntries());
  const [deploymentProgress, setDeploymentProgress] = useState(40);

  useEffect(() => {
    const interval = setInterval(() => {
      setTransactionData(generateTransactionData());
      setErrorData(generateErrorData());
      setThroughputData(generateThroughputData());
      setLatencyData(generateLatencyData());
      setServerData(generateServerData());
      setLogs(generateLogEntries());
      setDeploymentProgress(Math.floor(Math.random() * 100));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR': return 'text-red-400';
      case 'WARN': return 'text-yellow-400';
      case 'INFO': return 'text-green-400';
      case 'DEBUG': return 'text-cyan-400';
      default: return 'text-green-400';
    }
  };

  return (
    <div className="min-h-screen bg-black p-2 font-mono text-green-400">
      <div className="max-w-[1600px] mx-auto space-y-2">
        {/* Header */}
        <div className="border border-green-500 p-2 bg-green-950/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5" />
              <span className="text-sm">SYSTEM MONITOR v2.4.1</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span>TEST RUNTIME: 47h 13m 22s</span>
              <span className="animate-pulse">● LIVE</span>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-2">
          {/* Total Transactions - Large Chart */}
          <div className="col-span-5 border border-green-500 bg-green-950/10 p-3">
            <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
              ┌─ MEMORY USAGE OVER TIME ─────────────────────────────┐
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={transactionData}>
                <defs>
                  <linearGradient id="transactionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#22c55e30" />
                <XAxis 
                  dataKey="time" 
                  stroke="#22c55e" 
                  tick={{ fontSize: 10, fill: '#22c55e' }}
                  tickLine={{ stroke: '#22c55e' }}
                />
                <YAxis 
                  stroke="#22c55e" 
                  tick={{ fontSize: 10, fill: '#22c55e' }}
                  tickLine={{ stroke: '#22c55e' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#000', 
                    border: '1px solid #22c55e',
                    color: '#22c55e',
                    fontSize: '11px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#22c55e" 
                  strokeWidth={2}
                  fill="url(#transactionGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Error Rate */}
          <div className="col-span-7 border border-green-500 bg-green-950/10 p-3">
            <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
              ┌─ BATTERY DRAIN RATE ─────────────────────────────────┐
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={errorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#22c55e30" />
                <XAxis 
                  dataKey="time" 
                  stroke="#22c55e" 
                  tick={{ fontSize: 10, fill: '#22c55e' }}
                />
                <YAxis 
                  stroke="#22c55e" 
                  tick={{ fontSize: 10, fill: '#22c55e' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#000', 
                    border: '1px solid #ef4444',
                    color: '#ef4444',
                    fontSize: '11px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="errors" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Servers Location - Map Placeholder */}
          <div className="col-span-5 border border-green-500 bg-green-950/10 p-3">
            <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
              ┌─ TEST DEVICE LOCATIONS (USA) ────────────────────────┐
            </div>
            <div className="h-[200px] flex items-center justify-center relative overflow-hidden">
              <pre className="text-[8px] leading-tight opacity-70 text-green-400">
{`
           •MAINE
      •WASH    •MINN       •VT  •NH
        •                       •MASS
      •OREGON  •MONTANA    •WI  •NY  •RI
                                 •CONN
         •IDAHO •WYO  •SD  •MICH     •PA  •NJ
                           •IOWA      •   •MD
    •NEVADA  •UTAH  •COLO  •IL  •IN  •OH  •WV  •VA
                                             •
       •CALIF    •ARIZ  •NM  •KS  •MO  •KY  •NC
                                   •TN  •
                    •TX        •ARK  •SC
                      •            •AL  •GA
                        •LA  •MS
                                        •FLORIDA

    ════════════════════════════════════════════════════
    ACTIVE DEVICES: 24         TEST REGIONS: 8
    NETWORK STATUS: OPTIMAL    CONNECTIVITY: 99.7%`}
              </pre>
              <div className="absolute top-2 right-2 flex gap-2">
                <Globe className="w-4 h-4 text-green-400 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Server Utilization Table & Throughput */}
          <div className="col-span-7 space-y-2">
            {/* Server Utilization */}
            <div className="border border-green-500 bg-green-950/10 p-3">
              <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
                ┌─ DEVICE RESOURCE UTILIZATION (%) ────────────────┐
              </div>
              <div className="overflow-auto max-h-[120px]">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-green-500/30">
                      <th className="text-left py-1">Process</th>
                      <th className="text-right py-1">PID</th>
                      <th className="text-right py-1">CPU (%)</th>
                      <th className="text-right py-1">Memory</th>
                    </tr>
                  </thead>
                  <tbody>
                    {serverData.map((row, i) => (
                      <tr key={i} className="border-b border-green-500/20 hover:bg-green-500/10">
                        <td className="py-1">{row.name}</td>
                        <td className="text-right">{row.pid}</td>
                        <td className="text-right text-cyan-400">{row.cpu}</td>
                        <td className="text-right text-yellow-400">{row.memory}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Throughput */}
            <div className="border border-green-500 bg-green-950/10 p-3">
              <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
                ┌─ NETWORK THROUGHPUT (Mbps) ──────────────────────┐
              </div>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={throughputData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#22c55e30" />
                  <XAxis 
                    dataKey="label" 
                    stroke="#22c55e" 
                    tick={{ fontSize: 10, fill: '#22c55e' }}
                  />
                  <YAxis 
                    stroke="#22c55e" 
                    tick={{ fontSize: 10, fill: '#22c55e' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#000', 
                      border: '1px solid #22c55e',
                      color: '#22c55e',
                      fontSize: '11px'
                    }}
                  />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Server Log */}
          <div className="col-span-5 border border-green-500 bg-green-950/10 p-3">
            <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
              ┌─ DEVICE TEST LOG ────────────────────────────────────┐
            </div>
            <div className="h-[180px] overflow-auto text-[10px] space-y-1">
              {logs.map((log, i) => (
                <div key={i} className="leading-tight">
                  <span className="text-green-600">[{log.timestamp}]</span>
                  {' '}
                  <span className={getLevelColor(log.level)}>[{log.level}]</span>
                  {' '}
                  <span className="text-green-400">{log.message}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Network Latency */}
          <div className="col-span-4 border border-green-500 bg-green-950/10 p-3">
            <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
              ┌─ Network Latency (ms) ───────────────────────────────┐
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={latencyData}>
                <defs>
                  <linearGradient id="latencyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#22c55e30" />
                <XAxis 
                  dataKey="time" 
                  stroke="#22c55e" 
                  tick={{ fontSize: 10, fill: '#22c55e' }}
                />
                <YAxis 
                  stroke="#22c55e" 
                  tick={{ fontSize: 10, fill: '#22c55e' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#000', 
                    border: '1px solid #06b6d4',
                    color: '#06b6d4',
                    fontSize: '11px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#06b6d4" 
                  strokeWidth={2}
                  fill="url(#latencyGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Deployment Progress & Hexagons & Network */}
          <div className="col-span-3 space-y-2">
            {/* Deployment Progress */}
            <div className="border border-green-500 bg-green-950/10 p-3">
              <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
                ┌─ TEST COMPLETION ────────┐
              </div>
              <div className="flex flex-col items-center justify-center h-[80px]">
                <div className="text-3xl mb-2 text-purple-400">{deploymentProgress}%</div>
                <div className="w-full bg-green-950/40 h-3 rounded-full overflow-hidden border border-green-500/50">
                  <div 
                    className="h-full bg-purple-500 transition-all duration-500"
                    style={{ width: `${deploymentProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Hexagons */}
            <div className="border border-green-500 bg-green-950/10 p-3">
              <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
                ┌─ STABILITY SCORE ────────┐
              </div>
              <div className="flex items-center justify-center h-[80px]">
                <div className="grid grid-cols-3 gap-1">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div 
                      key={i}
                      className="w-6 h-6 border border-blue-500 bg-blue-500/20 flex items-center justify-center text-[8px] text-blue-400"
                    >
                      {Math.floor(Math.random() * 100)}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Network */}
            <div className="border border-green-500 bg-green-950/10 p-3">
              <div className="text-xs mb-2 border-b border-green-500/30 pb-1">
                ┌─ DATA TRANSFER ──────────┐
              </div>
              <div className="flex flex-col items-center justify-center h-[40px] text-[10px]">
                <div className="flex gap-2">
                  <span className="text-cyan-400">RX: 1.2GB</span>
                  <span className="text-yellow-400">TX: 847MB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border border-green-500 p-2 bg-green-950/20 text-xs flex items-center justify-between">
          <span>root@device-stress-test:~$</span>
          <div className="flex gap-4">
            <span>CPU: {(Math.random() * 40 + 20).toFixed(1)}%</span>
            <span>MEM: {(Math.random() * 30 + 40).toFixed(1)}%</span>
            <span>DISK: 67.2%</span>
          </div>
        </div>
      </div>
    </div>
  );
}