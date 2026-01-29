
import React, { useState } from 'react';

interface StaffAlertCenterProps {
  onBack: () => void;
}

const StaffAlertCenter: React.FC<StaffAlertCenterProps> = ({ onBack }) => {
  const [alerts, setAlerts] = useState([
    { id: '1', name: 'James W.', room: '204', type: 'Assistance', time: '2m ago', status: 'pending' },
    { id: '2', name: 'Eleanor R.', room: '112', type: 'Medication', time: '15m ago', status: 'responding' },
  ]);

  const handleResolve = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const responseLogs = [
    { event: 'Emergency Call', resident: 'Robert P.', responseTime: '1m 20s', date: 'Oct 23, 08:15 AM' },
    { event: 'Fall Detection', resident: 'Martha S.', responseTime: '2m 10s', date: 'Oct 22, 11:45 PM' },
    { event: 'Medication Reminder', resident: 'John D.', responseTime: '4m 5s', date: 'Oct 22, 06:00 PM' },
  ];

  return (
    <div className="py-6 space-y-8 animate-in slide-in-from-right duration-500">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
        <h2 className="text-3xl font-bold text-gray-800">Alert Center</h2>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-red-500 px-1">ACTIVE REQUESTS ({alerts.length})</h3>
        {alerts.length === 0 ? (
          <div className="bg-green-50 p-10 rounded-[2rem] text-center border border-green-100">
            <span className="text-4xl block mb-2">🎉</span>
            <p className="text-green-700 font-bold text-lg">All clear! No pending alerts.</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="bg-white p-6 rounded-[2rem] border-2 border-red-50 shadow-lg space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-4">
                  <div className="bg-red-100 w-14 h-14 rounded-full flex items-center justify-center text-2xl">🚨</div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">{alert.name}</h4>
                    <p className="text-red-500 font-bold uppercase tracking-widest text-xs">Room {alert.room} • {alert.type}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-gray-400">{alert.time}</span>
              </div>
              
              <div className="flex space-x-3">
                <button 
                  onClick={() => setAlerts(prev => prev.map(a => a.id === alert.id ? {...a, status: 'responding'} : a))}
                  className={`flex-1 p-4 rounded-2xl font-bold transition-all ${
                    alert.status === 'responding' ? 'bg-orange-100 text-orange-600' : 'bg-blue-500 text-white shadow-md active:scale-95'
                  }`}
                >
                  {alert.status === 'responding' ? 'Staff En Route...' : 'Respond Now'}
                </button>
                <button 
                  onClick={() => handleResolve(alert.id)}
                  className="p-4 bg-green-100 text-green-600 rounded-2xl font-bold active:scale-95"
                >
                  Resolve
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-400 px-1">RESPONSE PERFORMANCE</h3>
        <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
          <div className="p-5 bg-gray-50 border-b border-gray-100 flex justify-between">
            <span className="font-bold text-gray-500">Resident / Event</span>
            <span className="font-bold text-gray-500">Time</span>
          </div>
          {responseLogs.map((log, i) => (
            <div key={i} className="p-5 flex justify-between items-center border-b border-gray-50 last:border-0">
              <div>
                <p className="font-bold text-gray-800 text-lg">{log.resident}</p>
                <p className="text-sm text-gray-400">{log.event} • {log.date}</p>
              </div>
              <span className={`font-bold px-3 py-1 rounded-full text-sm ${
                parseInt(log.responseTime) < 3 ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
              }`}>
                {log.responseTime}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StaffAlertCenter;
