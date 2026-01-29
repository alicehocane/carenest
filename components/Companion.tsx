
import React, { useState, useEffect, useRef } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

const Companion: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello, Eleanor! I'm Nestle. Is there anything I can help you with today? You can ask me about the weather or your schedule.", timestamp: new Date() }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleAsk = async (text: string) => {
    const userMsg: Message = { role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);
    
    const response = await getGeminiResponse(text);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', text: response, timestamp: new Date() }]);
  };

  const suggestions = [
    "What's for lunch?",
    "Tell me a joke",
    "Where is the library?",
    "How is the weather?"
  ];

  return (
    <div className="py-4 h-full flex flex-col">
      <div className="text-center mb-4">
        <div className="bg-[#E8F3EB] w-24 h-24 rounded-full flex items-center justify-center text-5xl mx-auto mb-2 border-4 border-white shadow-sm">
          🤖
        </div>
        <h2 className="text-2xl font-bold text-[#4A7C59]">Nestle</h2>
        <p className="text-gray-500">Your Personal Assistant</p>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 px-2 pb-4 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`max-w-[85%] p-5 rounded-3xl text-xl leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-[#4A7C59] text-white rounded-tr-none' 
                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-3xl border border-gray-100 flex space-x-1">
              <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pb-6 space-y-4">
        <div className="flex overflow-x-auto space-x-2 no-scrollbar pb-2">
          {suggestions.map(s => (
            <button 
              key={s}
              onClick={() => handleAsk(s)}
              className="whitespace-nowrap bg-white border border-gray-200 px-4 py-2 rounded-full text-lg font-medium text-gray-600 active:bg-gray-100"
            >
              {s}
            </button>
          ))}
        </div>
        
        <div className="flex space-x-3">
          <input 
            type="text" 
            placeholder="Type a message..."
            className="flex-1 bg-white border border-gray-200 rounded-2xl px-5 py-4 text-xl focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/20"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.currentTarget.value) {
                handleAsk(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
          />
          <button 
            className="bg-[#4A7C59] text-white w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-lg active:scale-95"
            onClick={() => {
              const input = document.querySelector('input');
              if (input && input.value) {
                handleAsk(input.value);
                input.value = '';
              }
            }}
          >
            🎤
          </button>
        </div>
      </div>
    </div>
  );
};

export default Companion;
