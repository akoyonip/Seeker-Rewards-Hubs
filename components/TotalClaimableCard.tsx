
import React from 'react';

interface TotalClaimableCardProps {
  amount: number;
}

export const TotalClaimableCard: React.FC<TotalClaimableCardProps> = ({ amount }) => {
  return (
    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 text-center shadow-lg">
      <h2 className="text-sm font-semibold text-purple-200 uppercase tracking-wider"><span role="img" aria-label="Money bag">💰</span> TOTAL CLAIMABLE</h2>
      <p className="text-5xl font-bold my-3 text-white">
        ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <button className="w-full bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2">
        <span>CLAIM ALL</span>
        <span className="text-xs bg-yellow-400 text-yellow-900 font-bold px-2 py-0.5 rounded-full">PRO <span aria-hidden="true">✨</span></span>
      </button>
    </div>
  );
};
