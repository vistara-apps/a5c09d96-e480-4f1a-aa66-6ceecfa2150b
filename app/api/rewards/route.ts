import { NextRequest, NextResponse } from 'next/server';
import { rewardDb } from '@/lib/database';
import { Reward } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const rewardId = searchParams.get('rewardId');

    if (rewardId) {
      const reward = await rewardDb.get(rewardId);
      if (!reward) {
        return NextResponse.json({ error: 'Reward not found' }, { status: 404 });
      }
      return NextResponse.json(reward);
    }

    if (userId) {
      const rewards = await rewardDb.getByUser(userId);
      return NextResponse.json(rewards);
    }

    return NextResponse.json({ error: 'userId or rewardId parameter required' }, { status: 400 });
  } catch (error) {
    console.error('Error fetching rewards:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { rewardId, status } = body;

    if (!rewardId || !status) {
      return NextResponse.json({ error: 'Reward ID and status are required' }, { status: 400 });
    }

    const validStatuses: Reward['status'][] = ['claimed', 'redeemed', 'expired'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const reward = await rewardDb.get(rewardId);
    if (!reward) {
      return NextResponse.json({ error: 'Reward not found' }, { status: 404 });
    }

    await rewardDb.updateStatus(rewardId, status);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating reward:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

