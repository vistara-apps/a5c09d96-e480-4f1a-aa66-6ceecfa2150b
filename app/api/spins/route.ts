import { NextRequest, NextResponse } from 'next/server';
import { spinDb, userDb, tipDb, rewardDb, dailyDb } from '@/lib/database';
import { Spin, SpinResult } from '@/lib/types';
import { generateId, canSpinToday, calculateStreak } from '@/lib/utils';
import { getRandomReward } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const spinId = searchParams.get('spinId');

    if (spinId) {
      const spin = await spinDb.get(spinId);
      if (!spin) {
        return NextResponse.json({ error: 'Spin not found' }, { status: 404 });
      }
      return NextResponse.json(spin);
    }

    if (userId) {
      const spins = await spinDb.getByUser(userId);
      return NextResponse.json(spins);
    }

    return NextResponse.json({ error: 'userId or spinId parameter required' }, { status: 400 });
  } catch (error) {
    console.error('Error fetching spins:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Get user
    const user = await userDb.get(userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check if user can spin today
    if (!canSpinToday(user)) {
      return NextResponse.json({ error: 'Already spun today' }, { status: 400 });
    }

    // Check if user has already spun today in database
    const hasSpunToday = await dailyDb.hasUserSpunToday(userId);
    if (hasSpunToday) {
      return NextResponse.json({ error: 'Already spun today' }, { status: 400 });
    }

    // Get random tip and reward
    const tip = await tipDb.getRandom();
    const rewardTemplate = getRandomReward();

    if (!tip) {
      return NextResponse.json({ error: 'No tips available' }, { status: 500 });
    }

    // Calculate new streak
    const newStreak = calculateStreak(user, new Date());

    // Create reward with bonus points for streaks
    let bonusPoints = 0;
    if (rewardTemplate.type === 'points') {
      bonusPoints = Math.floor(newStreak * 50); // 50 bonus points per streak day
    }

    const reward = {
      ...rewardTemplate,
      rewardId: generateId(),
      userId,
      createdAt: new Date(),
      value: rewardTemplate.type === 'points' ? (rewardTemplate.value as number) + bonusPoints : rewardTemplate.value,
    };

    // Update user points
    const newTotalPoints = user.totalPoints + (reward.type === 'points' ? reward.value as number : 50);
    await userDb.updatePoints(userId, newTotalPoints);
    await userDb.updateStreak(userId, newStreak, new Date());

    // Create spin record
    const spin: Spin = {
      spinId: generateId(),
      userId,
      tipId: tip.tipId,
      rewardId: reward.rewardId,
      timestamp: new Date(),
    };

    // Save to database
    await spinDb.set(spin);
    await rewardDb.set(reward);
    await dailyDb.recordSpin(userId);

    // Return spin result
    const result: SpinResult = {
      tip,
      reward,
      newStreak,
      totalPoints: newTotalPoints,
    };

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('Error creating spin:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

