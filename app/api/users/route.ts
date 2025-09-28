import { NextRequest, NextResponse } from 'next/server';
import { userDb } from '@/lib/database';
import { User } from '@/lib/types';
import { generateId } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (userId) {
      const user = await userDb.get(userId);
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
      return NextResponse.json(user);
    }

    // Get all users (admin only - should add auth check)
    const users = await userDb.getAll();
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, displayName, linkedWalletAddress } = body;

    // Validate required fields
    if (!displayName) {
      return NextResponse.json({ error: 'Display name is required' }, { status: 400 });
    }

    // Check if user with this wallet already exists
    if (linkedWalletAddress) {
      const existingUsers = await userDb.getAll();
      const existingUser = existingUsers.find(u => u.linkedWalletAddress === linkedWalletAddress);
      if (existingUser) {
        return NextResponse.json(existingUser);
      }
    }

    // Create new user
    const newUser: User = {
      userId: generateId(),
      email,
      displayName,
      createdAt: new Date(),
      streakCount: 0,
      totalPoints: 0,
      linkedWalletAddress,
    };

    await userDb.set(newUser);
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, ...updates } = body;

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const existingUser = await userDb.get(userId);
    if (!existingUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update user
    const updatedUser: User = {
      ...existingUser,
      ...updates,
      userId, // Ensure userId doesn't change
    };

    await userDb.set(updatedUser);
    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

