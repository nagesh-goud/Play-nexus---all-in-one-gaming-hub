import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const Minesweeper: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const SIZE = 8;
  const MINES = 10;
  
  const [grid, setGrid] = useState<{ isMine: boolean, revealed: boolean, flagged: boolean, neighbors: number }[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);

  const init = () => {
    let newGrid = Array(SIZE).fill(null).map(() => Array(SIZE).fill(null).map(() => ({
      isMine: false, revealed: false, flagged: false, neighbors: 0
    })));

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < MINES) {
      const r = Math.floor(Math.random() * SIZE);
      const c = Math.floor(Math.random() * SIZE);
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true;
        minesPlaced++;
      }
    }

    // Neighbors
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (!newGrid[r][c].isMine) {
          let n = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (r+dr >= 0 && r+dr < SIZE && c+dc >= 0 && c+dc < SIZE && newGrid[r+dr][c+dc].isMine) n++;
            }
          }
          newGrid[r][c].neighbors = n;
        }
      }
    }
    setGrid(newGrid);
    setGameOver(false);
    setWin(false);
  };

  useEffect(() => { init(); }, []);

  const reveal = (r: number, c: number) => {
    if (gameOver || win || grid[r][c].revealed || grid[r][c].flagged) return;

    let newGrid = [...grid.map(row => [...row])];
    if (newGrid[r][c].isMine) {
      setGameOver(true);
      revealAllMines(newGrid);
      onGameOver(0);
      return;
    }

    const floodFill = (ri: number, ci: number) => {
      if (ri < 0 || ri >= SIZE || ci < 0 || ci >= SIZE || newGrid[ri][ci].revealed || newGrid[ri][ci].isMine) return;
      newGrid[ri][ci].revealed = true;
      if (newGrid[ri][ci].neighbors === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) floodFill(ri+dr, ci+dc);
        }
      }
    };

    floodFill(r, c);
    setGrid(newGrid);

    // Check win
    if (newGrid.flat().filter(cell => !cell.isMine && !cell.revealed).length === 0) {
      setWin(true);
      onUpdateScore(500);
      onGameOver(500);
    }
  };

  const revealAllMines = (g: any[][]) => {
    setGrid(g.map(row => row.map(cell => cell.isMine ? { ...cell, revealed: true } : cell)));
  };

  const flag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || win || grid[r][c].revealed) return;
    let newGrid = [...grid.map(row => [...row])];
    newGrid[r][c].flagged = !newGrid[r][c].flagged;
    setGrid(newGrid);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-8 gap-1 p-2 glass rounded-xl">
        {grid.map((row, r) => row.map((cell, c) => (
          <div 
            key={`${r}-${c}`}
            onClick={() => reveal(r, c)}
            onContextMenu={(e) => flag(e, r, c)}
            className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded cursor-pointer transition-all ${cell.revealed ? 'bg-slate-800' : 'bg-slate-700 hover:bg-slate-600 shadow-inner'}`}
          >
            {cell.revealed ? (
              cell.isMine ? '💣' : cell.neighbors > 0 ? cell.neighbors : ''
            ) : cell.flagged ? '🚩' : ''}
          </div>
        )))}
      </div>
      {(gameOver || win) && (
        <div className="mt-8 text-center">
          <div className={`text-xl font-black mb-4 ${win ? 'text-brand-primary' : 'text-red-500'}`}>
            {win ? 'MISSION CLEAR!' : 'SYSTEM FAILURE!'}
          </div>
          <button onClick={init} className="px-8 py-2 bg-brand-primary text-slate-950 font-bold rounded-lg uppercase tracking-wider">
            Retry
          </button>
        </div>
      )}
    </div>
  );
};
