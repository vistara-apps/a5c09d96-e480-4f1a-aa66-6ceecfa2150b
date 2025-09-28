'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';
import { Palette } from 'lucide-react';

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'default', name: 'Finance Pro', description: 'Dark navy with gold accents' },
    { id: 'celo', name: 'CELO', description: 'Black with yellow highlights' },
    { id: 'solana', name: 'Solana', description: 'Purple gradient theme' },
    { id: 'base', name: 'Base', description: 'Base blue official theme' },
    { id: 'coinbase', name: 'Coinbase', description: 'Coinbase navy theme' },
  ];

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Palette className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold text-text-primary">Theme Preview</h1>
          </div>
          <p className="text-text-secondary">
            Choose your preferred theme for the Daily Dose of Awesome experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((themeOption) => (
            <button
              key={themeOption.id}
              onClick={() => setTheme(themeOption.id as any)}
              className={`glass-card p-6 rounded-xl text-left transition-all duration-300 hover:scale-105 ${
                theme === themeOption.id ? 'ring-2 ring-accent' : ''
              }`}
            >
              <h3 className="text-xl font-bold text-text-primary mb-2">
                {themeOption.name}
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                {themeOption.description}
              </p>
              
              {/* Theme Preview Colors */}
              <div className="flex space-x-2">
                <div className="w-6 h-6 rounded-full bg-bg border-2 border-accent"></div>
                <div className="w-6 h-6 rounded-full bg-surface"></div>
                <div className="w-6 h-6 rounded-full bg-accent"></div>
                <div className="w-6 h-6 rounded-full bg-primary"></div>
              </div>
              
              {theme === themeOption.id && (
                <div className="mt-4 text-accent text-sm font-medium">
                  ✓ Currently Active
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Demo Components */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-text-primary text-center">
            Component Preview
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-bold text-text-primary mb-4">Buttons</h3>
              <div className="space-y-3">
                <button className="btn-primary w-full">Primary Button</button>
                <button className="btn-secondary w-full">Secondary Button</button>
              </div>
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-bold text-text-primary mb-4">Cards</h3>
              <div className="metric-card p-4">
                <div className="text-accent font-bold text-2xl">1,234</div>
                <div className="text-text-secondary text-sm">Total Points</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
