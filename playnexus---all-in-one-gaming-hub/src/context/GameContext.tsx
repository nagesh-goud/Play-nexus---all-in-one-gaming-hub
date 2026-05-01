import React, { createContext, useContext, useState, useEffect } from 'react';

interface Stats {
  totalGamesPlayed: number;
  totalScore: number;
  level: number;
  experience: number;
  coins: number;
  achievements: string[];
  favorites: string[];
  playHistory: string[];
}

interface GameContextType {
  stats: Stats;
  updateStats: (gameId: string, score: number) => void;
  toggleFavorite: (gameId: string) => void;
  isFavorite: (gameId: string) => boolean;
  addCoins: (amount: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<Stats>(() => {
    const saved = localStorage.getItem('playnexus_stats');
    return saved ? JSON.parse(saved) : {
      totalGamesPlayed: 0,
      totalScore: 0,
      level: 1,
      experience: 0,
      coins: 0,
      achievements: [],
      favorites: [],
      playHistory: []
    };
  });

  useEffect(() => {
    localStorage.setItem('playnexus_stats', JSON.stringify(stats));
  }, [stats]);

  const updateStats = (gameId: string, score: number) => {
    setStats(prev => {
      const newExp = prev.experience + score;
      const newLevel = Math.floor(Math.sqrt(newExp / 100)) + 1;
      const newHistory = [gameId, ...prev.playHistory.filter(id => id !== gameId)].slice(0, 5);
      
      return {
        ...prev,
        totalGamesPlayed: prev.totalGamesPlayed + 1,
        totalScore: prev.totalScore + score,
        experience: newExp,
        level: newLevel,
        playHistory: newHistory,
        coins: prev.coins + Math.floor(score / 10)
      };
    });
  };

  const addCoins = (amount: number) => {
    setStats(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const toggleFavorite = (gameId: string) => {
    setStats(prev => ({
      ...prev,
      favorites: prev.favorites.includes(gameId)
        ? prev.favorites.filter(id => id !== gameId)
        : [...prev.favorites, gameId]
    }));
  };

  const isFavorite = (gameId: string) => stats.favorites.includes(gameId);

  return (
    <GameContext.Provider value={{ stats, updateStats, toggleFavorite, isFavorite, addCoins }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
};
