import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { transact } from '@solana-mobile/mobile-wallet-adapter-protocol';
import { PublicKey } from '@solana/web3.js';

interface WalletState {
  publicKey: PublicKey | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  isConnecting: boolean;
  error: string | null;
  clearError: () => void;
}

const WalletContext = createContext<WalletState | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [publicKey, setPublicKey] = useState<PublicKey | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null); // Clear previous errors
    try {
      const authResult = await transact(async (wallet) => {
        // Deauthorize any existing session to ensure a fresh connection.
        // This is useful if the user wants to switch wallets.
        await wallet.deauthorize();
        const auth = await wallet.authorize({
          cluster: 'mainnet-beta',
          identity: {
            name: 'Rewards Hub',
            uri: 'https://rewardshub.app',
            icon: '/favicon.svg',
          },
        });
        return auth;
      });
      const pk = new PublicKey(authResult.accounts[0].publicKey);
      setPublicKey(pk);
    } catch (err: any) {
      console.error('Connection failed', err);
      const message = (err.message || '').toLowerCase();
      
      // Check for no wallet available (based on common error messages from the protocol)
      if (message.includes('not available') || message.includes('timed out') || message.includes('no wallet')) {
        setError('No compatible Solana wallet found. Please install a wallet app (like Phantom or Solflare) and try again.');
      }
      // Check for user cancellation
      else if (message.includes('request declined') || message.includes('user rejected')) {
        setError('Connection request was declined.');
      } 
      // Generic fallback
      else {
        setError('Failed to connect wallet. An unexpected error occurred.');
      }
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    if (publicKey) {
      // Note: True deauthorization would require another transaction.
      // For a simple disconnect, we just clear the state.
      setPublicKey(null);
      setError(null);
    }
  }, [publicKey]);


  return (
    <WalletContext.Provider value={{ publicKey, connect, disconnect, isConnecting, error, clearError }}>
      {children}
    {/* Fix: Corrected typo in WalletContext.Provider closing tag */}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletState => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
