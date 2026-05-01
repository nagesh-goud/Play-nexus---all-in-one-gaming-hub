import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameProps } from '../types';

export const FlappyBird: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let birdY = 150, velocity = 0, gravity = 0.4;
    let pipes: any[] = [];
    let frame = 0;
    const pipeWidth = 50, gap = 120;

    const jump = () => { velocity = -7; };
    window.addEventListener('mousedown', jump);
    window.addEventListener('keydown', (e) => e.code === 'Space' && jump());

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      velocity += gravity;
      birdY += velocity;
      
      // Bird
      ctx.fillStyle = '#ff00ea';
      ctx.fillRect(50, birdY, 30, 30);
      
      // Pipes
      if (frame % 90 === 0) {
        let h = Math.random() * (canvas.height - gap - 100) + 50;
        pipes.push({ x: canvas.width, h });
      }
      
      ctx.fillStyle = '#00f2ff';
      pipes.forEach((p, i) => {
        p.x -= 3;
        ctx.fillRect(p.x, 0, pipeWidth, p.h);
        ctx.fillRect(p.x, p.h + gap, pipeWidth, canvas.height - p.h - gap);
        
        // Collision
        if ((50 + 30 > p.x && 50 < p.x + pipeWidth) && (birdY < p.h || birdY + 30 > p.h + gap)) {
          onGameOver(score);
          return;
        }
        
        if (p.x === 50) {
          setScore(s => {
            const ns = s + 1;
            onUpdateScore(ns);
            return ns;
          });
        }
      });
      
      if (birdY > canvas.height || birdY < 0) { onGameOver(score); return; }
      
      frame++;
      requestAnimationFrame(draw);
    };
    draw();
  }, []);

  return <canvas ref={canvasRef} width={400} height={500} className="glass rounded-3xl neon-border" />;
};
