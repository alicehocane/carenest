
import React, { useState } from 'react';
import { Message } from '../types';

interface MessageStaffProps {
  residentName: string;
  onBack: () => void;
}

const MessageStaff: React.FC<MessageStaffProps> = ({ residentName, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'staff', text: "Hello! This is Nurse Kelly. How can I help you today?", timestamp: new Date(Date.now() - 3600000) }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMsg: Message = { role: 'user', text: inputText, timestamp: new Date() };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');

    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'staff', 
        text: "Thanks for your message. I'll check on Eleanor and get back to you shortly!", 
        timestamp: new Date() 
      }]);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col py-4 animate-in slide-in-from-right duration-500">
      <div className="flex items-center space-x-4 mb-6">
        <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Care Staff</h2>
          <p className="text-sm text-green-500 font-bold">• Active now</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 px-1 pb-4 no-scrollbar">
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`max-w-[85%] p-4 rounded-2xl text-lg shadow-sm ${
              msg.role === 'user' 
                ? 'bg-[#E97451] text-white rounded-tr-none' 
                : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
            }`}>
              {msg.text}
              <div className={`text-[10px] mt-1 opacity-60 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pb-4 flex space-x-2">
        <input 
          type="text" 
          placeholder="Message care staff..."
          className="flex-1 bg-white border border-gray-200 rounded-2xl px-5 py-4 text-lg focus:outline-none"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button 
          onClick={handleSend}
          className="bg-[#E97451] text-white w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-lg active:scale-95"
        >
          发送
        </button>
      </div>
    </div>
  );
};

export default MessageStaff;
