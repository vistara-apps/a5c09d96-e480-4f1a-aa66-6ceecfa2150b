import { NextRequest, NextResponse } from 'next/server';
import { leaderboardDb } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');
    const userId = searchParams.get('userId');

    if (userId) {
      const rank = await leaderboardDb.getUserRank(userId);
      return NextResponse.json({ rank });
    }

    const leaderboard = await leaderboardDb.getTopUsers(limit);
    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

