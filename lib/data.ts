import { Tip, Reward } from './types';

export const SAMPLE_TIPS: Tip[] = [
  {
    tipId: '1',
    content: 'Start your day by writing down 3 things you\'re grateful for. This simple practice can boost your mood and productivity by 25%.',
    category: 'wellness',
    isSponsored: false,
  },
  {
    tipId: '2',
    content: 'Use the 2-minute rule: If a task takes less than 2 minutes, do it immediately instead of adding it to your to-do list.',
    category: 'productivity',
    isSponsored: false,
  },
  {
    tipId: '3',
    content: 'Dollar-cost averaging into crypto can reduce volatility risk. Invest the same amount regularly regardless of price.',
    category: 'crypto',
    isSponsored: false,
  },
  {
    tipId: '4',
    content: 'The 50/30/20 rule: Allocate 50% of income to needs, 30% to wants, and 20% to savings and debt repayment.',
    category: 'finance',
    isSponsored: false,
  },
  {
    tipId: '5',
    content: 'Learn keyboard shortcuts for your most-used apps. It can save you 2+ hours per week and boost productivity.',
    category: 'tech',
    isSponsored: false,
  },
  {
    tipId: '6',
    content: 'Network before you need to. Build genuine relationships when you don\'t need anything - it pays dividends later.',
    category: 'business',
    isSponsored: false,
  },
  {
    tipId: '7',
    content: 'Take a 5-minute walk every hour. It improves circulation, creativity, and can increase your lifespan.',
    category: 'wellness',
    isSponsored: false,
  },
  {
    tipId: '8',
    content: 'Use the Pomodoro Technique: Work for 25 minutes, then take a 5-minute break. Repeat 4 times, then take a longer break.',
    category: 'productivity',
    isSponsored: false,
  },
  {
    tipId: '9',
    content: 'Diversify your crypto portfolio across different sectors: DeFi, NFTs, Layer 1s, and Layer 2s for balanced exposure.',
    category: 'crypto',
    isSponsored: false,
  },
  {
    tipId: '10',
    content: 'Automate your savings. Set up automatic transfers to your savings account right after payday.',
    category: 'finance',
    isSponsored: false,
  },
];

export const SAMPLE_REWARDS: Omit<Reward, 'rewardId' | 'userId' | 'createdAt'>[] = [
  {
    type: 'points',
    value: 100,
    status: 'claimed',
    description: '100 Awesome Points earned!',
  },
  {
    type: 'points',
    value: 250,
    status: 'claimed',
    description: '250 Awesome Points - Great spin!',
  },
  {
    type: 'coupon',
    value: 'AWESOME10',
    status: 'claimed',
    description: '10% off your next coffee - Code: AWESOME10',
  },
  {
    type: 'badge',
    value: 'Daily Learner',
    status: 'claimed',
    description: 'Daily Learner Badge unlocked!',
  },
  {
    type: 'points',
    value: 500,
    status: 'claimed',
    description: '500 Awesome Points - Jackpot!',
  },
  {
    type: 'coupon',
    value: 'LEARN20',
    status: 'claimed',
    description: '20% off online courses - Code: LEARN20',
  },
];

export function getRandomTip(): Tip {
  return SAMPLE_TIPS[Math.floor(Math.random() * SAMPLE_TIPS.length)];
}

export function getRandomReward(): Omit<Reward, 'rewardId' | 'userId' | 'createdAt'> {
  return SAMPLE_REWARDS[Math.floor(Math.random() * SAMPLE_REWARDS.length)];
}
