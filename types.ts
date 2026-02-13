import { LucideIcon } from 'lucide-react';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Card {
  id: string; // Unique instance ID
  iconName: string; // Used to identify matches
  icon?: LucideIcon; // The actual component
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedIds: string[];
  matchedPairs: number;
  moves: number;
  timer: number;
  isPlaying: boolean;
  isGameOver: boolean;
  isProcessing: boolean; // To prevent clicking while animating
  bestScore: Record<Difficulty, number | null>; // Best moves for each difficulty
}

export interface DifficultyConfig {
  rows: number;
  cols: number;
  label: string;
  pairCount: number;
}