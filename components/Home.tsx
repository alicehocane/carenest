
import React from 'react';
import { AppTab } from '../types';

interface HomeProps {
  userName: string;
  greeting: string;
  onNavigate: (tab: AppTab) => void;
}

const Home: React.FC<HomeProps> = ({ userName, greeting, onNavigate }) => {
  return (
    <div className="py-6 space-y-8 animate-in fade-in duration-500">
      <section>
        <h2 className="text-4xl font-semibold text-[#2D3436] leading-tight">
          {greeting}, <br />
          <span className="text-[#4A7C59]">{userName}</span>
        </h2>
        <p className="text-xl text-gray-500 mt-2">How are you feeling today?</p>
      </section>

      {/* Main Activity Cards */}
      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => onNavigate(AppTab.COMMUNITY)}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6 text-left active:bg-gray-50 transition-colors"
        >
          <div className="bg-[#FFF8E6] w-16 h-16 rounded-2xl flex items-center justify-center text-3xl">
            💖
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">See Your Family</h3>
            <p className="text-gray-500">3 new photos from Sarah</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate(AppTab.SCHEDULE)}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6 text-left active:bg-gray-50 transition-colors"
        >
          <div className="bg-[#E8F0FE] w-16 h-16 rounded-2xl flex items-center justify-center text-3xl">
            🥣
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Next Activity</h3>
            <p className="text-gray-500">Lunch in the Dining Hall at 12:30 PM</p>
          </div>
        </button>
      </div>

      {/* Wellness Tip */}
      <div className="bg-[#4A7C59] text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="text-lg font-bold opacity-80 uppercase tracking-wider">Morning Tip</h4>
          <p className="text-xl mt-1">Remember to drink a glass of water before your walk!</p>
        </div>
        <div className="absolute -bottom-4 -right-4 text-7xl opacity-10">💧</div>
      </div>
    </div>
  );
};

export default Home;
