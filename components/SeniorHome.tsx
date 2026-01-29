
import React from 'react';
import { AppTab } from '../types';

interface SeniorHomeProps {
  userName: string;
  greeting: string;
  onNavigate: (tab: AppTab) => void;
}

const SeniorHome: React.FC<SeniorHomeProps> = ({ userName, greeting, onNavigate }) => {
  const actions = [
    { id: AppTab.COMMUNITY, label: 'Family & Friends', sub: 'See your photos', icon: '💖', color: 'bg-[#FFF8E6]' },
    { id: AppTab.SCHEDULE, label: 'Today\'s Events', sub: 'What\'s happening?', icon: '📅', color: 'bg-[#E8F0FE]' },
    { id: AppTab.MOMENT, label: 'Share a Moment', sub: 'Send a photo', icon: '📸', color: 'bg-[#FFE8EC]' },
    { id: AppTab.GAMES, label: 'Fun & Games', sub: 'Brain exercises', icon: '🧩', color: 'bg-[#F3E8FF]' },
  ];

  return (
    <div className="py-6 space-y-6 animate-in fade-in duration-500">
      <section className="mb-8">
        <h2 className="text-4xl font-semibold text-[#2D3436] leading-tight">
          {greeting}, <br />
          <span className="text-[#4A7C59]">{userName}</span>
        </h2>
        <p className="text-xl text-gray-500 mt-2">Choose something to do:</p>
      </section>

      <div className="grid grid-cols-1 gap-4">
        {actions.map((action) => (
          <button 
            key={action.id}
            onClick={() => onNavigate(action.id)}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center space-x-6 text-left active:bg-gray-50 transition-colors group relative"
          >
            <div className={`${action.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl group-active:scale-90 transition-transform`}>
              {action.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800">{action.label}</h3>
              <p className="text-gray-500">{action.sub}</p>
            </div>
            <div className="text-xs text-gray-300">🔒</div>
          </button>
        ))}
      </div>

      <div className="bg-white p-6 rounded-[2rem] border-2 border-dashed border-[#4A7C59]/20 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-3xl">👥</div>
          <div>
            <p className="font-bold text-gray-800 text-lg">Your Circle</p>
            <p className="text-sm text-gray-500">3 Family members have access</p>
          </div>
        </div>
        <button 
          onClick={() => onNavigate(AppTab.PRIVACY)}
          className="bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full font-bold text-sm"
        >
          View
        </button>
      </div>

      <div className="bg-[#4A7C59] text-white p-7 rounded-[2rem] shadow-lg relative overflow-hidden mt-4">
        <div className="relative z-10">
          <h4 className="text-lg font-bold opacity-80 uppercase tracking-wider">Helpful Suggestion</h4>
          <p className="text-2xl mt-1 font-medium leading-snug">It's a beautiful sunny day. Maybe a short walk later?</p>
        </div>
        <div className="absolute -bottom-6 -right-6 text-8xl opacity-10">☀️</div>
      </div>
    </div>
  );
};

export default SeniorHome;
