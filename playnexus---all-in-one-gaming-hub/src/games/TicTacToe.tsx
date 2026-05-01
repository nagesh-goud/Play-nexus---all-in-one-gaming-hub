import React, { useState } from 'react';
import { GameProps } from '../types';

export const TicTacToe: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const calculateWinner = (squares: any[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (i: number) => {
    if (calculateWinner(board) || board[i]) return;
    const nextBoard = board.slice();
    nextBoard[i] = isXNext ? 'X' : 'O';
    setBoard(nextBoard);
    setIsXNext(!isXNext);

    const winner = calculateWinner(nextBoard);
    if (winner === 'X') {
      onUpdateScore(100);
      onGameOver(100);
    } else if (!nextBoard.includes(null)) {
      onGameOver(50);
    }
  };

  const winner = calculateWinner(board);
  const status = winner ? `Winner: ${winner}` : board.includes(null) ? `Next player: ${isXNext ? 'X' : 'O'}` : "It's a draw!";

  return (
    <div className="flex flex-col items-center">
      <div className="text-xl font-bold mb-6 text-brand-primary">{status}</div>
      <div className="grid grid-cols-3 gap-3">
        {board.map((square, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-20 s:w-24 h-20 s:h-24 glass flex items-center justify-center text-4xl font-bold rounded-xl hover:bg-white/10 transition-colors"
          >
            <span className={square === 'X' ? 'text-brand-primary' : 'text-brand-secondary'}>
              {square}
            </span>
          </button>
        ))}
      </div>
      {(winner || !board.includes(null)) && (
        <button
          onClick={() => {
            setBoard(Array(9).fill(null));
            setIsXNext(true);
          }}
          className="mt-8 px-6 py-2 bg-brand-primary text-slate-950 font-bold rounded-lg"
        >
          Reset Game
        </button>
      )}
    </div>
  );
};
