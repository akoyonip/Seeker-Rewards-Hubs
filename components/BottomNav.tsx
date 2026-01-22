
import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { StatsIcon } from './icons/StatsIcon';
import { AlertsIcon } from './icons/AlertsIcon';
import { SettingsIcon } from './icons/SettingsIcon';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive }) => {
  const activeClasses = 'text-purple-400';
  const inactiveClasses = 'text-gray-500 group-hover:text-gray-300';
  return (
    <button className="flex flex-col items-center justify-center w-1/4 group transition-colors duration-200">
      <div className={`w-8 h-8 ${isActive ? activeClasses : inactiveClasses}`}>{icon}</div>
      <span className={`text-xs mt-1 ${isActive ? activeClasses : inactiveClasses}`}>{label}</span>
    </button>
  );
};

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-gray-900/80 backdrop-blur-lg border-t border-gray-700/50 max-w-lg mx-auto">
      <div className="flex justify-around items-center h-full">
        <NavItem icon={<HomeIcon />} label="Home" isActive={true} />
        <NavItem icon={<StatsIcon />} label="Stats" />
        <NavItem icon={<AlertsIcon />} label="Alerts" />
        <NavItem icon={<SettingsIcon />} label="Settings" />
      </div>
    </nav>
  );
};
