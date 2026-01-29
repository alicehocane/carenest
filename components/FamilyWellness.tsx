
import React from 'react';

interface FamilyWellnessProps {
  residentName: string;
  onBack: () => void;
}

const FamilyWellness: React.FC<FamilyWellnessProps> = ({ residentName, onBack }) => {
  const logs = [
    { title: 'Morning Vitals', detail: 'Blood pressure: 120/80', time: '8:00 AM', status: 'Normal' },
    { title: 'Hydration', detail: '3 glasses of water', time: '11:30 AM', status: 'On Track' },
    { title: 'Social Interaction', detail: 'Participated in group discussion', time: 'Yesterday', status: 'Engaged' },
  ];

  return (
    <div className="py-6 space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
        <h2 className="text-3xl font-bold text-gray-800">Wellness Detail</h2>
      </div>

      <div className="bg-[#4A7C59]/10 p-6 rounded-[2rem] border border-[#4A7C59]/20 flex items-center space-x-4">
        <div className="text-4xl">🧘</div>
        <div>
          <h3 className="text-xl font-bold text-[#4A7C59]">Excellent Week</h3>
          <p className="text-gray-600 font-medium">Eleanor has been very active and social lately.</p>
        </div>
      </div>

      <div className="space-y-4">
        {logs.map((log, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-bold text-gray-800">{log.title}</h4>
              <span className="text-xs font-bold text-gray-400 uppercase">{log.time}</span>
            </div>
            <p className="text-gray-500 text-lg mb-3">{log.detail}</p>
            <div className="inline-block px-3 py-1 bg-green-50 text-green-600 text-sm font-bold rounded-full">
              {log.status}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8 text-center text-gray-400">
        <p className="italic">Only approved wellness updates are shown here.</p>
      </div>
    </div>
  );
};

export default FamilyWellness;
