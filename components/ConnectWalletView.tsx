
import React from 'react';
import { useWallet } from '../contexts/WalletProvider';

export const ConnectWalletView: React.FC = () => {
  const { connect, isConnecting, error } = useWallet();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <div className="bg-gray-800/50 p-8 rounded-2xl shadow-lg max-w-sm w-full">
        <h1 className="text-3xl font-bold text-white mb-6">
          Welcome to <span className="block mt-2 text-4xl font-extrabold text-purple-400">Rewards Hub</span>
        </h1>
        <p className="text-gray-400 mb-8">
          Connect your Solana wallet to track and claim your rewards across the ecosystem.
        </p>
        
        {error && (
            <div className="bg-red-900/50 border border-red-500/50 text-red-300 p-3 rounded-lg mb-6 text-sm text-left" role="alert">
                <p><span className="font-bold">Error:</span> {error}</p>
            </div>
        )}

        <button
          onClick={connect}
          disabled={isConnecting}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isConnecting ? (
            <>
              <svg aria-hidden="true" className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Connecting...</span>
            </>
          ) : (
            <span>{error ? 'Try Again' : 'Connect Wallet'}</span>
          )}
        </button>
      </div>
    </main>
  );
};
