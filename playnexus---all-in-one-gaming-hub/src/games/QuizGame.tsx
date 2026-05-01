import React, { useState } from 'react';
import { GameProps } from '../types';

export const QuizGame: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const QUESTIONS = [
    { q: 'Which company created React?', a: ['Google', 'Meta', 'Microsoft', 'Apple'], correct: 1 },
    { q: 'What does CSS stand for?', a: ['Casual Style Sheet', 'Computer Style Sheet', 'Cascading Style Sheet', 'Core Style Sheet'], correct: 2 },
    { q: 'Which of these is NOT a JS framework?', a: ['Vue', 'Angular', 'Svelte', 'Django'], correct: 3 },
    { q: 'What is the capital of Japan?', a: ['Seoul', 'Beijing', 'Tokyo', 'Bangkok'], correct: 2 }
  ];

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);

  const answer = (i: number) => {
    if (i === QUESTIONS[idx].correct) {
      setScore(s => s + 100);
      onUpdateScore(score + 100);
    }
    if (idx < QUESTIONS.length - 1) {
      setIdx(s => s + 1);
    } else {
      onGameOver(score + (i === QUESTIONS[idx].correct ? 100 : 0));
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xl">
      <div className="mb-2 text-[10px] font-black tracking-widest text-slate-500 uppercase">Question {idx + 1} of {QUESTIONS.length}</div>
      <div className="text-2xl font-bold font-display mb-10 text-center">{QUESTIONS[idx].q}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {QUESTIONS[idx].a.map((opt, i) => (
          <button
            key={i}
            onClick={() => answer(i)}
            className="p-6 glass rounded-2xl text-left font-bold hover:bg-brand-primary hover:text-slate-950 transition-all border border-white/5 active:scale-95"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};
