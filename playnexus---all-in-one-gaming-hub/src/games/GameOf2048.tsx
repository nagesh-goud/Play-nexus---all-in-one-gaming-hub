import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const GameOf2048: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const [grid, setGrid] = useState<number[][]>(() => {
    let g = Array(4).fill(null).map(() => Array(4).fill(0));
    return spawn(spawn(g));
  });

  function spawn(g: number[][]) {
    let empty: [number, number][] = [];
    g.forEach((r, ri) => r.forEach((c, ci) => { if (c === 0) empty.push([ri, ci]); }));
    if (empty.length === 0) return g;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    let n = [...g.map(row => [...row])];
    n[r][c] = Math.random() > 0.9 ? 4 : 2;
    return n;
  }

  const move = (dir: 'u' | 'd' | 'l' | 'r') => {
    let current = [...grid.map(row => [...row])];
    let changed = false;

    const slide = (row: number[]) => {
      let arr = row.filter(x => x !== 0);
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i+1]) {
          arr[i] *= 2;
          arr.splice(i+1, 1);
          onUpdateScore(arr[i]);
        }
      }
      while (arr.length < 4) arr.push(0);
      return arr;
    };

    if (dir === 'l') {
      current = current.map(r => {
        const next = slide(r);
        if (JSON.stringify(r) !== JSON.stringify(next)) changed = true;
        return next;
      });
    } else if (dir === 'r') {
      current = current.map(r => {
        const next = slide([...r].reverse()).reverse();
        if (JSON.stringify(r) !== JSON.stringify(next)) changed = true;
        return next;
      });
    } else if (dir === 'u') {
      for (let c = 0; c < 4; c++) {
        let col = current.map(r => r[c]);
        let nextCol = slide(col);
        if (JSON.stringify(col) !== JSON.stringify(nextCol)) changed = true;
        nextCol.forEach((v, r) => current[r][c] = v);
      }
    } else if (dir === 'd') {
      for (let c = 0; c < 4; c++) {
        let col = current.map(r => r[c]);
        let nextCol = slide([...col].reverse()).reverse();
        if (JSON.stringify(col) !== JSON.stringify(nextCol)) changed = true;
        nextCol.forEach((v, r) => current[r][c] = v);
      }
    }

    if (changed) setGrid(spawn(current));
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') move('u');
      if (e.key === 'ArrowDown') move('d');
      if (e.key === 'ArrowLeft') move('l');
      if (e.key === 'ArrowRight') move('r');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [grid]);

  return (
    <div className="flex flex-col items-center">
      <div className="p-4 glass rounded-3xl grid grid-cols-4 gap-4 bg-slate-900 border-2 border-white/5">
        {grid.map((r, ri) => r.map((c, ci) => (
          <div key={`${ri}-${ci}`} className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-200 ${
            c === 0 ? 'bg-slate-800 opacity-30' : 
            c === 2 ? 'bg-slate-200 text-slate-900' :
            c === 4 ? 'bg-slate-300 text-slate-900' :
            c === 8 ? 'bg-brand-primary text-slate-950' :
            'bg-brand-secondary text-slate-950 shadow-[0_0_20px_rgba(255,0,234,0.3)]'
          }`}>
            {c !== 0 ? c : ''}
          </div>
        )))}
      </div>
      <div className="mt-8 text-slate-500 font-bold text-xs uppercase tracking-[0.3em]">Use Arrow Keys to Slide Tiles</div>
    </div>
  );
};
