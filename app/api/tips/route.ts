import { NextRequest, NextResponse } from 'next/server';
import { tipDb } from '@/lib/database';
import { Tip } from '@/lib/types';
import { generateId } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tipId = searchParams.get('tipId');
    const sponsored = searchParams.get('sponsored');

    if (tipId) {
      const tip = await tipDb.get(tipId);
      if (!tip) {
        return NextResponse.json({ error: 'Tip not found' }, { status: 404 });
      }
      return NextResponse.json(tip);
    }

    if (sponsored === 'true') {
      const sponsoredTips = await tipDb.getSponsored();
      return NextResponse.json(sponsoredTips);
    }

    // Get all tips
    const tips = await tipDb.getAll();
    return NextResponse.json(tips);
  } catch (error) {
    console.error('Error fetching tips:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, category, isSponsored, sponsoredBy } = body;

    // Validate required fields
    if (!content || !category) {
      return NextResponse.json({ error: 'Content and category are required' }, { status: 400 });
    }

    // Validate category
    const validCategories = ['productivity', 'finance', 'tech', 'wellness', 'crypto', 'business'];
    if (!validCategories.includes(category)) {
      return NextResponse.json({ error: 'Invalid category' }, { status: 400 });
    }

    // Create new tip
    const newTip: Tip = {
      tipId: generateId(),
      content,
      category: category as Tip['category'],
      isSponsored: isSponsored || false,
      sponsoredBy: isSponsored ? sponsoredBy : undefined,
    };

    await tipDb.set(newTip);
    return NextResponse.json(newTip, { status: 201 });
  } catch (error) {
    console.error('Error creating tip:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { tipId, ...updates } = body;

    if (!tipId) {
      return NextResponse.json({ error: 'Tip ID is required' }, { status: 400 });
    }

    const existingTip = await tipDb.get(tipId);
    if (!existingTip) {
      return NextResponse.json({ error: 'Tip not found' }, { status: 404 });
    }

    // Validate category if provided
    if (updates.category) {
      const validCategories = ['productivity', 'finance', 'tech', 'wellness', 'crypto', 'business'];
      if (!validCategories.includes(updates.category)) {
        return NextResponse.json({ error: 'Invalid category' }, { status: 400 });
      }
    }

    // Update tip
    const updatedTip: Tip = {
      ...existingTip,
      ...updates,
      tipId, // Ensure tipId doesn't change
    };

    await tipDb.set(updatedTip);
    return NextResponse.json(updatedTip);
  } catch (error) {
    console.error('Error updating tip:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

