
import React from 'react';
import { Reward } from '../types';

interface RewardItemProps {
  reward: Reward;
}

export const RewardItem: React.FC<RewardItemProps> = ({ reward }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between transition-transform duration-200 hover:scale-[1.02]">
      <div className="flex items-center space-x-4 min-w-0">
        <div className="text-2xl" role="img" aria-label={`${reward.name} icon`}>{reward.icon}</div>
        <div>
          <p className="font-semibold text-white">{reward.name}</p>
          <p className="text-sm text-gray-400">
            {reward.amount.toLocaleString()} {reward.token} ≈ ${reward.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
      <button type="button" aria-label={`Claim ${reward.name}`} className="shrink-0 bg-gray-700 hover:bg-purple-600 text-white font-bold py-2 px-5 rounded-lg text-sm transition-colors duration-200">
        CLAIM
      </button>
    </div>
  );
};
