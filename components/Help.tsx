
import React, { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

const Help: React.FC<HelpProps> = ({ onBack }) => {
  const [requested, setRequested] = useState(false);

  const handleHelp = () => {
    setRequested(true);
    // In a real app, this would trigger an alert to the staff dashboard
  };

  if (requested) {
    return (
      <div className="fixed inset-0 bg-[#4A7C59] text-white flex flex-col items-center justify-center p-10 text-center z-50 animate-in fade-in duration-500">
        <div className="text-8xl mb-10 animate-pulse">🔔</div>
        <h2 className="text-4xl font-bold mb-6">Help is on the way!</h2>
        <p className="text-2xl mb-12 opacity-90 leading-relaxed">
          The front desk has been notified. Someone will be with you in just a few minutes, Eleanor.
        </p>
        <button 
          onClick={onBack}
          className="bg-white text-[#4A7C59] px-10 py-5 rounded-3xl text-2xl font-bold shadow-xl active:scale-95 transition-transform"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col p-8 overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Need Assistance?</h2>
        <button 
          onClick={onBack}
          className="text-4xl p-2 bg-gray-100 rounded-full"
        >
          ✕
        </button>
      </div>

      <p className="text-xl text-gray-500 mb-8">
        Choose what you need help with, or press the big button for urgent care.
      </p>

      <div className="space-y-6">
        <button 
          onClick={handleHelp}
          className="w-full bg-[#E97451] text-white p-8 rounded-[2rem] shadow-xl flex flex-col items-center text-center active:scale-95 transition-transform"
        >
          <span className="text-6xl mb-4">🚨</span>
          <span className="text-3xl font-black">URGENT HELP</span>
          <span className="text-lg opacity-80 mt-2">Staff will arrive immediately</span>
        </button>

        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={handleHelp}
            className="w-full bg-white border-2 border-gray-100 p-6 rounded-3xl flex items-center space-x-6 active:bg-gray-50 transition-colors"
          >
            <span className="text-4xl">🍎</span>
            <div className="text-left">
              <p className="text-2xl font-bold text-gray-800">Food or Water</p>
              <p className="text-gray-500">I'm hungry or thirsty</p>
            </div>
          </button>

          <button 
            onClick={handleHelp}
            className="w-full bg-white border-2 border-gray-100 p-6 rounded-3xl flex items-center space-x-6 active:bg-gray-50 transition-colors"
          >
            <span className="text-4xl">🧹</span>
            <div className="text-left">
              <p className="text-2xl font-bold text-gray-800">Housekeeping</p>
              <p className="text-gray-500">Need help with my room</p>
            </div>
          </button>

          <button 
            onClick={handleHelp}
            className="w-full bg-white border-2 border-gray-100 p-6 rounded-3xl flex items-center space-x-6 active:bg-gray-50 transition-colors"
          >
            <span className="text-4xl">💊</span>
            <div className="text-left">
              <p className="text-2xl font-bold text-gray-800">Medication</p>
              <p className="text-gray-500">Help with my medicines</p>
            </div>
          </button>
        </div>
      </div>

      <p className="mt-12 text-center text-gray-400 text-lg">
        CareNest is here for you 24/7.
      </p>
    </div>
  );
};

export default Help;
