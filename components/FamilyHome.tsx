
import React from 'react';
import { AppTab } from '../types';

interface FamilyHomeProps {
  residentName: string;
  onNavigate: (tab: AppTab) => void;
}

const FamilyHome: React.FC<FamilyHomeProps> = ({ residentName, onNavigate }) => {
  return (
    <div className="py-6 space-y-8 animate-in fade-in duration-500">
      <section>
        <h2 className="text-3xl font-bold text-[#2D3436]">Checking in on</h2>
        <h3 className="text-4xl font-bold text-[#E97451]">{residentName}</h3>
      </section>

      <button 
        onClick={() => onNavigate(AppTab.WELLNESS)}
        className="w-full bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center space-x-6 text-left active:bg-gray-50 transition-colors"
      >
        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center text-4xl">😊</div>
        <div className="flex-1">
          <h4 className="text-2xl font-bold text-gray-800">Mood: Happy</h4>
          <p className="text-gray-500 leading-tight">Last updated by Nurse Kelly at 10:15 AM</p>
        </div>
        <span className="text-2xl text-gray-300">❯</span>
      </button>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm text-center">
          <p className="text-4xl mb-2">🥗</p>
          <p className="font-bold text-gray-800">Meals</p>
          <p className="text-sm text-gray-500">Ate 90% of Breakfast</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm text-center">
          <p className="text-4xl mb-2">🚶‍♀️</p>
          <p className="font-bold text-gray-800">Activity</p>
          <p className="text-sm text-gray-500">Joined Morning Yoga</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-bold text-gray-800 px-2">Quick Actions</h4>
        <button className="w-full bg-[#E97451] text-white p-5 rounded-2xl font-bold shadow-lg flex items-center justify-center space-x-3 active:scale-95 transition-transform">
          <span>📸</span>
          <span>Send a Photo</span>
        </button>
        <button 
          onClick={() => onNavigate(AppTab.MESSAGES)}
          className="w-full bg-white border-2 border-[#E97451] text-[#E97451] p-5 rounded-2xl font-bold flex items-center justify-center space-x-3 active:bg-gray-50"
        >
          <span>💬</span>
          <span>Message Staff</span>
        </button>
      </div>

      <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
        <div className="flex items-center space-x-3 mb-2">
          <span className="text-2xl">🛡️</span>
          <h5 className="font-bold text-blue-800">Privacy Secure</h5>
        </div>
        <p className="text-sm text-blue-600">This health data is only visible to approved family members and care staff.</p>
      </div>
    </div>
  );
};

export default FamilyHome;
