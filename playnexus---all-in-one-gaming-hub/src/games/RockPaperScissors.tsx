import React, { useState } from 'react';
import { GameProps } from '../types';

export const RockPaperScissors: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const choices = ['Rock', 'Paper', 'Scissors'];
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [compChoice, setCompChoice] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const play = (choice: string) => {
    const computer = choices[Math.floor(Math.random() * 3)];
    setUserChoice(choice);
    setCompChoice(computer);

    if (choice === computer) setResult('Tie!');
    else if (
      (choice === 'Rock' && computer === 'Scissors') ||
      (choice === 'Paper' && computer === 'Rock') ||
      (choice === 'Scissors' && computer === 'Paper')
    ) {
      setResult('You Win!');
      onUpdateScore(100);
    } else {
      setResult('Computer Wins!');
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-8 mb-12">
        {choices.map(c => (
          <button 
            key={c} onClick={() => play(c)}
            className="w-24 h-24 glass rounded-3xl flex flex-col items-center justify-center hover:scale-110 transition-transform neon-border group"
          >
            <span className="text-3xl mb-1">{c === 'Rock' ? '✊' : c === 'Paper' ? '✋' : '✌'}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest group-hover:text-brand-primary">{c}</span>
          </button>
        ))}
      </div>
      
      {result && (
        <div className="text-center animate-in fade-in zoom-in duration-300">
          <div className="flex gap-12 mb-6 items-center justify-center">
             <div className="text-center">
               <div className="text-[10px] text-slate-500 font-bold mb-2">YOU</div>
               <div className="text-4xl">{userChoice === 'Rock' ? '✊' : userChoice === 'Paper' ? '✋' : '✌'}</div>
             </div>
             <div className="text-2xl font-black italic text-brand-primary">VS</div>
             <div className="text-center">
               <div className="text-[10px] text-slate-500 font-bold mb-2">CPU</div>
               <div className="text-4xl">{compChoice === 'Rock' ? '✊' : compChoice === 'Paper' ? '✋' : '✌'}</div>
             </div>
          </div>
          <div className="text-2xl font-black font-display text-white mb-8">{result.toUpperCase()}</div>
          <button 
            onClick={() => { setResult(null); setUserChoice(null); setCompChoice(null); }}
            className="px-8 py-2 bg-brand-primary text-slate-950 font-bold rounded-xl"
          >
            PLAY AGAIN
          </button>
        </div>
      )}
    </div>
  );
};
