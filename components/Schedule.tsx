
import React, { useState } from 'react';
import { EventItem } from '../types';

const Schedule: React.FC = () => {
  const [events, setEvents] = useState<EventItem[]>([
    { id: '1', time: '08:00 AM', title: 'Morning Breakfast', location: 'Dining Hall', type: 'meal', joined: true },
    { id: '2', time: '10:30 AM', title: 'Gentle Yoga', location: 'Wellness Center', type: 'activity', joined: false },
    { id: '3', time: '12:30 PM', title: 'Healthy Lunch', location: 'Dining Hall', type: 'meal', joined: false },
    { id: '4', time: '02:00 PM', title: 'Weekly Bingo', location: 'Community Room', type: 'activity', joined: false },
    { id: '5', time: '04:30 PM', title: 'Reading Club', location: 'Library', type: 'activity', joined: false },
    { id: '6', time: '06:00 PM', title: 'Dinner Service', location: 'Dining Hall', type: 'meal', joined: false },
  ]);

  const [showToast, setShowToast] = useState(false);

  const toggleJoin = (id: string) => {
    const event = events.find(e => e.id === id);
    if (!event) return;
    
    setEvents(events.map(e => e.id === id ? { ...e, joined: !e.joined } : e));
    
    if (!event.joined) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  return (
    <div className="py-6 space-y-6 relative">
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Today</h2>
          <p className="text-xl text-gray-500">October 23, 2023</p>
        </div>
        <div className="text-5xl">🗓️</div>
      </div>

      <div className="relative space-y-6 pb-12">
        <div className="absolute left-[2.25rem] top-0 bottom-0 w-1 bg-gray-100 z-0"></div>

        {events.map((event) => (
          <div key={event.id} className="relative z-10 flex items-start space-x-4">
            <div className={`w-20 pt-2 text-right font-bold text-gray-400 text-sm leading-tight shrink-0`}>
              {event.time.split(' ')[0]}<br/>{event.time.split(' ')[1]}
            </div>
            
            <div className={`w-6 h-6 rounded-full border-4 border-white shadow-sm mt-5 shrink-0 ${
              event.joined ? 'bg-[#4A7C59]' : 'bg-gray-200'
            }`}></div>
            
            <div className={`flex-1 p-6 rounded-[2rem] shadow-sm border transition-all ${
              event.joined ? 'bg-[#F0F7F2] border-[#4A7C59]/20' : 'bg-white border-gray-100'
            }`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
                  <p className="text-gray-500 flex items-center space-x-2 mt-1">
                    <span className="text-lg">📍</span>
                    <span>{event.location}</span>
                  </p>
                </div>
                {event.type === 'activity' && (
                  <button 
                    onClick={() => toggleJoin(event.id)}
                    className={`px-5 py-2 rounded-full font-bold text-lg shadow-md active:scale-95 transition-all ${
                      event.joined ? 'bg-white text-[#4A7C59] border-2 border-[#4A7C59]' : 'bg-[#4A7C59] text-white'
                    }`}
                  >
                    {event.joined ? 'Joined' : 'Join'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#4A7C59] text-white px-10 py-6 rounded-[2.5rem] shadow-2xl z-50 text-center animate-in zoom-in duration-300">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-3xl font-bold">You're Joined!</h3>
          <p className="text-xl opacity-90 mt-2">We'll see you there.</p>
        </div>
      )}
    </div>
  );
};

export default Schedule;
