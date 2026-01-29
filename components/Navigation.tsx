
import React from 'react';
import { AppTab, UserRole } from '../types';

interface NavigationProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  role: UserRole;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange, role }) => {
  const getTabs = () => {
    switch (role) {
      case UserRole.SENIOR:
        return [
          { id: AppTab.HOME, label: 'Home', icon: '🏠' },
          { id: AppTab.COMMUNITY, label: 'Friends', icon: '🏘️' },
          { id: AppTab.SCHEDULE, label: 'Today', icon: '📅' },
          { id: AppTab.GAMES, label: 'Games', icon: '🧩' },
        ];
      case UserRole.FAMILY:
        return [
          { id: AppTab.HOME, label: 'Dashboard', icon: '🏠' },
          { id: AppTab.COMMUNITY, label: 'Updates', icon: '💌' },
          { id: AppTab.SCHEDULE, label: 'Events', icon: '🗓️' },
          { id: AppTab.MESSAGES, label: 'Staff', icon: '💬' },
        ];
      case UserRole.STAFF:
        return [
          { id: AppTab.HOME, label: 'Board', icon: '📊' },
          { id: AppTab.COMMUNITY, label: 'Social', icon: '📢' },
          { id: AppTab.SCHEDULE, label: 'Roster', icon: '📝' },
        ];
      default:
        return [];
    }
  };

  const tabs = getTabs();
  const activeColor = role === UserRole.SENIOR ? 'text-[#4A7C59]' : role === UserRole.FAMILY ? 'text-[#E97451]' : 'text-[#4A90E2]';
  const activeBg = role === UserRole.SENIOR ? 'bg-[#F0F7F2]' : role === UserRole.FAMILY ? 'bg-[#FFF5F2]' : 'bg-[#F0F4F8]';

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-2 py-3 flex justify-around items-center z-20 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center justify-center w-20 py-1 rounded-2xl transition-colors ${
            activeTab === tab.id ? `${activeBg} ${activeColor}` : 'text-gray-400'
          }`}
        >
          <span className="text-2xl mb-1">{tab.icon}</span>
          <span className={`text-xs font-bold ${activeTab === tab.id ? activeColor : 'text-gray-400'}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
