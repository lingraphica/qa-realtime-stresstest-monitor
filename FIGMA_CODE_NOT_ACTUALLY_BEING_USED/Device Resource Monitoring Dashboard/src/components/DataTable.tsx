import { Theme } from './ThemeSwitcher';

interface DataRow {
  timestamp: string;
  test: string;
  metric: string;
  value: string | number;
  status: 'success' | 'warning' | 'error';
}

interface DataTableProps {
  data: DataRow[];
  theme: Theme;
}

export function DataTable({ data, theme }: DataTableProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'terminal':
        return {
          container: 'bg-black/80 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]',
          header: 'bg-green-950 text-green-400 border-b-2 border-green-500 font-mono',
          row: 'border-b border-green-500/30 hover:bg-green-500/10 font-mono',
          text: 'text-green-300',
        };
      default:
        return {
          container: 'bg-white border border-slate-200 shadow-lg',
          header: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-b',
          row: 'border-b border-slate-200 hover:bg-blue-50',
          text: 'text-slate-900',
        };
    }
  };

  const classes = getThemeClasses();

  const getStatusColor = (status: string) => {
    if (theme === 'terminal') {
      return status === 'success' ? 'text-green-400' : status === 'warning' ? 'text-yellow-400' : 'text-red-400';
    }
    return status === 'success' ? 'text-green-600' : status === 'warning' ? 'text-orange-600' : 'text-red-600';
  };

  return (
    <div className={`${classes.container} rounded-xl overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={classes.header}>
              <th className="px-4 py-3 text-left text-xs uppercase tracking-wider">Timestamp</th>
              <th className="px-4 py-3 text-left text-xs uppercase tracking-wider">Test</th>
              <th className="px-4 py-3 text-left text-xs uppercase tracking-wider">Metric</th>
              <th className="px-4 py-3 text-right text-xs uppercase tracking-wider">Value</th>
              <th className="px-4 py-3 text-center text-xs uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className={classes.row}>
                <td className={`px-4 py-3 text-xs ${classes.text}`}>{row.timestamp}</td>
                <td className={`px-4 py-3 text-sm ${classes.text}`}>{row.test}</td>
                <td className={`px-4 py-3 text-sm ${classes.text}`}>{row.metric}</td>
                <td className={`px-4 py-3 text-sm text-right ${classes.text}`}>{row.value}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-1 rounded text-xs uppercase ${getStatusColor(row.status)}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}