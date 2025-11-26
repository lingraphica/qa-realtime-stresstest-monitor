import { Terminal, Palette } from 'lucide-react';

export type Theme = 'terminal' | 'modern';

interface ThemeSwitcherProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  const themes = [
    { id: 'terminal' as Theme, name: 'Terminal', icon: Terminal, color: 'from-green-500 to-emerald-600' },
    { id: 'modern' as Theme, name: 'Modern', icon: Palette, color: 'from-blue-500 to-indigo-600' },
  ];

  return (
    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-1.5 border border-white/20">
      {themes.map((theme) => {
        const Icon = theme.icon;
        const isActive = currentTheme === theme.id;
        
        return (
          <button
            key={theme.id}
            onClick={() => onThemeChange(theme.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-all ${
              isActive
                ? `bg-gradient-to-r ${theme.color} text-white shadow-lg scale-105`
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
            title={theme.name}
          >
            <Icon className="w-4 h-4" />
            <span className="text-xs hidden sm:inline">{theme.name}</span>
          </button>
        );
      })}
    </div>
  );
}