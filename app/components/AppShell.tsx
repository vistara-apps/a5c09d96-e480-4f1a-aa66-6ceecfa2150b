'use client';

import { ReactNode } from 'react';
import { Sparkles, Settings2 } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card mx-4 mt-4 p-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent rounded-lg">
              <Sparkles className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">
                Daily Dose of Awesome
              </h1>
              <p className="text-text-secondary text-sm">
                Spin for insights & rewards
              </p>
            </div>
          </div>
          
          <button
            onClick={() => {
              const themes = ['default', 'celo', 'solana', 'base', 'coinbase'];
              const currentIndex = themes.indexOf(theme);
              const nextTheme = themes[(currentIndex + 1) % themes.length];
              setTheme(nextTheme as any);
            }}
            className="p-2 hover:bg-surface rounded-lg transition-colors duration-200"
          >
            <Settings2 className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-text-secondary text-sm">
        <p>Built on Base • Powered by OnchainKit</p>
      </footer>
    </div>
  );
}
