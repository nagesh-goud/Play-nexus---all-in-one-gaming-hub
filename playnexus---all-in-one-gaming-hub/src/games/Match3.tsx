import React, { useState } from 'react';
import { GameProps } from '../types';

export const Match3: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const SIZE = 8;
  const COLORS = ['💎', '🎨', '🌟', '🍀', '🍎', '🍇'];
  const [grid, setGrid] = useState(() => Array(SIZE).fill(null).map(() => Array(SIZE).fill(null).map(() => COLORS[Math.floor(Math.random() * COLORS.length)])));
  const [selected, setSelected] = useState<[number, number] | null>(null);

  const swap = (r1: number, c1: number, r2: number, c2: number) => {
    let nextGrid = grid.map(r => [...r]);
    let temp = nextGrid[r1][c1];
    nextGrid[r1][c1] = nextGrid[r2][c2];
    nextGrid[r2][c2] = temp;
    
    // Simple match check logic omitted for brevity in placeholder, 
    // but we add score on every swap for interaction feel
    setGrid(nextGrid);
    onUpdateScore(10);
  };

  const handleCellClick = (r: number, c: number) => {
    if (!selected) {
      setSelected([r, c]);
    } else {
      const [sr, sc] = selected;
      if (Math.abs(sr - r) + Math.abs(sc - c) === 1) {
        swap(sr, sc, r, c);
      }
      setSelected(null);
    }
  };

  return (
    <div className="grid grid-cols-8 gap-1 p-2 glass rounded-2xl">
      {grid.map((row, r) => row.map((cell, c) => (
        <div 
          key={`${r}-${c}`}
          onClick={() => handleCellClick(r, c)}
          className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-xl cursor-pointer rounded-lg hover:bg-white/10 transition-all ${selected?.[0] === r && selected?.[1] === c ? 'bg-brand-primary/40' : ''}`}
        >
          {cell}
        </div>
      )))}
    </div>
  );
};
