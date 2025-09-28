import { Redis } from '@upstash/redis';
import { User, Tip, Reward, Spin } from './types';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Database key prefixes
const KEYS = {
  USER: 'user:',
  TIP: 'tip:',
  REWARD: 'reward:',
  SPIN: 'spin:',
  LEADERBOARD: 'leaderboard:',
  USER_SPINS: 'user_spins:',
  USER_REWARDS: 'user_rewards:',
  DAILY_SPINS: 'daily_spins:',
};

// User operations
export const userDb = {
  async get(userId: string): Promise<User | null> {
    const data = await redis.get(`${KEYS.USER}${userId}`);
    return data ? JSON.parse(data as string) : null;
  },

  async set(user: User): Promise<void> {
    await redis.set(`${KEYS.USER}${user.userId}`, JSON.stringify(user));
  },

  async exists(userId: string): Promise<boolean> {
    return await redis.exists(`${KEYS.USER}${userId}`) === 1;
  },

  async getAll(): Promise<User[]> {
    const keys = await redis.keys(`${KEYS.USER}*`);
    if (keys.length === 0) return [];

    const users = await redis.mget(...keys);
    return users
      .filter(user => user !== null)
      .map(user => JSON.parse(user as string));
  },

  async updateStreak(userId: string, streak: number, lastSpinDate: Date): Promise<void> {
    const user = await this.get(userId);
    if (!user) return;

    user.streakCount = streak;
    user.lastSpinDate = lastSpinDate;
    await this.set(user);
  },

  async updatePoints(userId: string, points: number): Promise<void> {
    const user = await this.get(userId);
    if (!user) return;

    user.totalPoints = points;
    await this.set(user);
  },
};

// Tip operations
export const tipDb = {
  async get(tipId: string): Promise<Tip | null> {
    const data = await redis.get(`${KEYS.TIP}${tipId}`);
    return data ? JSON.parse(data as string) : null;
  },

  async set(tip: Tip): Promise<void> {
    await redis.set(`${KEYS.TIP}${tip.tipId}`, JSON.stringify(tip));
  },

  async getAll(): Promise<Tip[]> {
    const keys = await redis.keys(`${KEYS.TIP}*`);
    if (keys.length === 0) return [];

    const tips = await redis.mget(...keys);
    return tips
      .filter(tip => tip !== null)
      .map(tip => JSON.parse(tip as string));
  },

  async getRandom(): Promise<Tip | null> {
    const tips = await this.getAll();
    if (tips.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * tips.length);
    return tips[randomIndex];
  },

  async getSponsored(): Promise<Tip[]> {
    const tips = await this.getAll();
    return tips.filter(tip => tip.isSponsored);
  },
};

// Reward operations
export const rewardDb = {
  async get(rewardId: string): Promise<Reward | null> {
    const data = await redis.get(`${KEYS.REWARD}${rewardId}`);
    return data ? JSON.parse(data as string) : null;
  },

  async set(reward: Reward): Promise<void> {
    await redis.set(`${KEYS.REWARD}${reward.rewardId}`, JSON.stringify(reward));
  },

  async getByUser(userId: string): Promise<Reward[]> {
    const keys = await redis.keys(`${KEYS.REWARD}*`);
    if (keys.length === 0) return [];

    const rewards = await redis.mget(...keys);
    return rewards
      .filter(reward => reward !== null)
      .map(reward => JSON.parse(reward as string))
      .filter((reward: Reward) => reward.userId === userId);
  },

  async updateStatus(rewardId: string, status: Reward['status']): Promise<void> {
    const reward = await this.get(rewardId);
    if (!reward) return;

    reward.status = status;
    await this.set(reward);
  },
};

// Spin operations
export const spinDb = {
  async get(spinId: string): Promise<Spin | null> {
    const data = await redis.get(`${KEYS.SPIN}${spinId}`);
    return data ? JSON.parse(data as string) : null;
  },

  async set(spin: Spin): Promise<void> {
    await redis.set(`${KEYS.SPIN}${spin.spinId}`, JSON.stringify(spin));
  },

  async getByUser(userId: string): Promise<Spin[]> {
    const keys = await redis.keys(`${KEYS.SPIN}*`);
    if (keys.length === 0) return [];

    const spins = await redis.mget(...keys);
    return spins
      .filter(spin => spin !== null)
      .map(spin => JSON.parse(spin as string))
      .filter((spin: Spin) => spin.userId === userId);
  },

  async getTodayCount(userId: string): Promise<number> {
    const today = new Date().toDateString();
    const spins = await this.getByUser(userId);
    return spins.filter(spin => new Date(spin.timestamp).toDateString() === today).length;
  },
};

// Leaderboard operations
export const leaderboardDb = {
  async getTopUsers(limit: number = 10): Promise<{ userId: string; displayName: string; streakCount: number; totalPoints: number }[]> {
    const users = await userDb.getAll();

    return users
      .map(user => ({
        userId: user.userId,
        displayName: user.displayName,
        streakCount: user.streakCount,
        totalPoints: user.totalPoints,
      }))
      .sort((a, b) => {
        // Sort by streak first, then by points
        if (b.streakCount !== a.streakCount) {
          return b.streakCount - a.streakCount;
        }
        return b.totalPoints - a.totalPoints;
      })
      .slice(0, limit);
  },

  async getUserRank(userId: string): Promise<number | null> {
    const leaderboard = await this.getTopUsers(1000); // Get more users to find rank
    const userIndex = leaderboard.findIndex(user => user.userId === userId);
    return userIndex >= 0 ? userIndex + 1 : null;
  },
};

// Daily operations
export const dailyDb = {
  async recordSpin(userId: string, date: Date = new Date()): Promise<void> {
    const dateKey = date.toISOString().split('T')[0]; // YYYY-MM-DD format
    await redis.sadd(`${KEYS.DAILY_SPINS}${dateKey}`, userId);
  },

  async getDailySpinCount(date: Date = new Date()): Promise<number> {
    const dateKey = date.toISOString().split('T')[0];
    return await redis.scard(`${KEYS.DAILY_SPINS}${dateKey}`);
  },

  async hasUserSpunToday(userId: string, date: Date = new Date()): Promise<boolean> {
    const dateKey = date.toISOString().split('T')[0];
    return await redis.sismember(`${KEYS.DAILY_SPINS}${dateKey}`, userId) === 1;
  },
};

// Initialize sample data
export async function initializeSampleData(): Promise<void> {
  // Check if tips already exist
  const existingTips = await tipDb.getAll();
  if (existingTips.length > 0) return;

  // Import and set sample tips
  const { SAMPLE_TIPS } = await import('./data');
  for (const tip of SAMPLE_TIPS) {
    await tipDb.set(tip);
  }

  console.log('Sample data initialized');
}

