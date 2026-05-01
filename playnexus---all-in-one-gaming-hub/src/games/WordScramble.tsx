import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const WordScramble: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const WORDS = [
    { word: 'REACT', hint: 'Front-end library' },
    { word: 'TYPESCRIPT', hint: 'Typed JavaScript' },
    { word: 'VITE', hint: 'Fast build tool' },
    { word: 'TAILWIND', hint: 'Utility-first CSS' },
    { word: 'NEXUS', hint: 'A connection or center' },
    { word: 'GAMING', hint: 'Electronic interactive activity' }
  ];

  const [level, setLevel] = useState(0);
  const [scrambled, setScrambled] = useState('');
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('');

  const init = (idx: number) => {
    const w = WORDS[idx].word;
    const s = w.split('').sort(() => Math.random() - 0.5).join('');
    setScrambled(s);
    setInput('');
    setStatus('');
  };

  useEffect(() => { init(level); }, [level]);

  const check = () => {
    if (input.toUpperCase() === WORDS[level].word) {
      if (level < WORDS.length - 1) {
        onUpdateScore(100);
        setStatus('CORRECT!');
        setTimeout(() => setLevel(l => l + 1), 1000);
      } else {
        onUpdateScore(500);
        onGameOver(500);
      }
    } else {
      setStatus('WRONG! TRY AGAIN');
    }
  };

  return (
    <div className="flex flex-col items-center max-w-md w-full glass p-8 rounded-3xl">
      <div className="text-[10px] uppercase font-black tracking-widest text-brand-primary mb-2">HINT: {WORDS[level].hint}</div>
      <div className="text-4xl font-black font-display tracking-widest mb-10 text-white animate-pulse">{scrambled}</div>
      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-center text-xl font-bold mb-6 focus:border-brand-primary focus:outline-none"
        placeholder="Unscramble..."
      />
      <button onClick={check} className="w-full py-4 bg-brand-primary text-slate-950 font-black rounded-xl shadow-[0_0_20px_rgba(0,242,255,0.3)]">
        CHECK WORD
      </button>
      {status && <div className={`mt-6 font-black tracking-tighter ${status.includes('WRONG') ? 'text-red-500' : 'text-brand-primary'}`}>{status}</div>}
    </div>
  );
};
