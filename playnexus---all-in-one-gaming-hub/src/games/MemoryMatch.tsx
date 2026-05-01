import React, { useState, useEffect } from 'react';
import { GameProps } from '../types';
import { motion } from 'motion/react';

const ICONS = ['🚀', '🛸', '🛰', '☄', '👾', '🎮', '🕹', '🧩'];

export const MemoryMatch: React.FC<GameProps> = ({ onGameOver, onUpdateScore }) => {
  const [cards, setCards] = useState(() => [...ICONS, ...ICONS].sort(() => Math.random() - 0.5).map((icon, id) => ({ id, icon, flipped: false, matched: false })));
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].icon === cards[second].icon) {
        setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, matched: true } : c));
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
      setMoves(m => m + 1);
    }
  }, [flipped, cards]);

  useEffect(() => {
    if (cards.every(c => c.matched)) {
      const score = Math.max(0, 1000 - moves * 20);
      onUpdateScore(score);
      onGameOver(score);
    }
  }, [cards, moves, onGameOver, onUpdateScore]);

  const flip = (i: number) => {
    if (flipped.length < 2 && !flipped.includes(i) && !cards[i].matched) {
      setFlipped(prev => [...prev, i]);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 text-xl font-bold text-brand-primary">Moves: {moves}</div>
      <div className="grid grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => flip(i)}
            className={`w-16 h-16 sm:w-20 sm:h-20 glass rounded-xl flex items-center justify-center text-3xl cursor-pointer transition-all ${card.matched ? 'opacity-30' : ''}`}
          >
            {flipped.includes(i) || card.matched ? card.icon : '?'}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
