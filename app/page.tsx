'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { AppShell } from './components/AppShell';
import { AuthGate } from './components/AuthGate';
import { SpinWheel } from './components/SpinWheel';
import { TipCard } from './components/TipCard';
import { RewardNotification } from './components/RewardNotification';
import { StreakCounter } from './components/StreakCounter';
import { User, SpinResult } from '@/lib/types';
import { canSpinToday, calculateStreak, generateId } from '@/lib/utils';
import { getRandomTip, getRandomReward } from '@/lib/data';

export default function HomePage() {
  const { address } = useAccount();
  const [user, setUser] = useState<User | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<SpinResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Initialize or load user data
  useEffect(() => {
    if (address) {
      const savedUser = localStorage.getItem(`user_${address}`);
      if (savedUser) {
        const userData = JSON.parse(savedUser);
        setUser({
          ...userData,
          lastSpinDate: userData.lastSpinDate ? new Date(userData.lastSpinDate) : undefined,
          createdAt: new Date(userData.createdAt),
        });
      } else {
        // Create new user
        const newUser: User = {
          userId: generateId(),
          displayName: address.slice(0, 6) + '...' + address.slice(-4),
          createdAt: new Date(),
          streakCount: 0,
          totalPoints: 0,
          linkedWalletAddress: address,
        };
        setUser(newUser);
        localStorage.setItem(`user_${address}`, JSON.stringify(newUser));
      }
    }
  }, [address]);

  const handleSpin = async () => {
    if (!user || !canSpinToday(user)) return;

    setIsSpinning(true);
    setShowResult(false);

    // Simulate spin duration
    setTimeout(() => {
      const tip = getRandomTip();
      const rewardTemplate = getRandomReward();
      const newStreak = calculateStreak(user, new Date());
      
      const reward = {
        ...rewardTemplate,
        rewardId: generateId(),
        userId: user.userId,
        createdAt: new Date(),
      };

      // Bonus points for streaks
      let bonusPoints = 0;
      if (reward.type === 'points') {
        bonusPoints = Math.floor(newStreak * 50); // 50 bonus points per streak day
        reward.value = (reward.value as number) + bonusPoints;
      }

      const newTotalPoints = user.totalPoints + (reward.type === 'points' ? reward.value as number : 50);

      const result: SpinResult = {
        tip,
        reward,
        newStreak,
        totalPoints: newTotalPoints,
      };

      // Update user data
      const updatedUser: User = {
        ...user,
        lastSpinDate: new Date(),
        streakCount: newStreak,
        totalPoints: newTotalPoints,
      };

      setUser(updatedUser);
      setSpinResult(result);
      localStorage.setItem(`user_${address}`, JSON.stringify(updatedUser));
      
      setIsSpinning(false);
      setShowResult(true);
    }, 3000);
  };

  const canSpin = user ? canSpinToday(user) : false;

  return (
    <AppShell>
      <AuthGate>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* User Stats */}
          {user && (
            <StreakCounter 
              streak={user.streakCount} 
              totalPoints={user.totalPoints}
            />
          )}

          {/* Spin Wheel */}
          <div className="text-center">
            <SpinWheel
              onSpin={handleSpin}
              isSpinning={isSpinning}
              canSpin={canSpin}
            />
          </div>

          {/* Results */}
          {showResult && spinResult && (
            <div className="space-y-8">
              <TipCard tip={spinResult.tip} isVisible={showResult} />
              <RewardNotification reward={spinResult.reward} isVisible={showResult} />
            </div>
          )}

          {/* Welcome Message */}
          {!showResult && !isSpinning && (
            <div className="text-center glass-card p-8 max-w-2xl mx-auto rounded-xl">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready for your daily dose of awesome?
              </h2>
              <p className="text-text-secondary text-lg">
                Spin the wheel to discover a valuable insight and earn rewards. 
                Build your streak by coming back every day!
              </p>
            </div>
          )}
        </div>
      </AuthGate>
    </AppShell>
  );
}
