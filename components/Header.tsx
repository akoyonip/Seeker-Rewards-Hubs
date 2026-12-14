
import React from 'react';

interface HeaderProps {
  walletAddress: string;
  onDisconnect: () => void;
}

const MenuIcon = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const UserIcon = () => (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);

const truncateAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

export const Header: React.FC<HeaderProps> = ({ walletAddress, onDisconnect }) => {
  return (
    <header className="flex justify-between items-center">
      <button type="button" className="p-2 -ml-2" aria-label="Open menu">
        <MenuIcon />
      </button>
      <h1 className="text-xl font-bold text-gray-100">Rewards Hub</h1>
      <button onClick={onDisconnect} className="flex items-center space-x-2 bg-gray-800 rounded-full px-3 py-1 hover:bg-gray-700 transition-colors" title="Click to disconnect" aria-label={`Disconnect wallet ${truncateAddress(walletAddress)}`}>
        <UserIcon />
        <span className="text-sm font-medium text-gray-300">{truncateAddress(walletAddress)}</span>
      </button>
    </header>
  );
};
