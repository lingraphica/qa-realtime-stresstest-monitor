import { Activity, Smartphone, Package } from 'lucide-react';

interface HeaderProps {
  deviceInfo: {
    model: string;
    deviceId: string;
    appPackage: string;
  };
  testStatus: 'running' | 'complete' | 'error' | 'idle';
  isLive: boolean;
  onToggleLive: () => void;
}

const statusConfig = {
  running: { bg: 'bg-blue-600', text: 'Running', pulse: true },
  complete: { bg: 'bg-green-600', text: 'Complete', pulse: false },
  error: { bg: 'bg-orange-600', text: 'Error', pulse: false },
  idle: { bg: 'bg-slate-400', text: 'Idle', pulse: false },
};

export function Header({ deviceInfo, testStatus, isLive, onToggleLive }: HeaderProps) {
  const status = statusConfig[testStatus];

  return (
    <header className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-slate-900">Device Stress Test Dashboard</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.bg} bg-opacity-10`}>
                <div className={`w-2 h-2 rounded-full ${status.bg} ${status.pulse ? 'animate-pulse' : ''}`} />
                <span className={`text-xs ${status.bg.replace('bg-', 'text-')}`}>{status.text}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={onToggleLive}
            className={`px-5 py-2.5 rounded-lg transition-all shadow-sm ${
              isLive
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {isLive ? 'Live' : 'Paused'}
          </button>
          
          <div className="flex flex-col gap-1.5 text-right">
            <div className="flex items-center gap-2 text-slate-700">
              <Smartphone className="w-4 h-4" />
              <span className="text-sm">{deviceInfo.model}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <Package className="w-4 h-4" />
              <span className="text-xs">{deviceInfo.appPackage}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}