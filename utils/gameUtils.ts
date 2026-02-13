import { Card } from '../types';
import { ICON_POOL } from '../constants';

export const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const generateCards = (pairCount: number): Card[] => {
  // Select N random icons from the pool
  const shuffledIcons = shuffleArray(ICON_POOL);
  const selectedIcons = shuffledIcons.slice(0, pairCount);

  // Create pairs
  const cards: Card[] = [];
  selectedIcons.forEach((item) => {
    // Create two cards for each icon
    cards.push({
      id: `${item.name}-1-${Math.random().toString(36).substr(2, 9)}`,
      iconName: item.name,
      icon: item.icon,
      isFlipped: false,
      isMatched: false,
    });
    cards.push({
      id: `${item.name}-2-${Math.random().toString(36).substr(2, 9)}`,
      iconName: item.name,
      icon: item.icon,
      isFlipped: false,
      isMatched: false,
    });
  });

  // Shuffle the final deck
  return shuffleArray(cards);
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};