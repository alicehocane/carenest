
import React, { useState } from 'react';

interface StaffAnnounceProps {
  onBack: () => void;
}

const StaffAnnounce: React.FC<StaffAnnounceProps> = ({ onBack }) => {
  const [content, setContent] = useState('');
  const [target, setTarget] = useState<'all' | 'seniors' | 'family'>('all');
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      onBack();
    }, 1500);
  };

  return (
    <div className="py-6 space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
        <h2 className="text-3xl font-bold text-gray-800">New Post</h2>
      </div>

      <div className="space-y-6">
        <section>
          <label className="text-lg font-bold text-gray-600 block mb-2 px-1">Message Content</label>
          <textarea 
            className="w-full h-48 bg-white border border-gray-200 rounded-[2rem] p-6 text-xl focus:border-[#4A90E2] outline-none shadow-sm"
            placeholder="What would you like to share with the community?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </section>

        <section>
          <label className="text-lg font-bold text-gray-600 block mb-3 px-1">Audience</label>
          <div className="flex space-x-3">
            {(['all', 'seniors', 'family'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTarget(t)}
                className={`flex-1 py-3 rounded-2xl font-bold border-2 transition-all ${
                  target === t 
                    ? 'bg-[#4A90E2] text-white border-[#4A90E2]' 
                    : 'bg-white text-gray-400 border-gray-100'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </section>

        <button 
          disabled={!content || isPosting}
          onClick={handlePost}
          className={`w-full p-6 rounded-[2rem] text-2xl font-bold shadow-lg transition-all ${
            content ? 'bg-[#4A90E2] text-white active:scale-95' : 'bg-gray-200 text-gray-400'
          }`}
        >
          {isPosting ? 'Posting...' : 'Post Announcement'}
        </button>
      </div>
    </div>
  );
};

export default StaffAnnounce;
