
import React, { useState } from 'react';

interface StaffWellnessLogProps {
  onBack: () => void;
}

const StaffWellnessLog: React.FC<StaffWellnessLogProps> = ({ onBack }) => {
  const residents = [
    { id: '1', name: 'Eleanor R.', room: '112', status: 'pending' },
    { id: '2', name: 'James W.', room: '204', status: 'logged' },
    { id: '3', name: 'Martha S.', room: '108', status: 'pending' },
    { id: '4', name: 'Robert P.', room: '221', status: 'pending' },
  ];

  const [selected, setSelected] = useState<string | null>(null);
  const [mood, setMood] = useState('Happy');

  if (selected) {
    const res = residents.find(r => r.id === selected);
    return (
      <div className="py-6 space-y-8 animate-in zoom-in-95 duration-300">
        <div className="flex items-center space-x-4">
          <button onClick={() => setSelected(null)} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
          <h2 className="text-2xl font-bold text-gray-800">Check-in: {res?.name}</h2>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
          <section>
            <label className="text-xl font-bold text-gray-700 block mb-4">Overall Mood</label>
            <div className="flex justify-around">
              {['😔', '😐', '😊', '🤩'].map(e => (
                <button 
                  key={e}
                  className={`text-5xl p-4 rounded-3xl transition-all ${mood === e ? 'bg-blue-50 scale-110 shadow-sm' : 'opacity-40'}`}
                  onClick={() => setMood(e)}
                >
                  {e}
                </button>
              ))}
            </div>
          </section>

          <section>
            <label className="text-xl font-bold text-gray-700 block mb-4">Nutrition</label>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-gray-50 rounded-2xl font-bold text-gray-600 border-2 border-transparent hover:border-blue-300">Poor (0-25%)</button>
              <button className="p-4 bg-gray-50 rounded-2xl font-bold text-gray-600 border-2 border-transparent hover:border-blue-300">Fair (25-50%)</button>
              <button className="p-4 bg-gray-50 rounded-2xl font-bold text-gray-600 border-2 border-transparent hover:border-blue-300">Good (50-75%)</button>
              <button className="p-4 bg-blue-500 text-white rounded-2xl font-bold shadow-md">Full (75-100%)</button>
            </div>
          </section>

          <button 
            onClick={() => setSelected(null)}
            className="w-full bg-[#4A90E2] text-white p-6 rounded-2xl text-xl font-bold shadow-lg active:scale-95 transition-transform"
          >
            Save Check-in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
        <h2 className="text-3xl font-bold text-gray-800">Wellness Roster</h2>
      </div>

      <div className="space-y-3">
        {residents.map(res => (
          <button 
            key={res.id}
            onClick={() => setSelected(res.id)}
            className="w-full bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between active:bg-gray-50"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">👤</div>
              <div className="text-left">
                <p className="font-bold text-gray-800">{res.name}</p>
                <p className="text-sm text-gray-500 font-medium">Room {res.room}</p>
              </div>
            </div>
            {res.status === 'logged' ? (
              <span className="text-green-500 font-bold flex items-center space-x-1">
                <span>Done</span>
                <span>✅</span>
              </span>
            ) : (
              <span className="text-blue-500 font-bold">Log Check ❯</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StaffWellnessLog;
