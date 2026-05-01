import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const Hangman: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const WORDS = ['GAMING', 'NEXUS', 'PLAYSTATION', 'ARCADE', 'CONSOLE', 'PIXEL', 'GENIUS', 'RETRO', 'JOYSTICK', 'VICTORY'];
  const [word, setWord] = useState('');
  const [guessed, setGuessed] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const MAX_MISTAKES = 6;

  const init = () => {
    setWord(WORDS[Math.floor(Math.random() * WORDS.length)]);
    setGuessed([]);
    setMistakes(0);
  };

  useEffect(() => { init(); }, []);

  const guess = (letter: string) => {
    if (guessed.includes(letter) || mistakes >= MAX_MISTAKES) return;
    setGuessed(prev => [...prev, letter]);
    if (!word.includes(letter)) setMistakes(m => m + 1);
  };

  const isWin = word && word.split('').every(l => guessed.includes(l));
  const isLoss = mistakes >= MAX_MISTAKES;

  useEffect(() => {
    if (isWin) { onUpdateScore(200); onGameOver(200); }
    if (isLoss) onGameOver(0);
  }, [isWin, isLoss]);

  return (
    <div className="flex flex-col items-center">
      <div className="text-4xl font-mono mb-12 tracking-[0.5em] text-brand-primary">
        {word.split('').map(l => (guessed.includes(l) ? l : '_')).join('')}
      </div>
      
      <div className="mb-8 text-slate-500 font-bold uppercase tracking-widest">
        Lives: {Array(MAX_MISTAKES - mistakes).fill('❤️').join('')}
      </div>

      <div className="grid grid-cols-7 sm:grid-cols-9 gap-2 max-w-xl">
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => (
          <button
            key={l}
            disabled={guessed.includes(l)}
            onClick={() => guess(l)}
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded flex items-center justify-center font-bold transition-all ${
              guessed.includes(l) ? (word.includes(l) ? 'bg-green-600/20 text-green-500' : 'bg-red-600/20 text-red-500') : 'glass hover:bg-white/10'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {(isWin || isLoss) && (
        <div className="mt-8 text-center animate-bounce">
          <div className={`text-2xl font-black mb-4 ${isWin ? 'text-brand-primary' : 'text-red-500'}`}>
            {isWin ? 'WORD REVEALED!' : `FAILED! WORD WAS: ${word}`}
          </div>
          <button onClick={init} className="px-8 py-2 bg-brand-primary text-slate-950 font-bold rounded-xl uppercase">Next Word</button>
        </div>
      )}
    </div>
  );
};
