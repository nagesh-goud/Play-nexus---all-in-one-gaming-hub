import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Trophy, 
  Settings, 
  User, 
  Heart, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Grid,
  Menu,
  X,
  ChevronRight,
  TrendingUp,
  Gamepad2,
  Sparkles,
  Zap,
  Flame,
  Star,
  Play,
  Info,
  Layout
} from 'lucide-react';
import { GAMES, CATEGORIES, Game, GameCategory } from './constants';
import { useGame } from './context/GameContext';

// Game Components
import { TicTacToe } from './games/TicTacToe';
import { Snake } from './games/Snake';
import { Sudoku } from './games/Sudoku';
import { MemoryMatch } from './games/MemoryMatch';
import { RockPaperScissors } from './games/RockPaperScissors';
import { Minesweeper } from './games/Minesweeper';
import { Breakout } from './games/Breakout';
import { Pong } from './games/Pong';
import { ConnectFour } from './games/ConnectFour';
import { SimonSays } from './games/SimonSays';
import { Hangman } from './games/Hangman';
import { WordScramble } from './games/WordScramble';
import { QuizGame } from './games/QuizGame';
import { WhackAMole } from './games/WhackAMole';
import { GameOf2048 } from './games/GameOf2048';
import { SpaceShooter } from './games/SpaceShooter';
import { FlappyBird } from './games/FlappyBird';
import { CarRacing } from './games/CarRacing';
import { Match3 } from './games/Match3';
import { TowerDefense } from './games/TowerDefense';
import { Checkers } from './games/Checkers';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';

const GameOverlay = ({ game, onClose }: { game: Game; onClose: () => void }) => {
  const { updateStats, toggleFavorite, isFavorite } = useGame();
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);

  const GameComponents: Record<string, any> = {
    'tic-tac-toe': TicTacToe,
    'snake': Snake,
    'sudoku': Sudoku,
    'memory-match': MemoryMatch,
    'rock-paper-scissors': RockPaperScissors,
    'minesweeper': Minesweeper,
    'breakout': Breakout,
    'pong': Pong,
    'connect-four': ConnectFour,
    'simon-says': SimonSays,
    'hangman': Hangman,
    'word-scramble': WordScramble,
    'quiz-game': QuizGame,
    'whack-a-mole': WhackAMole,
    '2048': GameOf2048,
    'space-shooter': SpaceShooter,
    'flappy-bird': FlappyBird,
    'car-racing': CarRacing,
    'match-3': Match3,
    'tower-defense': TowerDefense,
    'checkers': Checkers,
  };

  const handleGameOver = (finalScore: number) => {
    setScore(finalScore);
    setStatus('gameover');
    updateStats(game.id, finalScore);
  };

  const ActiveGame = GameComponents[game.id] || (() => (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-slate-900/50 rounded-xl border border-brand-primary/20">
      <div className="w-20 h-20 mb-6 rounded-full bg-brand-primary/10 flex items-center justify-center">
        <Gamepad2 className="w-10 h-10 text-brand-primary" />
      </div>
      <h3 className="text-2xl font-bold mb-4">Coming Soon!</h3>
      <p className="text-slate-400 mb-8 max-w-md">
        The full version of {game.title} is being prepared by the game masters. 
        Check back shortly!
      </p>
      <button 
        onClick={onClose}
        className="px-8 py-3 bg-brand-primary text-slate-950 font-bold rounded-lg hover:scale-105 transition-transform"
      >
        Explore Other Games
      </button>
    </div>
  ));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-950/90 backdrop-blur-xl"
    >
      <div className="relative w-full max-w-5xl h-full max-h-[800px] flex flex-col bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-6 bg-white/5 border-b border-white/10">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold font-display">{game.title}</h2>
            <div className="px-3 py-1 bg-brand-primary/20 text-brand-primary text-xs font-bold rounded-full uppercase tracking-widest">
              {game.category}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {(status === 'playing' || status === 'gameover') && (
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Score</span>
                <span className="text-xl font-mono font-bold text-brand-primary">{score}</span>
              </div>
            )}
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 relative overflow-auto p-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {showInstructions ? (
              <motion.div 
                key="instructions"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="max-w-md w-full glass p-8 rounded-3xl text-center"
              >
                <img src={game.thumbnail} alt="" className="w-full h-40 object-cover rounded-2xl mb-6 neon-border" referrerPolicy="no-referrer" />
                <h3 className="text-xl font-bold mb-2">How to Play</h3>
                <p className="text-slate-400 mb-8 text-sm">{game.howToPlay}</p>
                <button 
                  onClick={() => {
                    setShowInstructions(false);
                    setStatus('playing');
                  }}
                  className="w-full py-4 bg-brand-primary text-slate-950 font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-shadow"
                >
                  START GAME
                </button>
              </motion.div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                 <ActiveGame 
                    status={status}
                    onUpdateScore={setScore}
                    onGameOver={handleGameOver}
                 />
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-4 bg-white/5 border-t border-white/10 flex items-center justify-center gap-8">
           <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">
             <Trophy className="w-4 h-4" /> LEADERBOARD
           </button>
           <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">
             <Settings className="w-4 h-4" /> SETTINGS
           </button>
           <button 
            onClick={() => toggleFavorite(game.id)}
            className={`flex items-center gap-2 text-xs font-bold transition-colors ${isFavorite(game.id) ? 'text-brand-secondary' : 'text-slate-400 hover:text-white'}`}
           >
             <Heart className={`w-4 h-4 ${isFavorite(game.id) ? 'fill-current' : ''}`} /> {isFavorite(game.id) ? 'FAVORITED' : 'FAVORITE'}
           </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const { stats, isFavorite, toggleFavorite } = useGame();
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900 font-sans'}`}>
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 glass border-r border-white/10 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.4)]">
              <Gamepad2 className="text-slate-950 w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold font-display tracking-tight uppercase tracking-tighter">PLAY<span className="text-brand-primary">NEXUS</span></h1>
          </div>

          <nav className="flex-1 space-y-2">
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${selectedCategory === 'All' ? 'bg-brand-primary text-slate-950 font-bold' : 'hover:bg-white/5 text-slate-400 hover:text-white'}`}
            >
              <Grid className="w-5 h-5" /> All Games
            </button>
            <div className="pt-4 pb-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold px-4">Categories</div>
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${selectedCategory === cat.name ? 'bg-brand-primary/20 text-brand-primary font-bold' : 'hover:bg-white/5 text-slate-400 hover:text-white'}`}
              >
                <cat.icon className="w-5 h-5" /> {cat.name}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10 space-y-2 text-xs font-bold">
            <div className="px-4 py-3 glass rounded-xl mb-4 border-brand-primary/20">
               <div className="flex justify-between mb-2">
                 <span className="text-slate-400">XP Progress</span>
                 <span className="text-brand-primary">{stats.experience % 100} / 100</span>
               </div>
               <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                 <div className="h-full bg-brand-primary shadow-[0_0_10px_rgba(0,242,255,0.5)]" style={{ width: `${stats.experience % 100}%` }} />
               </div>
            </div>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all">
              <Trophy className="w-5 h-5" /> Hall of Fame
            </button>
            <button 
              onClick={() => setShowAdmin(true)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all text-left"
            >
              <Settings className="w-5 h-5" /> Settings
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="flex items-center justify-between px-6 py-4 glass border-b border-white/10 shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 hover:bg-white/5 rounded-lg">
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search premium games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-brand-primary/50 text-sm transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/20 px-4 py-2 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.1)]">
              <Zap className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-black text-yellow-500">{stats.coins} <span className="text-[10px] text-yellow-500/60 uppercase">Coins</span></span>
            </div>
            <button className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-brand-primary transition-colors">
              <Volume2 className="w-5 h-5" />
            </button>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-brand-primary transition-colors">
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="h-8 w-[1px] bg-white/10 mx-2" />
            <div 
              onClick={() => setShowAuth(true)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold font-display group-hover:text-brand-primary transition-colors">GamerPro_99</div>
                <div className="text-[10px] text-brand-primary font-bold tracking-widest uppercase">Level {stats.level}</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 p-[2px] border border-brand-primary/30 relative">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                  <User className="w-6 h-6 text-brand-primary" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-slate-950 rounded-full" />
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-12 pb-24">
          <section className="relative h-[300px] md:h-[450px] rounded-[2.5rem] overflow-hidden group shadow-2xl ring-1 ring-white/10">
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop" 
              alt="Featured" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent md:bg-gradient-to-r" />
            <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-end md:justify-center max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="px-3 py-1 bg-brand-primary text-slate-950 text-[10px] font-black rounded uppercase tracking-tighter shadow-[0_0_15px_rgba(0,242,255,0.5)]">Trending Now</div>
                <div className="flex items-center gap-1 text-xs font-bold text-brand-primary">
                  <Flame className="w-4 h-4 fill-current" /> 1.2M Players
                </div>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-black font-display mb-6 leading-none tracking-tight">NEON<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary text-5xl md:text-7xl">FORTRESS</span></h2>
              <p className="text-slate-300 text-lg mb-10 line-clamp-2 max-w-lg">Master the grid in this high-octane tactical tower defense. Over 50 levels of pure neon strategy awaits your command.</p>
              <div className="flex flex-wrap items-center gap-4">
                <button 
                  onClick={() => setSelectedGame(GAMES.find(g => g.id === 'tower-defense') || null)}
                  className="px-10 py-5 bg-brand-primary text-slate-950 font-black rounded-2xl hover:shadow-[0_0_40px_rgba(0,242,255,0.6)] transition-all flex items-center gap-3 transform hover:-translate-y-1"
                >
                  <Play className="w-6 h-6 fill-current" /> PLAY NOW
                </button>
                <button className="px-10 py-5 glass text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3 border border-white/20">
                  <Info className="w-6 h-6" /> DETAILS
                </button>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, label: 'Hot Streak', value: stats.totalGamesPlayed + ' Games', color: 'text-brand-primary', bg: 'bg-brand-primary/10' },
              { icon: Zap, label: 'Reward Points', value: stats.totalScore, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
              { icon: Sparkles, label: 'Acheivements', value: stats.achievements.length + ' Unlocked', color: 'text-brand-secondary', bg: 'bg-brand-secondary/10' },
              { icon: Star, label: 'Global Rank', value: '#1,242', color: 'text-purple-400', bg: 'bg-purple-400/10' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-3xl flex items-center gap-6 border border-white/5"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-inner`}>
                  <stat.icon className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em] mb-1">{stat.label}</div>
                  <div className="text-xl font-black font-display tracking-tight text-white">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </section>

          {/* Recommendations Based on History */}
          {stats.playHistory.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-brand-primary" />
                <h3 className="text-xl font-black font-display uppercase tracking-tight">Picked For You</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {GAMES.filter(g => !stats.playHistory.includes(g.id))
                  .sort(() => Math.random() - 0.5)
                  .slice(0, 5)
                  .map(game => (
                    <motion.div 
                      key={game.id}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedGame(game)}
                      className="glass p-3 rounded-2xl cursor-pointer group flex flex-col gap-3"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden relative">
                        <img src={game.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play className="w-8 h-8 text-white fill-white" />
                        </div>
                      </div>
                      <div className="px-1">
                        <div className="text-[10px] font-black text-brand-primary uppercase mb-1">{game.category}</div>
                        <div className="text-xs font-black truncate">{game.title}</div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </section>
          )}

          <section>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-8 bg-brand-primary rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]" />
                  <h3 className="text-3xl font-black font-display uppercase tracking-tight">
                    {selectedCategory === 'All' ? 'Battle Station' : selectedCategory}
                  </h3>
                </div>
                <p className="text-slate-500 font-medium ml-5">{filteredGames.length} Premium titles available</p>
              </div>
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-2 rounded-2xl">
                <button className={`p-3 rounded-xl transition-all text-xs font-black ${selectedCategory === 'All' ? 'bg-brand-primary text-slate-950' : 'text-slate-400 hover:text-white'}`} onClick={() => setSelectedCategory('All')}>
                  ALL
                </button>
                {CATEGORIES.slice(0, 3).map(c => (
                  <button 
                    key={c.name}
                    onClick={() => setSelectedCategory(c.name)}
                    className={`p-3 rounded-xl transition-all text-xs font-black tracking-widest ${selectedCategory === c.name ? 'bg-brand-primary text-slate-950' : 'text-slate-400 hover:text-white'}`}
                  >
                    {c.name.toUpperCase()}
                  </button>
                ))}
                <button className="p-3 text-slate-400 hover:text-white"><ChevronRight className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredGames.map((game) => (
                  <motion.div 
                    layout
                    key={game.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ y: -12 }}
                    onClick={() => setSelectedGame(game)}
                    className="group relative flex flex-col h-full"
                  >
                    <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden mb-6 shadow-xl ring-1 ring-white/10">
                      <img 
                        src={game.thumbnail} 
                        alt={game.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <div className="w-16 h-16 rounded-full bg-brand-primary text-slate-950 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-[0_0_30px_rgba(0,242,255,0.6)]">
                          <Play className="w-7 h-7 fill-current ml-1" />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <div className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full text-[10px] font-black text-brand-primary tracking-widest uppercase border border-brand-primary/30">
                          {game.category}
                        </div>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(game.id);
                        }}
                        className="absolute top-4 right-4 p-2 bg-slate-950/80 backdrop-blur-md rounded-full hover:text-brand-secondary transition-colors border border-white/10"
                      >
                        <Heart className={`w-4 h-4 ${isFavorite(game.id) ? 'fill-brand-secondary text-brand-secondary' : ''}`} />
                      </button>
                    </div>
                    
                    <div className="px-2">
                       <div className="flex items-center justify-between mb-2">
                         <h4 className="text-xl font-black font-display group-hover:text-brand-primary transition-colors uppercase tracking-tight">{game.title}</h4>
                         <div className="flex gap-1 text-yellow-400">
                           <Star className="w-4 h-4 fill-current" />
                           <span className="text-xs font-black text-white">4.9</span>
                         </div>
                       </div>
                       <p className="text-slate-500 text-sm font-medium line-clamp-2 leading-relaxed">{game.description}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </main>

      <AnimatePresence>
        {selectedGame && (
          <GameOverlay 
            game={selectedGame} 
            onClose={() => setSelectedGame(null)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
        {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}
      </AnimatePresence>
    </div>
  );
}
