export interface User {
  userId: string;
  email?: string;
  displayName: string;
  createdAt: Date;
  lastSpinDate?: Date;
  streakCount: number;
  totalPoints: number;
  linkedWalletAddress?: string;
}

export interface Tip {
  tipId: string;
  content: string;
  category: 'productivity' | 'finance' | 'tech' | 'wellness' | 'crypto' | 'business';
  isSponsored: boolean;
  sponsoredBy?: string;
}

export interface Reward {
  rewardId: string;
  userId: string;
  type: 'coupon' | 'points' | 'badge' | 'crypto';
  value: string | number;
  createdAt: Date;
  status: 'claimed' | 'redeemed' | 'expired';
  description: string;
}

export interface Spin {
  spinId: string;
  userId: string;
  tipId: string;
  rewardId: string;
  timestamp: Date;
}

export interface SpinResult {
  tip: Tip;
  reward: Reward;
  newStreak: number;
  totalPoints: number;
}
