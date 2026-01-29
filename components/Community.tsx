
import React from 'react';
import { FeedPost } from '../types';

const Community: React.FC = () => {
  const posts: FeedPost[] = [
    {
      id: '1',
      author: 'Sarah (Granddaughter)',
      content: 'Look at little Leo playing in the leaves today! He misses you so much, Grandma.',
      image: 'https://picsum.photos/seed/leo/400/300',
      date: '2 hours ago',
      type: 'family'
    },
    {
      id: '2',
      author: 'Staff Announcement',
      content: 'Dont forget: The Fall Festival starts tomorrow at 3 PM in the courtyard. Hot cider will be served!',
      date: '5 hours ago',
      type: 'announcement'
    },
    {
      id: '3',
      author: 'John (Son)',
      content: 'Thinking of you! See you this Sunday for our weekly lunch.',
      image: 'https://picsum.photos/seed/family/400/300',
      date: 'Yesterday',
      type: 'family'
    }
  ];

  return (
    <div className="py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-[#2D3436]">Circle of Friends</h2>
        <button className="bg-[#4A7C59]/10 text-[#4A7C59] px-4 py-2 rounded-full font-bold text-sm">
          + Share
        </button>
      </div>

      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <div className="p-5 flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                post.type === 'family' ? 'bg-pink-100' : 'bg-blue-100'
              }`}>
                {post.type === 'family' ? '👩‍👧‍👦' : '📢'}
              </div>
              <div>
                <p className="font-bold text-lg text-gray-800">{post.author}</p>
                <p className="text-sm text-gray-400">{post.date}</p>
              </div>
            </div>
            
            {post.image && (
              <img src={post.image} alt="Post content" className="w-full h-64 object-cover" />
            )}

            <div className="p-5">
              <p className="text-xl leading-relaxed text-gray-700">{post.content}</p>
              <div className="mt-4 pt-4 border-t border-gray-50 flex space-x-6">
                <button className="flex items-center space-x-2 text-[#4A7C59] font-bold">
                  <span>❤️</span>
                  <span>Love</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-400 font-bold">
                  <span>💬</span>
                  <span>Reply</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="py-10 text-center text-gray-400">
        <p className="text-lg italic">You're all caught up for today!</p>
      </div>
    </div>
  );
};

export default Community;
