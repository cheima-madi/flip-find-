import { 
  Ghost, Heart, Star, Zap, Anchor, Music, Sun, Moon, 
  Cloud, Snowflake, Flame, Droplets, Clover, Diamond, 
  Crown, Gift, Camera, Bell, Coffee, Pizza, Rocket, 
  Bike, Car, Plane
} from 'lucide-react';
import { Difficulty, DifficultyConfig } from './types';

// Pool of icons to draw from
export const ICON_POOL = [
  { name: 'ghost', icon: Ghost },
  { name: 'heart', icon: Heart },
  { name: 'star', icon: Star },
  { name: 'zap', icon: Zap },
  { name: 'anchor', Anchor },
  { name: 'music', icon: Music },
  { name: 'sun', icon: Sun },
  { name: 'moon', icon: Moon },
  { name: 'cloud', icon: Cloud },
  { name: 'snow', icon: Snowflake },
  { name: 'fire', icon: Flame },
  { name: 'water', icon: Droplets },
  { name: 'clover', icon: Clover },
  { name: 'diamond', icon: Diamond },
  { name: 'crown', icon: Crown },
  { name: 'gift', icon: Gift },
  { name: 'camera', icon: Camera },
  { name: 'bell', icon: Bell },
  { name: 'coffee', icon: Coffee },
  { name: 'pizza', icon: Pizza },
  { name: 'rocket', icon: Rocket },
  { name: 'bike', icon: Bike },
  { name: 'car', icon: Car },
  { name: 'plane', icon: Plane },
];

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    label: 'Easy',
    rows: 4,
    cols: 3,
    pairCount: 6,
  },
  medium: {
    label: 'Medium',
    rows: 4,
    cols: 4,
    pairCount: 8,
  },
  hard: {
    label: 'Hard',
    rows: 6,
    cols: 4,
    pairCount: 12,
  },
};

export const INITIAL_DELAY = 500; // ms before flipping back
export const FLIP_DURATION = 300; // CSS transition duration