import { 
  Gamepad2, 
  Puzzle, 
  Layout, 
  Swords, 
  Users2, 
  Trophy, 
  Settings, 
  User, 
  Heart, 
  Search, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Maximize2 as Maximize, 
  RotateCcw as Rotate, 
  Play, 
  Pause, 
  Info,
  ChevronRight,
  Sparkles,
  Zap,
  Flame,
  Star
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export type GameCategory = 'Arcade' | 'Puzzle' | 'Board' | 'Action' | 'Multiplayer';

export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  thumbnail: string;
  howToPlay: string;
  isFeatured?: boolean;
}

export const GAMES: Game[] = [
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    description: 'The classic game of X and O.',
    category: 'Board',
    thumbnail: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=400&h=300&fit=crop',
    howToPlay: 'Get three in a row to win!'
  },
  {
    id: 'snake',
    title: 'Snake Pro',
    description: 'Slither and grow while avoiding walls!',
    category: 'Arcade',
    thumbnail: 'https://images.unsplash.com/photo-1628202926206-c63a34b1618f?w=400&h=300&fit=crop',
    howToPlay: 'Use arrow keys to move and eat food.'
  },
  {
    id: '2048',
    title: '2048',
    description: 'Combine tiles to reach the magic number.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1605870445919-838d190e8e1b?w=400&h=300&fit=crop',
    howToPlay: 'Swipe to move tiles. Combine same numbers.'
  },
  {
    id: 'flappy-bird',
    title: 'Neon Flap',
    description: 'Fly through obstacles in a neon world.',
    category: 'Arcade',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop',
    howToPlay: 'Click or Space to flap.'
  },
  {
    id: 'memory-match',
    title: 'Card Logic',
    description: 'Test your memory with matching pairs.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1546776310-eef45dd6d33f?w=400&h=300&fit=crop',
    howToPlay: 'Flip cards and find matches.'
  },
  {
    id: 'minesweeper',
    title: 'Mine Sweeper',
    description: 'Clear the board without hitting a mine.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=300&fit=crop',
    howToPlay: 'Numbers show adjacent mines. Right click to flag.'
  },
  {
    id: 'rock-paper-scissors',
    title: 'RPS Battle',
    description: 'The ultimate hand game against AI.',
    category: 'Action',
    thumbnail: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=300&fit=crop',
    howToPlay: 'Choose Rock, Paper, or Scissors.'
  },
  {
    id: 'breakout',
    title: 'Brick Breaker',
    description: 'Destroy all bricks with a bouncing ball.',
    category: 'Arcade',
    thumbnail: 'https://images.unsplash.com/photo-1582103287241-2762adba6c36?w=400&h=300&fit=crop',
    howToPlay: 'Move paddle to bounce ball and break bricks.'
  },
  {
    id: 'pong',
    title: 'Neon Pong',
    description: 'Classic paddles against AI or friend.',
    category: 'Multiplayer',
    thumbnail: 'https://images.unsplash.com/photo-1544652478-665caee0df73?w=400&h=300&fit=crop',
    howToPlay: 'Deflect the ball past your opponent.'
  },
  {
    id: 'connect-four',
    title: 'Connect Four',
    description: 'Four in a row diagonally, horizontally, or vertically.',
    category: 'Board',
    thumbnail: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=400&h=300&fit=crop',
    howToPlay: 'Drop tokens to line up four of your color.'
  },
  {
    id: 'simon-says',
    title: 'Simon Glow',
    description: 'Follow the pattern and test your memory.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=300&fit=crop',
    howToPlay: 'Watch the sequence and repeat it.'
  },
  {
    id: 'hangman',
    title: 'Hangman',
    description: 'Guess the word before the man is hung.',
    category: 'Board',
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop',
    howToPlay: 'Click letters to guess the hidden word.'
  },
  {
    id: 'word-scramble',
    title: 'Word Chaos',
    description: 'Unscramble the letters to find the word.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?w=400&h=300&fit=crop',
    howToPlay: 'Reorder letters to form valid words.'
  },
  {
    id: 'quiz-game',
    title: 'Master Quiz',
    description: 'Test your knowledge across genres.',
    category: 'Board',
    thumbnail: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=300&fit=crop',
    howToPlay: 'Answer questions correctly to score points.'
  },
  {
    id: 'sudoku',
    title: 'Zen Sudoku',
    description: 'Classic number placing logic puzzle.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1528819622765-d6bca13d297s?w=400&h=300&fit=crop',
    howToPlay: 'Fill 1-9 in each row, column, and 3x3 grid.'
  },
  {
    id: 'whack-a-mole',
    title: 'Mole Mania',
    description: 'Quick reflexes to whack the moles.',
    category: 'Action',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop',
    howToPlay: 'Click moles as they pop up.'
  },
  {
    id: 'car-racing',
    title: 'Retro Racer',
    description: 'Avoid traffic and stay on the road.',
    category: 'Arcade',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop',
    howToPlay: 'Use arrows to steer and avoid collisions.'
  },
  {
    id: 'space-shooter',
    title: 'Space Strike',
    description: 'Defend the galaxy from alien waves.',
    category: 'Action',
    thumbnail: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=300&fit=crop',
    howToPlay: 'Arrows to move, Space to fire.'
  },
  {
    id: 'tower-defense',
    title: 'Neon Fortress',
    description: 'Build towers to stop the invasion.',
    category: 'Action',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    howToPlay: 'Place towers strategially to block enemies.'
  },
  {
    id: 'match-3',
    title: 'Candy Glow',
    description: 'Match 3 or more gems to clear levels.',
    category: 'Puzzle',
    thumbnail: 'https://images.unsplash.com/photo-1553481199-65653c7d6daa?w=400&h=300&fit=crop',
    howToPlay: 'Swap adjacent items to create rows of 3.'
  },
  {
    id: 'chess',
    title: 'Chess Master',
    description: 'The game of kings against AI.',
    category: 'Board',
    thumbnail: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=300&fit=crop',
    howToPlay: 'Checkmate the opponent king.'
  }
];

export const CATEGORIES: { name: GameCategory; icon: LucideIcon }[] = [
  { name: 'Arcade', icon: Gamepad2 },
  { name: 'Puzzle', icon: Puzzle },
  { name: 'Board', icon: Layout },
  { name: 'Action', icon: Swords },
  { name: 'Multiplayer', icon: Users2 }
];
