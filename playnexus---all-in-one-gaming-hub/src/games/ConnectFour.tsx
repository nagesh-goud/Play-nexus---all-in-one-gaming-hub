import React, { useState } from 'react';
import { GameProps } from '../types';

export const ConnectFour: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const ROWS = 6;
  const COLS = 7;
  const [board, setBoard] = useState(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
  const [currentPlayer, setCurrentPlayer] = useState<'Red' | 'Yellow'>('Red');
  const [winner, setWinner] = useState<string | null>(null);

  const checkWinner = (grid: any[][]) => {
    // Horizontal
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        if (grid[r][c] && grid[r][c] === grid[r][c+1] && grid[r][c] === grid[r][c+2] && grid[r][c] === grid[r][c+3]) return grid[r][c];
      }
    }
    // Vertical
    for (let r = 0; r < ROWS - 3; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] && grid[r][c] === grid[r+1][c] && grid[r][c] === grid[r+2][c] && grid[r][c] === grid[r+3][c]) return grid[r][c];
      }
    }
    // Diagonal
    for (let r = 0; r < ROWS - 3; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        if (grid[r][c] && grid[r][c] === grid[r+1][c+1] && grid[r][c] === grid[r+2][c+2] && grid[r][c] === grid[r+3][c+3]) return grid[r][c];
        if (grid[r][c+3] && grid[r][c+3] === grid[r+1][c+2] && grid[r][c+3] === grid[r+2][c+1] && grid[r][c+3] === grid[r+3][c]) return grid[r][c+3];
      }
    }
    return null;
  };

  const drop = (c: number) => {
    if (winner) return;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (!board[r][c]) {
        const nextBoard = board.map((row, ri) => ri === r ? row.map((cell, ci) => ci === c ? currentPlayer : cell) : row);
        setBoard(nextBoard);
        const win = checkWinner(nextBoard);
        if (win) {
          setWinner(win);
          onUpdateScore(200);
          onGameOver(200);
        } else {
          setCurrentPlayer(currentPlayer === 'Red' ? 'Yellow' : 'Red');
        }
        break;
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 text-xl font-black font-display uppercase tracking-widest text-white">
        {winner ? `${winner} Wins!` : `${currentPlayer}'s Turn`}
      </div>
      <div className="bg-blue-600 p-4 rounded-3xl shadow-2xl border-4 border-blue-800">
        <div className="grid grid-cols-7 gap-3">
          {board[0].map((_, c) => (
            <div key={c} onClick={() => drop(c)} className="grid grid-rows-6 gap-3 cursor-pointer">
              {board.map((row, r) => (
                <div key={r} className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-900 rounded-full flex items-center justify-center shadow-inner">
                  {row[c] && <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-lg ${row[c] === 'Red' ? 'bg-red-500 shadow-red-900/50' : 'bg-yellow-400 shadow-yellow-900/50'}`} />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
