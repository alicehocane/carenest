
import React from 'react';
import { AppTab } from '../types';

interface StaffHomeProps {
  onNavigate: (tab: AppTab) => void;
}

const StaffHome: React.FC<StaffHomeProps> = ({ onNavigate }) => {
  const alerts = [
    { id: '1', name: 'James W.', room: '204', type: 'Assistance', time: '2m ago' },
    { id: '2', name: 'Eleanor R.', room: '112', type: 'Medication', time: '15m ago' },
  ];

  return (
    <div className="py-6 space-y-8 animate-in fade-in duration-500">
      <section className="flex justify-between items-start">
        <div>
          <h2 className="text-4xl font-bold text-[#2D3436]">Dashboard</h2>
          <p className="text-xl text-gray-500">Morning Shift • Wing A</p>
        </div>
        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-200">
          Secure Access
        </div>
      </section>

      <button 
        onClick={() => onNavigate(AppTab.STAFF_ALERTS)}
        className="w-full space-y-4 text-left block active:opacity-90 transition-opacity"
      >
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xl font-bold text-red-500 uppercase tracking-widest">Active Alerts</h3>
          <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">{alerts.length} New</span>
        </div>
        
        {alerts.map(alert => (
          <div key={alert.id} className="bg-red-50 border border-red-100 p-5 rounded-[2rem] flex items-center justify-between shadow-sm mb-3">
            <div className="flex items-center space-x-4">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-sm">👤</div>
              <div>
                <p className="font-bold text-gray-800">{alert.name} (Rm {alert.room})</p>
                <p className="text-sm text-red-600 font-medium">{alert.type} requested</p>
              </div>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase">{alert.time}</p>
          </div>
        ))}
      </button>

      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => onNavigate(AppTab.STAFF_WELLNESS)}
          className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center space-x-6 active:bg-gray-50 group"
        >
          <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-active:scale-95 transition-transform">📋</div>
          <div className="text-left flex-1">
            <h4 className="text-xl font-bold text-gray-800 flex items-center">
              Wellness Log
              <span className="ml-2 text-xs opacity-30">🔐</span>
            </h4>
            <p className="text-sm text-gray-500">Record morning check-ins</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate(AppTab.STAFF_ANNOUNCE)}
          className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center space-x-6 active:bg-gray-50 group"
        >
          <div className="bg-purple-50 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-active:scale-95 transition-transform">📢</div>
          <div className="text-left flex-1">
            <h4 className="text-xl font-bold text-gray-800">Announcements</h4>
            <p className="text-sm text-gray-500">Post update for residents</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate(AppTab.STAFF_EVENTS)}
          className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center space-x-6 active:bg-gray-50 group"
        >
          <div className="bg-orange-50 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-active:scale-95 transition-transform">📅</div>
          <div className="text-left flex-1">
            <h4 className="text-xl font-bold text-gray-800">Events Manager</h4>
            <p className="text-sm text-gray-500">Schedule daily activities</p>
          </div>
        </button>
      </div>

      <div className="mt-4 p-5 bg-gray-50 rounded-[2rem] border border-gray-100 text-center">
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center space-x-2">
          <span>🛡️</span>
          <span>HIPAA Compliant Session</span>
        </p>
      </div>
    </div>
  );
};

export default StaffHome;
