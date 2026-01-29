
import React from 'react';
import { UserRole } from '../types';

interface OnboardingProps {
  onSelectRole: (role: UserRole) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onSelectRole }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#FDFCF8] px-8 pt-20 pb-12 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <div className="bg-[#4A7C59] w-24 h-24 rounded-[2rem] flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl shadow-[#4A7C59]/20">
          🏡
        </div>
        <h1 className="text-4xl font-bold text-[#2D3436] mb-4">CareNest</h1>
        <p className="text-xl text-gray-500">Welcome to your private community. Who is signing in today?</p>
      </div>

      <div className="flex-1 flex flex-col justify-center space-y-6">
        <button 
          onClick={() => onSelectRole(UserRole.SENIOR)}
          className="group bg-white p-8 rounded-[2rem] border-2 border-transparent hover:border-[#4A7C59] shadow-sm hover:shadow-xl transition-all duration-300 text-left flex items-center space-x-6"
        >
          <div className="bg-[#F0F7F2] w-16 h-16 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">👵</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">I am a Senior</h2>
            <p className="text-gray-500">Stay connected and safe</p>
          </div>
        </button>

        <button 
          onClick={() => onSelectRole(UserRole.FAMILY)}
          className="group bg-white p-8 rounded-[2rem] border-2 border-transparent hover:border-[#E97451] shadow-sm hover:shadow-xl transition-all duration-300 text-left flex items-center space-x-6"
        >
          <div className="bg-[#FFF5F2] w-16 h-16 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">👨‍👩‍👧</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">I am Family</h2>
            <p className="text-gray-500">Care for your loved ones</p>
          </div>
        </button>

        <button 
          onClick={() => onSelectRole(UserRole.STAFF)}
          className="group bg-white p-8 rounded-[2rem] border-2 border-transparent hover:border-[#4A90E2] shadow-sm hover:shadow-xl transition-all duration-300 text-left flex items-center space-x-6"
        >
          <div className="bg-[#F0F4F8] w-16 h-16 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">👩‍⚕️</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">I am Staff</h2>
            <p className="text-gray-500">Manage care and residents</p>
          </div>
        </button>
      </div>

      <div className="text-center mt-8 text-gray-400 font-medium">
        CareNest for Assisted Living
      </div>
    </div>
  );
};

export default Onboarding;
