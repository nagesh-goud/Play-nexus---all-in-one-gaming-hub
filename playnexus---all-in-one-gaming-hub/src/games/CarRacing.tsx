import React, { useState, useEffect, useRef } from 'react';
import { GameProps } from '../types';

export const CarRacing: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let carX = 175;
    let obstacles: any[] = [];
    let speed = 5;
    let frames = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') carX -= 40;
      if (e.key === 'ArrowRight') carX += 40;
      carX = Math.max(50, Math.min(canvas.width - 100, carX));
    };
    window.addEventListener('keydown', handleKeyDown);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Road
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(50, 0, canvas.width - 100, canvas.height);
      ctx.strokeStyle = '#fff'; ctx.setLineDash([20, 20]);
      ctx.beginPath(); ctx.moveTo(canvas.width/2, 0); ctx.lineTo(canvas.width/2, canvas.height); ctx.stroke();
      
      // Player Car
      ctx.fillStyle = '#00f2ff';
      ctx.fillRect(carX, canvas.height - 100, 50, 80);
      
      // Obstacles
      if (frames % 60 === 0) {
        const lane = Math.floor(Math.random() * 3);
        obstacles.push({ x: 75 + lane * 100, y: -100 });
      }
      
      ctx.fillStyle = '#ff00ea';
      obstacles.forEach((o, i) => {
        o.y += speed;
        ctx.fillRect(o.x, o.y, 50, 80);
        
        // Collision
        if (o.y > canvas.height - 180 && o.y < canvas.height - 20 && o.x < carX + 50 && o.x + 50 > carX) {
           onGameOver(score);
           return;
        }
        
        if (o.y > canvas.height) {
          obstacles.splice(i, 1);
          setScore(s => {
            const ns = s + 10;
            onUpdateScore(ns);
            return ns;
          });
        }
      });
      
      frames++;
      speed += 0.001;
      requestAnimationFrame(draw);
    };
    draw();
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return <canvas ref={canvasRef} width={400} height={600} className="glass rounded-3xl neon-border" />;
};
