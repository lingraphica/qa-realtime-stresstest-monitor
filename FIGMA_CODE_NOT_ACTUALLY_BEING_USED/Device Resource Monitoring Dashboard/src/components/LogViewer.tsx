import { useEffect, useRef } from 'react';
import { Theme } from './ThemeSwitcher';

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
}

interface LogViewerProps {
  logs: LogEntry[];
  theme: Theme;
}

export function LogViewer({ logs, theme }: LogViewerProps) {
  // Removed auto-scroll functionality

  const getThemeClasses = () => {
    switch (theme) {
      case 'terminal':
        return {
          container: 'bg-black/90 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]',
          text: 'text-green-300 font-mono',
          title: 'text-green-400',
        };
      default:
        return {
          container: 'bg-slate-900 border border-slate-700 shadow-lg',
          text: 'text-slate-300 font-mono',
          title: 'text-slate-400',
        };
    }
  };

  const classes = getThemeClasses();

  const getLevelColor = (level: string) => {
    if (theme === 'terminal') {
      switch (level) {
        case 'error': return 'text-red-400';
        case 'warn': return 'text-yellow-400';
        case 'debug': return 'text-cyan-400';
        default: return 'text-green-400';
      }
    }
    switch (level) {
      case 'error': return 'text-red-400';
      case 'warn': return 'text-orange-400';
      case 'debug': return 'text-blue-400';
      default: return 'text-slate-300';
    }
  };

  const getLevelPrefix = (level: string) => {
    switch (level) {
      case 'error': return '[ERROR]';
      case 'warn': return '[WARN] ';
      case 'debug': return '[DEBUG]';
      default: return '[INFO] ';
    }
  };

  return (
    <div className={`${classes.container} rounded-xl p-4`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className={classes.title}>System Logs</h3>
        <span className={`text-xs ${classes.text} opacity-60`}>
          {logs.length} entries
        </span>
      </div>
      <div className="bg-black/40 rounded-lg p-3 h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-pink-500 scrollbar-track-transparent">
        {logs.map((log, index) => (
          <div key={index} className={`${classes.text} text-xs mb-1.5 leading-relaxed`}>
            <span className="opacity-60">{log.timestamp}</span>
            {' '}
            <span className={getLevelColor(log.level)}>{getLevelPrefix(log.level)}</span>
            {' '}
            <span>{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}