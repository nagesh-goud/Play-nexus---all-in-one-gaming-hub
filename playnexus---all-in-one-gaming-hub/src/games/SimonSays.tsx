import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const SimonSays: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const COLORS = ['green', 'red', 'yellow', 'blue'];
  const [sequence, setSequence] = useState<string[]>([]);
  const [userSequence, setUserSequence] = useState<string[]>([]);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'showing' | 'user'>('idle');

  const startNewRound = () => {
    const nextColor = COLORS[Math.floor(Math.random() * 4)];
    const nextSequence = [...sequence, nextColor];
    setSequence(nextSequence);
    showSequence(nextSequence);
  };

  const showSequence = async (seq: string[]) => {
    setStatus('showing');
    for (let color of seq) {
      await new Promise(r => setTimeout(r, 600));
      setActiveColor(color);
      await new Promise(r => setTimeout(r, 400));
      setActiveColor(null);
    }
    setStatus('user');
    setUserSequence([]);
  };

  const handlePress = (color: string) => {
    if (status !== 'user') return;
    
    const nextUserSeq = [...userSequence, color];
    setUserSequence(nextUserSeq);
    
    // Play sound/feedback
    setActiveColor(color);
    setTimeout(() => setActiveColor(null), 200);

    if (color !== sequence[nextUserSeq.length - 1]) {
      onGameOver(sequence.length * 10);
      setStatus('idle');
      return;
    }

    if (nextUserSeq.length === sequence.length) {
      onUpdateScore(sequence.length * 10);
      setTimeout(startNewRound, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 text-xl font-black text-white">{status === 'idle' ? 'GET READY' : status === 'showing' ? 'WATCH...' : 'YOUR TURN!'}</div>
      <div className="grid grid-cols-2 gap-4">
        {COLORS.map(c => (
          <button
            key={c}
            onClick={() => handlePress(c)}
            className={`w-24 h-24 sm:w-32 sm:h-32 rounded-3xl border-4 transition-all ${
              c === 'green' ? 'bg-green-600 border-green-800' : 
              c === 'red' ? 'bg-red-600 border-red-800' : 
              c === 'yellow' ? 'bg-yellow-400 border-yellow-600' : 
              'bg-blue-600 border-blue-800'
            } ${activeColor === c ? 'brightness-150 scale-105 shadow-[0_0_30px_rgba(255,255,255,0.5)]' : 'opacity-60'}`}
          />
        ))}
      </div>
      {status === 'idle' && (
        <button onClick={startNewRound} className="mt-8 px-10 py-3 bg-brand-primary text-slate-950 font-black rounded-xl uppercase tracking-widest">
          Start Game
        </button>
      )}
    </div>
  );
};
