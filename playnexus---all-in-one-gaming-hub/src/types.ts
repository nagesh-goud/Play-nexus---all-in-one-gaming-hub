import { ReactNode } from 'react';

export interface GameProps {
  onGameOver: (score: number) => void;
  onUpdateScore: (score: number) => void;
  status: 'idle' | 'playing' | 'paused' | 'gameover';
}

export type GameComponent = (props: GameProps) => ReactNode;

export interface GameModule {
  id: string;
  Component: GameComponent;
}
