
import React from 'react';
import { Header } from './components/Header';
import { TotalClaimableCard } from './components/TotalClaimableCard';
import { RewardList } from './components/RewardList';
import { UpcomingEvents } from './components/UpcomingEvents';
import { BottomNav } from './components/BottomNav';
import { useMockData } from './hooks/useMockData';
import { WalletProvider, useWallet } from './contexts/WalletProvider';
import { ConnectWalletView } from './components/ConnectWalletView';
import { PublicKey } from '@solana/web3.js';

const MainApp: React.FC<{publicKey: PublicKey}> = ({ publicKey }) => {
  const { totalClaimable, rewards, upcomingEvents } = useMockData();
  const { disconnect } = useWallet();

  return (
    <div className="bg-black min-h-screen font-sans">
      <div className="container mx-auto max-w-lg p-4 pb-24">
        <Header walletAddress={publicKey.toBase58()} onDisconnect={disconnect} />
        <main className="space-y-6 mt-6">
          <TotalClaimableCard amount={totalClaimable} />
          <RewardList rewards={rewards} />
          <UpcomingEvents events={upcomingEvents} />
        </main>
      </div>
      <BottomNav />
    </div>
  );
};

const AppContent: React.FC = () => {
    const { publicKey } = useWallet();

    if (!publicKey) {
        return <ConnectWalletView />;
    }

    return <MainApp publicKey={publicKey} />;
}

const App: React.FC = () => {
  return (
    <WalletProvider>
        <AppContent />
    </WalletProvider>
  );
};

export default App;
