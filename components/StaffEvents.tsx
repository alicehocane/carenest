
import React, { useState } from 'react';

interface StaffEventsProps {
  onBack: () => void;
}

const StaffEvents: React.FC<StaffEventsProps> = ({ onBack }) => {
  const [events] = useState([
    { id: '1', title: 'Gentle Yoga', time: '10:30 AM', attendants: 12 },
    { id: '2', title: 'Bingo Night', time: '02:00 PM', attendants: 24 },
    { id: '3', title: 'Music Therapy', time: '04:00 PM', attendants: 8 },
  ]);

  return (
    <div className="py-6 space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
          <h2 className="text-3xl font-bold text-gray-800">Events</h2>
        </div>
        <button className="bg-[#4A90E2] text-white w-12 h-12 rounded-full flex items-center justify-center text-3xl shadow-md">+</button>
      </div>

      <div className="space-y-4">
        {events.map(event => (
          <div key={event.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
              <p className="text-gray-500">{event.time} • {event.attendants} Joined</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-3 bg-gray-50 rounded-xl">✏️</button>
              <button className="p-3 bg-gray-50 rounded-xl text-red-400">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 border-2 border-dashed border-gray-100 rounded-[2rem] text-center text-gray-400">
        <p className="text-lg">No more events for today.</p>
        <button className="mt-4 text-[#4A90E2] font-bold">Schedule for Tomorrow ❯</button>
      </div>
    </div>
  );
};

export default StaffEvents;
