
export interface Reward {
  id: string;
  name: string;
  icon: string;
  amount: number;
  token: string;
  usdValue: number;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  timeframe: string;
}
