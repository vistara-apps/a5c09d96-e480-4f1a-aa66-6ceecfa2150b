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
import { canSpinToday } from '@/lib/utils';

export default function HomePage() {
  const { address } = useAccount();
  const [user, setUser] = useState<User | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<SpinResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);

  // Initialize or load user data
  useEffect(() => {
    const loadUser = async () => {
      if (address) {
        try {
          // Try to get existing user
          const response = await fetch(`/api/users?userId=${address}`);
          if (response.ok) {
            const userData = await response.json();
            setUser({
              ...userData,
              lastSpinDate: userData.lastSpinDate ? new Date(userData.lastSpinDate) : undefined,
              createdAt: new Date(userData.createdAt),
            });
          } else {
            // Create new user
            const createResponse = await fetch('/api/users', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                displayName: address.slice(0, 6) + '...' + address.slice(-4),
                linkedWalletAddress: address,
              }),
            });

            if (createResponse.ok) {
              const newUser = await createResponse.json();
              setUser({
                ...newUser,
                lastSpinDate: newUser.lastSpinDate ? new Date(newUser.lastSpinDate) : undefined,
                createdAt: new Date(newUser.createdAt),
              });
            }
          }
        } catch (error) {
          console.error('Error loading user:', error);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [address]);

  const handleSpin = async () => {
    if (!user || !canSpinToday(user)) return;

    setIsSpinning(true);
    setShowResult(false);

    try {
      const response = await fetch('/api/spins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.userId }),
      });

      if (response.ok) {
        const result = await response.json();
        setSpinResult(result);

        // Update local user state
        setUser(prev => prev ? {
          ...prev,
          lastSpinDate: new Date(),
          streakCount: result.newStreak,
          totalPoints: result.totalPoints,
        } : null);

        setIsSpinning(false);
        setShowResult(true);
      } else {
        const error = await response.json();
        console.error('Spin failed:', error);
        setIsSpinning(false);
        // Handle error (show toast, etc.)
      }
    } catch (error) {
      console.error('Error spinning:', error);
      setIsSpinning(false);
      // Handle error (show toast, etc.)
    }
  };

  const canSpin = user ? canSpinToday(user) : false;

  if (loading) {
    return (
      <AppShell>
        <AuthGate>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
              <p className="text-text-secondary mt-4">Loading your awesome experience...</p>
            </div>
          </div>
        </AuthGate>
      </AppShell>
    );
  }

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
