import React from 'react';
import { Card as CardType } from '../types';
import { HelpCircle } from 'lucide-react';

interface CardProps {
  card: CardType;
  onClick: (id: string) => void;
  disabled: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card.id);
    }
  };

  const IconComponent = card.icon || HelpCircle;

  return (
    <div
      className={`relative cursor-pointer group perspective-[1000px] select-none`}
      onClick={handleClick}
      // Aspect ratio square helps keep grid uniform
      style={{ aspectRatio: '1/1' }} 
    >
      <div
        className={`
          w-full h-full relative transition-all duration-500 [transform-style:preserve-3d]
          ${card.isFlipped || card.isMatched ? '[transform:rotateY(180deg)]' : ''}
          ${card.isMatched ? 'opacity-0 scale-90 delay-500 duration-700 pointer-events-none' : 'opacity-100'} 
          /* Optional: Make matched cards disappear or fade out. Using fade out here */
        `}
      >
        {/* Front Face (Hidden initially - The pattern) */}
        <div
          className={`
            absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-md
            bg-gradient-to-br from-indigo-500 to-purple-600
            flex items-center justify-center
            border-2 border-indigo-400
            hover:shadow-lg hover:scale-[1.02] transition-transform
          `}
        >
          <HelpCircle className="text-white/30 w-1/3 h-1/3" />
        </div>

        {/* Back Face (Visible on flip - The Icon) */}
        <div
          className={`
            absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-md
            bg-white
            flex items-center justify-center
            border-4 border-yellow-300
            [transform:rotateY(180deg)]
          `}
        >
          <IconComponent
            className="w-1/2 h-1/2 text-indigo-600 drop-shadow-sm"
            strokeWidth={2.5}
          />
        </div>
      </div>
      
      {/* Placeholder for matched state to keep grid layout intact if we made the main card invisible */}
      {card.isMatched && (
         <div className="absolute inset-0 rounded-xl bg-black/5 flex items-center justify-center border-2 border-dashed border-black/10">
            <IconComponent className="w-1/3 h-1/3 text-black/10 grayscale" />
         </div>
      )}
    </div>
  );
};

export default Card;