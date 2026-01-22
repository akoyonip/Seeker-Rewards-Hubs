
import { useState, useMemo } from 'react';
import { Reward, UpcomingEvent } from '../types';

const initialRewards: Reward[] = [
  { id: '1', name: '$SKR Rewards', icon: '🪙', amount: 142.5, token: 'SKR', usdValue: 285.00 },
  { id: '2', name: 'Jupiter Perks', icon: '🐱', amount: 50, token: 'JUP', usdValue: 125.00 },
  { id: '3', name: 'Moonwalk', icon: '🏃', amount: 23.40, token: 'USDC', usdValue: 23.40 },
  { id: '4', name: 'Tensor Points', icon: '🖼️', amount: 15000, token: 'Points', usdValue: 450.00 },
  { id: '5', name: 'Magic Eden Rewards', icon: '💎', amount: 850, token: 'Diamonds', usdValue: 185.00 },
];

const initialUpcomingEvents: UpcomingEvent[] = [
  { id: '1', title: 'Ore Snapshot', timeframe: 'in 2 days' },
  { id: '2', title: 'Seeker Season Week 14', timeframe: 'Ends in 5 days' },
  { id: '3', title: 'Mystery Drop', timeframe: 'TBA 👀' },
];

export const useMockData = () => {
  const [rewards] = useState<Reward[]>(initialRewards);
  const [upcomingEvents] = useState<UpcomingEvent[]>(initialUpcomingEvents);

  const totalClaimable = useMemo(() => {
    return rewards.reduce((sum, reward) => sum + reward.usdValue, 0);
  }, [rewards]);

  return {
    totalClaimable,
    rewards,
    upcomingEvents,
  };
};
