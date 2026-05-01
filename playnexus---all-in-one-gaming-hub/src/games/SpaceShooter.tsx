import React, { useRef, useEffect, useState } from 'react';
import { GameProps } from '../types';

export const SpaceShooter: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let shipX = canvas.width / 2;
    const shipWidth = 30, shipHeight = 30;
    let bullets: any[] = [];
    let enemies: any[] = [];
    let enemySpeed = 1.5;
    let frame = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') shipX -= 20;
      if (e.key === 'ArrowRight') shipX += 20;
      if (e.key === ' ') bullets.push({ x: shipX + shipWidth/2 - 2, y: canvas.height - 40 });
      shipX = Math.max(0, Math.min(canvas.width - shipWidth, shipX));
    };
    window.addEventListener('keydown', handleKeyDown);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Ship
      ctx.fillStyle = '#00f2ff';
      ctx.fillRect(shipX, canvas.height - 40, shipWidth, shipHeight);
      
      // Bullets
      ctx.fillStyle = '#ff00ea';
      bullets = bullets.filter(b => b.y > 0);
      bullets.forEach(b => {
        b.y -= 5;
        ctx.fillRect(b.x, b.y, 4, 10);
      });
      
      // Enemies
      if (frame % 60 === 0) enemies.push({ x: Math.random() * (canvas.width - 20), y: -20 });
      ctx.fillStyle = '#7000ff';
      enemies.forEach((e, i) => {
        e.y += enemySpeed;
        ctx.fillRect(e.x, e.y, 20, 20);
        
        // Col-bullet
        bullets.forEach((b, bi) => {
          if (b.x > e.x && b.x < e.x + 20 && b.y > e.y && b.y < e.y + 20) {
            enemies.splice(i, 1);
            bullets.splice(bi, 1);
            setScore(s => {
               const ns = s + 10;
               onUpdateScore(ns);
               return ns;
            });
          }
        });
        
        // Col-ship
        if (e.y > canvas.height - 60 && e.x > shipX && e.x < shipX + shipWidth) {
           onGameOver(score);
           return;
        }
      });
      
      enemies = enemies.filter(e => e.y < canvas.height);
      
      frame++;
      requestAnimationFrame(draw);
    };
    draw();
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return <canvas ref={canvasRef} width={400} height={500} className="glass rounded-3xl neon-border" />;
};
