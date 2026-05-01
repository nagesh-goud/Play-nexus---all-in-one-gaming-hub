import React, { useState } from 'react';
import { GameProps } from '../types';

export const Sudoku: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  // Ultra simple Sudoku placeholder for now
  const initialBoard = [
    [5, 3, null, null, 7, null, null, null, null],
    [6, null, null, 1, 9, 5, null, null, null],
    [null, 9, 8, null, null, null, null, 6, null],
    [8, null, null, null, 6, null, null, null, 3],
    [4, null, null, 8, null, 3, null, null, 1],
    [7, null, null, null, 2, null, null, null, 6],
    [null, 6, null, null, null, null, 2, 8, null],
    [null, null, null, 4, 1, 9, null, null, 5],
    [null, null, null, null, 8, null, null, 7, 9]
  ];

  const [board, setBoard] = useState(initialBoard);

  const handleCellChange = (r: number, c: number, val: string) => {
    const num = parseInt(val);
    if (isNaN(num) || num < 1 || num > 9) return;
    
    const newBoard = board.map((row, ri) => 
      row.map((cell, ci) => (ri === r && ci === c ? num : cell))
    );
    setBoard(newBoard);
    
    // Check if complete (very simple check for placeholder)
    if (!newBoard.flat().includes(null)) {
      onUpdateScore(500);
      onGameOver(500);
    }
  };

  return (
    <div className="flex flex-col items-center max-w-full overflow-auto">
      <div className="grid grid-cols-9 border-2 border-brand-primary">
        {board.map((row, r) => (
          row.map((cell, c) => (
            <div key={`${r}-${c}`} className="w-8 h-8 sm:w-10 sm:h-10 border border-white/10">
              <input
                type="text"
                maxLength={1}
                value={cell || ''}
                readOnly={initialBoard[r][c] !== null}
                onChange={(e) => handleCellChange(r, c, e.target.value)}
                className={`w-full h-full text-center bg-transparent focus:outline-none focus:bg-brand-primary/20 ${initialBoard[r][c] !== null ? 'text-slate-500' : 'text-brand-primary font-bold'}`}
              />
            </div>
          ))
        ))}
      </div>
    </div>
  );
};
