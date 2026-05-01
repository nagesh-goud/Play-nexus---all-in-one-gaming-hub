import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameProps } from '../types';

export const Snake: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const CANVAS_SIZE = 400;
  const GRID_SIZE = 20;
  const INITIAL_SNAKE = [[10, 10], [10, 11], [10, 12]];
  const INITIAL_DIRECTION = [0, -1];
  const INITIAL_FOOD = [5, 5];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const moveSnake = useCallback(() => {
    if (isGameOver) return;

    const newSnake = [...snake];
    const head = [newSnake[0][0] + direction[0], newSnake[0][1] + direction[1]];

    // Check collisions
    if (
      head[0] < 0 || head[0] >= CANVAS_SIZE / GRID_SIZE ||
      head[1] < 0 || head[1] >= CANVAS_SIZE / GRID_SIZE ||
      newSnake.some(segment => segment[0] === head[0] && segment[1] === head[1])
    ) {
      setIsGameOver(true);
      onGameOver(score);
      return;
    }

    newSnake.unshift(head);

    // Check if food eaten
    if (head[0] === food[0] && head[1] === food[1]) {
      const newScore = score + 10;
      setScore(newScore);
      onUpdateScore(newScore);
      setFood([
        Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE))
      ]);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, score, isGameOver, onGameOver, onUpdateScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction[1] !== 1) setDirection([0, -1]); break;
        case 'ArrowDown': if (direction[1] !== -1) setDirection([0, 1]); break;
        case 'ArrowLeft': if (direction[0] !== 1) setDirection([-1, 0]); break;
        case 'ArrowRight': if (direction[0] !== -1) setDirection([1, 0]); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    // Draw food
    ctx.fillStyle = '#ff00ea';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ea';
    ctx.fillRect(food[0] * GRID_SIZE, food[1] * GRID_SIZE, GRID_SIZE - 2, GRID_SIZE - 2);

    // Draw snake
    ctx.fillStyle = '#00f2ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00f2ff';
    snake.forEach(([x, y]) => {
      ctx.fillRect(x * GRID_SIZE, y * GRID_SIZE, GRID_SIZE - 2, GRID_SIZE - 2);
    });
  }, [snake, food]);

  const reset = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(INITIAL_FOOD);
    setScore(0);
    setIsGameOver(false);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-xl font-bold text-brand-primary">Score: {score}</div>
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="bg-slate-900 border-2 border-brand-primary/30 rounded-xl shadow-[0_0_20px_rgba(0,242,255,0.1)]"
      />
      {isGameOver && (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="text-red-500 font-bold text-2xl uppercase tracking-widest">Game Over!</div>
          <button onClick={reset} className="px-8 py-2 bg-brand-primary text-slate-950 font-bold rounded-lg uppercase tracking-wider">
            Replay
          </button>
        </div>
      )}
    </div>
  );
};
