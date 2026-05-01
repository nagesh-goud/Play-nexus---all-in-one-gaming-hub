import React, { useState, useEffect, useRef } from 'react';
import { GameProps } from '../types';

export const Pong: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let ballX = canvas.width / 2;
    let ballY = canvas.height / 2;
    let dx = 4, dy = 4;
    let paddleHeight = 60, paddleWidth = 10;
    let playerY = (canvas.height - paddleHeight) / 2;
    let aiY = (canvas.height - paddleHeight) / 2;
    let aiSpeed = 3;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      playerY = e.clientY - rect.top - paddleHeight / 2;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Ball
      ctx.beginPath(); ctx.arc(ballX, ballY, 8, 0, Math.PI*2); ctx.fillStyle = '#00f2ff'; ctx.fill(); ctx.closePath();
      
      // Paddles
      ctx.fillStyle = '#ff00ea'; ctx.fillRect(10, playerY, paddleWidth, paddleHeight); // Player
      ctx.fillStyle = '#7000ff'; ctx.fillRect(canvas.width - 20, aiY, paddleWidth, paddleHeight); // AI
      
      ballX += dx; ballY += dy;
      
      if (ballY < 10 || ballY > canvas.height - 10) dy = -dy;
      
      // AI simple logic
      if (aiY + paddleHeight / 2 < ballY) aiY += aiSpeed;
      else aiY -= aiSpeed;
      
      // Collision
      if (ballX < 30 && ballY > playerY && ballY < playerY + paddleHeight) { dx = -dx; dx *= 1.1; setScore(s => s + 10); onUpdateScore(score + 10); }
      if (ballX > canvas.width - 30 && ballY > aiY && ballY < aiY + paddleHeight) dx = -dx;
      
      if (ballX < 0) { onGameOver(score); return; }
      if (ballX > canvas.width) { ballX = canvas.width/2; ballY = canvas.height/2; dx = -dx; }
      
      requestAnimationFrame(draw);
    };
    draw();
    return () => canvas.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <canvas ref={canvasRef} width={600} height={400} className="glass rounded-3xl w-full max-w-2xl cursor-none neon-border" />;
};
