
import React from 'react';
import { Reward } from '../types';
import { RewardItem } from './RewardItem';

interface RewardListProps {
  rewards: Reward[];
}

const LockIcon = () => (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
    </svg>
);

export const RewardList: React.FC<RewardListProps> = ({ rewards }) => {
  const freeTierRewards = rewards.slice(0, 3);
  return (
    <section aria-labelledby="claimable-heading" className="bg-gray-800/50 rounded-2xl p-4 space-y-3">
      <h2 id="claimable-heading" className="text-sm font-semibold text-gray-400 uppercase px-2"><span role="img" aria-label="Fire">🔥</span> CLAIMABLE NOW</h2>
      {freeTierRewards.map((reward) => (
        <RewardItem key={reward.id} reward={reward} />
      ))}
      <div className="pt-2">
        <button className="w-full text-center text-purple-400 font-semibold py-2 rounded-lg flex items-center justify-center space-x-2 hover:bg-purple-500/10 transition-colors">
            <span>+ 12 more rewards</span>
            <LockIcon />
            <span className="font-bold">[UNLOCK PRO]</span>
        </button>
      </div>
    </section>
  );
};
