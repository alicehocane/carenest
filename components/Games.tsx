
import React from 'react';

const Games: React.FC = () => {
  const games = [
    { title: 'Word Hunt', icon: '🔍', color: 'bg-blue-100' },
    { title: 'Solitaire', icon: '🃏', color: 'bg-green-100' },
    { title: 'Brain Match', icon: '🧠', color: 'bg-orange-100' },
    { title: 'Crossword', icon: '✏️', color: 'bg-yellow-100' },
    { title: 'Sudoku', icon: '🔢', color: 'bg-purple-100' },
    { title: 'Art Fun', icon: '🎨', color: 'bg-pink-100' },
  ];

  return (
    <div className="py-6 space-y-6">
      <header className="mb-6">
        <h2 className="text-3xl font-bold text-[#2D3436]">Fun & Games</h2>
        <p className="text-xl text-gray-500">Keep your mind sharp and happy!</p>
      </header>

      <div className="grid grid-cols-2 gap-6">
        {games.map((game, i) => (
          <button 
            key={i}
            className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4 active:scale-95 transition-transform"
          >
            <div className={`${game.color} w-20 h-20 rounded-3xl flex items-center justify-center text-5xl`}>
              {game.icon}
            </div>
            <span className="text-xl font-bold text-gray-800">{game.title}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 bg-[#4A90E2]/10 p-6 rounded-[2rem] border border-[#4A90E2]/20">
        <p className="text-center text-[#4A90E2] font-bold text-lg">
          More games added every Tuesday! 🎈
        </p>
      </div>
    </div>
  );
};

export default Games;
