
import React, { useState } from 'react';

interface ShareMomentProps {
  onBack: () => void;
}

const ShareMoment: React.FC<ShareMomentProps> = ({ onBack }) => {
  const [text, setText] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSend = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onBack();
    }, 2500);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-[#E8F3EB] flex flex-col items-center justify-center p-10 text-center z-50">
        <div className="text-9xl mb-10 animate-bounce">💌</div>
        <h2 className="text-5xl font-bold text-[#4A7C59] mb-6">Sent!</h2>
        <p className="text-2xl text-gray-600 leading-relaxed">
          Your family will be so happy to see this.
        </p>
        <div className="mt-12 bg-white/50 px-6 py-3 rounded-full flex items-center space-x-2 border border-[#4A7C59]/20">
          <span>🔒</span>
          <span className="text-sm font-bold text-[#4A7C59]">Sent over secure connection</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col py-6 animate-in slide-in-from-right duration-500">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Share a Moment</h2>
        <button onClick={onBack} className="text-4xl p-3 bg-gray-100 rounded-full">✕</button>
      </div>

      <div className="flex-1 space-y-8">
        <div className="bg-blue-50 p-4 rounded-2xl flex items-center space-x-3 border border-blue-100">
          <span className="text-xl">👁️</span>
          <p className="text-sm font-bold text-blue-700">Only your Family Circle can see this post.</p>
        </div>

        <section>
          <label className="text-2xl font-bold text-[#4A7C59] block mb-4">How are you today?</label>
          <textarea 
            className="w-full h-40 bg-white border-2 border-gray-100 rounded-[2rem] p-6 text-2xl focus:border-[#4A7C59] outline-none shadow-inner"
            placeholder="Type your message here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </section>

        <section>
          <label className="text-2xl font-bold text-[#4A7C59] block mb-4">Add a Photo?</label>
          <div className="grid grid-cols-2 gap-4">
            <button className="aspect-square bg-gray-100 rounded-[2rem] flex flex-col items-center justify-center border-4 border-dashed border-gray-200 active:bg-gray-200">
              <span className="text-5xl mb-2">📸</span>
              <span className="text-xl font-bold text-gray-500">Take Photo</span>
            </button>
            <div className="aspect-square bg-white border-2 border-gray-100 rounded-[2rem] flex items-center justify-center p-2 relative overflow-hidden opacity-50">
              <span className="text-4xl">🖼️</span>
              <span className="absolute bottom-4 text-sm font-bold text-gray-400">Gallery</span>
            </div>
          </div>
        </section>
      </div>

      <div className="space-y-4">
        <div className="text-center text-gray-400 text-sm flex items-center justify-center space-x-2">
          <span>🔒</span>
          <span>End-to-end encrypted sharing</span>
        </div>
        <button 
          disabled={!text}
          onClick={handleSend}
          className={`w-full p-8 rounded-[2.5rem] text-3xl font-bold shadow-xl transition-all ${
            text ? 'bg-[#4A7C59] text-white active:scale-95' : 'bg-gray-200 text-gray-400'
          }`}
        >
          Send to Family
        </button>
      </div>
    </div>
  );
};

export default ShareMoment;
