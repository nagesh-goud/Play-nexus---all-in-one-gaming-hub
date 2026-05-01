import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const WhackAMole: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const [moles, setMoles] = useState(Array(9).fill(false));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (timeLeft <= 0) { onGameOver(score); return; }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    const nextMole = () => {
      if (timeLeft <= 0) return;
      const idx = Math.floor(Math.random() * 9);
      setMoles(prev => prev.map((m, i) => i === idx ? true : m));
      setTimeout(() => {
        setMoles(prev => prev.map((m, i) => i === idx ? false : m));
        nextMole();
      }, 800 + Math.random() * 1000);
    };
    nextMole();
  }, []);

  const whack = (i: number) => {
    if (moles[i]) {
      setScore(s => {
        const ns = s + 10;
        onUpdateScore(ns);
        return ns;
      });
      setMoles(prev => prev.map((m, x) => x === i ? false : m));
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-full mb-8 font-black font-display text-brand-primary tracking-widest uppercase">
        <span>TIME: {timeLeft}s</span>
        <span>WHACKS: {score / 10}</span>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {moles.map((active, i) => (
          <div 
            key={i} 
            className="w-24 h-24 bg-slate-800 rounded-full border-b-8 border-slate-900 shadow-inner flex items-center justify-center relative overflow-hidden"
            onClick={() => whack(i)}
          >
            <div className={`w-20 h-20 bg-orange-700 rounded-full transition-all duration-200 transform ${active ? 'translate-y-2' : 'translate-y-20'}`}>
               <div className="flex justify-center pt-4">👀</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
