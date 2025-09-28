'use client';

import { Flame } from 'lucide-react';

interface StreakCounterProps {
  streak: number;
  totalPoints: number;
}

export function StreakCounter({ streak, totalPoints }: StreakCounterProps) {
  return (
    <div className="flex items-center justify-center space-x-6">
      <div className="streak-counter">
        <Flame className={`w-6 h-6 ${streak > 0 ? 'text-accent' : 'text-text-secondary'}`} />
        <span className="text-text-primary font-bold">
          {streak} day{streak !== 1 ? 's' : ''}
        </span>
      </div>
      
      <div className="streak-counter">
        <span className="text-accent font-bold text-lg">
          {totalPoints.toLocaleString()}
        </span>
        <span className="text-text-secondary text-sm">points</span>
      </div>
    </div>
  );
}
