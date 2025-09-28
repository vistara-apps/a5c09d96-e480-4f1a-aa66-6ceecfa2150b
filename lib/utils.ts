import { User } from './types';

export function canSpinToday(user: User | null): boolean {
  if (!user || !user.lastSpinDate) return true;
  
  const today = new Date();
  const lastSpin = new Date(user.lastSpinDate);
  
  return today.toDateString() !== lastSpin.toDateString();
}

export function calculateStreak(user: User | null, lastSpinDate: Date): number {
  if (!user) return 1;
  
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const lastSpin = new Date(user.lastSpinDate || 0);
  
  // If last spin was yesterday, continue streak
  if (lastSpin.toDateString() === yesterday.toDateString()) {
    return user.streakCount + 1;
  }
  
  // If last spin was today (shouldn't happen with canSpinToday check), maintain streak
  if (lastSpin.toDateString() === today.toDateString()) {
    return user.streakCount;
  }
  
  // Otherwise, reset streak
  return 1;
}

export function formatPoints(points: number): string {
  if (points >= 1000000) {
    return `${(points / 1000000).toFixed(1)}M`;
  }
  if (points >= 1000) {
    return `${(points / 1000).toFixed(1)}K`;
  }
  return points.toString();
}

export function getCategoryColor(category: string): string {
  const colors = {
    productivity: '#4ecdc4',
    finance: '#ffd700',
    tech: '#45b7d1',
    wellness: '#96ceb4',
    crypto: '#ff9f43',
    business: '#5f27cd',
  };
  return colors[category as keyof typeof colors] || '#4ecdc4';
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}
