'use client';

import { Reward } from '@/lib/types';
import { Gift, Trophy, Coins, Ticket } from 'lucide-react';

interface RewardNotificationProps {
  reward: Reward;
  isVisible: boolean;
}

export function RewardNotification({ reward, isVisible }: RewardNotificationProps) {
  if (!isVisible) return null;

  const getRewardIcon = () => {
    switch (reward.type) {
      case 'points':
        return <Coins className="w-8 h-8 text-accent" />;
      case 'coupon':
        return <Ticket className="w-8 h-8 text-accent" />;
      case 'badge':
        return <Trophy className="w-8 h-8 text-accent" />;
      case 'crypto':
        return <Gift className="w-8 h-8 text-accent" />;
      default:
        return <Gift className="w-8 h-8 text-accent" />;
    }
  };

  const getRewardValue = () => {
    if (reward.type === 'points') {
      return `+${reward.value} Points`;
    }
    if (reward.type === 'coupon') {
      return `Code: ${reward.value}`;
    }
    return reward.value.toString();
  };

  return (
    <div className="reward-notification max-w-md mx-auto text-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="p-4 bg-accent bg-opacity-20 rounded-full">
          {getRewardIcon()}
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-text-primary mb-2">
            🎉 Reward Earned!
          </h3>
          <p className="text-accent font-bold text-lg">
            {getRewardValue()}
          </p>
          <p className="text-text-secondary text-sm mt-2">
            {reward.description}
          </p>
        </div>
        
        {reward.type === 'coupon' && (
          <button 
            onClick={() => navigator.clipboard.writeText(reward.value.toString())}
            className="btn-secondary text-sm"
          >
            Copy Code
          </button>
        )}
      </div>
    </div>
  );
}
