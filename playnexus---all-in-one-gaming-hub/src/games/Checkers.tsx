import React, { useState } from 'react';
import { GameProps } from '../types';

export const Checkers: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const [board, setBoard] = useState<(string | null)[][]>(() => {
    let b = Array(8).fill(null).map(() => Array(8).fill(null));
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) b[r][c] = 'Black';
    }
    for (let r = 5; r < 8; r++) {
      for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) b[r][c] = 'Red';
    }
    return b;
  });
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [turn, setTurn] = useState<'Red' | 'Black'>('Red');

  const handleClick = (r: number, c: number) => {
    if (!selected) {
      if (board[r][c] === turn) setSelected([r, c]);
    } else {
      const [sr, sc] = selected;
      // Simple move logic
      if ((r + c) % 2 === 1 && !board[r][c]) {
        const dr = r - sr;
        const dc = Math.abs(c - sc);
        if (Math.abs(dr) === 1 && dc === 1) {
          let nb = board.map(row => [...row]);
          nb[r][c] = turn;
          nb[sr][sc] = null;
          setBoard(nb);
          setTurn(turn === 'Red' ? 'Black' : 'Red');
          setSelected(null);
           onUpdateScore(5);
        }
        // Jump logic omitted for simplicity in this version
      } else {
        setSelected(null);
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-xl font-black font-display text-white">{turn}'s Turn</div>
      <div className="grid grid-cols-8 border-4 border-slate-900 shadow-2xl">
        {board.map((row, r) => row.map((cell, c) => (
          <div 
            key={`${r}-${c}`}
            onClick={() => handleClick(r, c)}
            className={`w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center cursor-pointer transition-all ${
              (r + c) % 2 === 0 ? 'bg-orange-100' : 'bg-slate-700'
            } ${selected?.[0] === r && selected?.[1] === c ? 'ring-4 ring-brand-primary ring-inset' : ''}`}
          >
            {cell && (
              <div className={`w-6 h-6 sm:w-10 sm:h-10 rounded-full shadow-lg ${
                cell === 'Red' ? 'bg-red-500 shadow-red-900' : 'bg-slate-950 shadow-black'
              }`} />
            )}
          </div>
        )))}
      </div>
    </div>
  );
};
