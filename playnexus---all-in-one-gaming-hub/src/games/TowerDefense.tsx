import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';

export const TowerDefense: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const [enemies, setEnemies] = useState<any[]>([]);
  const [towers, setTowers] = useState<any[]>([]);
  const [gold, setGold] = useState(100);
  const [health, setHealth] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setEnemies(prev => [...prev, { id: Date.now(), x: 0, y: 150, hp: 50 }]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loop = setInterval(() => {
      setEnemies(prev => {
        let next = prev.map(e => ({ ...e, x: e.x + 2 }));
        next.forEach(e => {
          if (e.x > 380) setHealth(h => h - 1);
        });
        return next.filter(e => e.x <= 380 && e.hp > 0);
      });
      // Tower fire logic
      towers.forEach(t => {
        setEnemies(prev => prev.map(e => {
          const dist = Math.sqrt((t.x - e.x)**2 + (t.y - e.y)**2);
          if (dist < 100) {
            if (e.hp <= 5) { onUpdateScore(10); setGold(g => g + 10); }
            return { ...e, hp: e.hp - 5 };
          }
          return e;
        }));
      });
      if (health <= 0) onGameOver(0);
    }, 100);
    return () => clearInterval(loop);
  }, [towers, health]);

  const placeTower = (e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (gold >= 50) {
      setTowers([...towers, { x, y }]);
      setGold(g => g - 50);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-full mb-4 font-bold text-brand-primary">
        <span>GOLD: {gold}</span>
        <span>HEALTH: {health}</span>
      </div>
      <div 
        onClick={placeTower}
        className="relative w-[400px] h-[300px] glass rounded-2xl overflow-hidden cursor-crosshair border-2 border-white/5"
      >
        <div className="absolute left-0 top-[140px] w-full h-10 bg-slate-800" />
        {enemies.map(e => <div key={e.id} className="absolute w-4 h-4 bg-red-500 rounded-full" style={{ left: e.x, top: e.y }} />)}
        {towers.map((t, i) => <div key={i} className="absolute w-6 h-6 bg-brand-primary rounded-lg" style={{ left: t.x-12, top: t.y-12 }} />)}
      </div>
      <div className="mt-4 text-[10px] uppercase font-bold text-slate-500">Click to place tower (50 Gold)</div>
    </div>
  );
};
