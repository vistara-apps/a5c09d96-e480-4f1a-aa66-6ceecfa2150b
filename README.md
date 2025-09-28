# Daily Dose of Awesome

A gamified Base Mini App where users spin a wheel daily for educational tips and micro-rewards.

## Features

- 🎯 **Daily Spin Wheel**: Spin once per day for insights and rewards
- 📚 **Educational Content**: Bite-sized tips across productivity, finance, tech, wellness, crypto, and business
- 🏆 **Reward System**: Earn points, coupons, badges, and more
- 🔥 **Streak Tracking**: Build daily habits with streak counters
- 🎨 **Multi-Theme Support**: Choose from 5 different themes
- 🔗 **Base Integration**: Built on Base L2 with OnchainKit

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2, OnchainKit, Wagmi
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety
- **State**: Local storage for user data (MVP)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment**:
   - Copy `.env.local` and add your OnchainKit API key
   - Get API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)**

## Usage

1. **Connect Wallet**: Connect your Base-compatible wallet
2. **Daily Spin**: Click "Spin Now!" to get your daily tip and reward
3. **Build Streaks**: Come back daily to build your streak and earn bonus points
4. **Collect Rewards**: Earn points, unlock coupons, and collect badges
5. **Switch Themes**: Use the settings button to try different themes

## Themes

- **Finance Pro** (Default): Dark navy with gold accents
- **CELO**: Black with yellow highlights  
- **Solana**: Purple gradient theme
- **Base**: Official Base blue theme
- **Coinbase**: Coinbase navy theme

## Architecture

### Data Models
- **User**: Profile, streak, points, wallet connection
- **Tip**: Educational content with categories
- **Reward**: Points, coupons, badges, crypto rewards
- **Spin**: Daily spin tracking and history

### Key Components
- **SpinWheel**: Animated wheel with smooth spinning
- **TipCard**: Educational content display
- **RewardNotification**: Reward announcements
- **StreakCounter**: Progress tracking
- **AuthGate**: Wallet connection flow

## Future Enhancements

- **On-chain Rewards**: Move rewards to Base smart contracts
- **NFT Badges**: Collectible achievement NFTs
- **Social Features**: Leaderboards and sharing
- **Sponsored Content**: Monetization through branded tips
- **Advanced Analytics**: User engagement tracking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

---

Built with ❤️ on Base
