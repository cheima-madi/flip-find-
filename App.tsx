import React, { useState, useEffect, useCallback } from 'react';
import { 
  Gamepad2, Timer, Trophy, RotateCcw, Settings, ChevronDown 
} from 'lucide-react';
import { DIFFICULTY_CONFIGS, INITIAL_DELAY } from './constants';
import { generateCards, formatTime } from './utils/gameUtils';
import { Card as CardType, Difficulty } from './types';
import Card from './components/Card';
import StatCard from './components/StatCard';
import VictoryModal from './components/VictoryModal';

const App: React.FC = () => {
  // --- State ---
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Persist best scores
  const [bestScores, setBestScores] = useState<Record<Difficulty, number | null>>(() => {
    const saved = localStorage.getItem('flipFindBestScores');
    return saved ? JSON.parse(saved) : { easy: null, medium: null, hard: null };
  });

  // --- Game Control ---

  const startNewGame = useCallback((diff: Difficulty = difficulty) => {
    const config = DIFFICULTY_CONFIGS[diff];
    const newCards = generateCards(config.pairCount);
    setCards(newCards);
    setFlippedIds([]);
    setMoves(0);
    setTimer(0);
    setIsPlaying(true);
    setIsGameOver(false);
    setIsProcessing(false);
  }, [difficulty]);

  // Initial load
  useEffect(() => {
    startNewGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Timer logic
  useEffect(() => {
    let interval: number;
    if (isPlaying && !isGameOver) {
      interval = window.setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isGameOver]);

  // --- Interaction Logic ---

  const handleCardClick = (id: string) => {
    // Basic validation
    if (isProcessing || isGameOver || flippedIds.includes(id)) return;
    
    // Find the card
    const clickedCard = cards.find(c => c.id === id);
    if (!clickedCard || clickedCard.isMatched) return;

    // Flip the card visually
    const newCards = cards.map(c => 
      c.id === id ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    // Add to flipped list
    const newFlippedIds = [...flippedIds, id];
    setFlippedIds(newFlippedIds);

    // If we have 2 cards flipped, check match
    if (newFlippedIds.length === 2) {
      setMoves(prev => prev + 1);
      setIsProcessing(true);
      checkForMatch(newFlippedIds, newCards);
    }
  };

  const checkForMatch = (currentFlippedIds: string[], currentCards: CardType[]) => {
    const [id1, id2] = currentFlippedIds;
    const card1 = currentCards.find(c => c.id === id1);
    const card2 = currentCards.find(c => c.id === id2);

    if (card1 && card2 && card1.iconName === card2.iconName) {
      // MATCH!
      setTimeout(() => {
        const matchedCards = currentCards.map(c => 
          currentFlippedIds.includes(c.id) 
            ? { ...c, isMatched: true, isFlipped: true } 
            : c
        );
        setCards(matchedCards);
        setFlippedIds([]);
        setIsProcessing(false);
        checkWinCondition(matchedCards);
      }, 500); // Short delay to see the second card match
    } else {
      // NO MATCH
      setTimeout(() => {
        const resetCards = currentCards.map(c => 
          currentFlippedIds.includes(c.id) 
            ? { ...c, isFlipped: false } 
            : c
        );
        setCards(resetCards);
        setFlippedIds([]);
        setIsProcessing(false);
      }, 1000); // Longer delay to memorize
    }
  };

  const checkWinCondition = (currentCards: CardType[]) => {
    const allMatched = currentCards.every(c => c.isMatched);
    if (allMatched) {
      setIsGameOver(true);
      setIsPlaying(false);
      
      // Update best score
      const currentDifficulty = difficulty;
      const currentBest = bestScores[currentDifficulty];
      if (currentBest === null || moves + 1 < currentBest) {
        const newBestScores = { ...bestScores, [currentDifficulty]: moves + 1 };
        setBestScores(newBestScores);
        localStorage.setItem('flipFindBestScores', JSON.stringify(newBestScores));
      }
    }
  };

  // --- Change Difficulty ---
  const handleDifficultyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newDiff = e.target.value as Difficulty;
    setDifficulty(newDiff);
    startNewGame(newDiff);
  };

  // --- Grid Calculation ---
  const gridConfig = DIFFICULTY_CONFIGS[difficulty];
  const gridColsClass = {
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    6: 'grid-cols-6',
  }[gridConfig.cols] || 'grid-cols-4';

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-800 font-sans selection:bg-indigo-100">
      
      {/* --- Header --- */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
               <Gamepad2 className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-800">
              Flip<span className="text-indigo-600">&</span>Find
            </h1>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {/* Difficulty Select */}
            <div className="relative group">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Settings size={16} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
               </div>
               <select 
                  value={difficulty}
                  onChange={handleDifficultyChange}
                  className="pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none appearance-none hover:bg-white transition-colors cursor-pointer"
               >
                  <option value="easy">Easy (4x3)</option>
                  <option value="medium">Medium (4x4)</option>
                  <option value="hard">Hard (6x4)</option>
               </select>
               <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                  <ChevronDown size={14} className="text-slate-400" />
               </div>
            </div>

            <button 
              onClick={() => startNewGame()}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <RotateCcw size={16} />
              <span className="hidden sm:inline">Restart</span>
            </button>
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="max-w-4xl mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 md:gap-8">
        
        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-4">
          <StatCard 
            icon={Timer} 
            label="Time" 
            value={formatTime(timer)} 
          />
          <StatCard 
            icon={Gamepad2} 
            label="Moves" 
            value={moves} 
          />
          <StatCard 
            icon={Trophy} 
            label="Best" 
            value={bestScores[difficulty] ?? '-'} 
            highlight 
          />
        </div>

        {/* Game Grid Container */}
        <div className="flex-1 flex justify-center items-start min-h-[50vh]">
          <div className={`
             grid gap-3 sm:gap-4 w-full max-w-lg mx-auto
             ${gridColsClass}
          `}>
             {cards.map((card) => (
                <Card 
                  key={card.id} 
                  card={card} 
                  onClick={handleCardClick}
                  disabled={isProcessing || isGameOver} 
                />
             ))}
          </div>
        </div>
      </main>

      {/* --- Footer --- */}
      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Flip & Find. Train your brain!</p>
      </footer>

      {/* --- Modals --- */}
      <VictoryModal 
        isOpen={isGameOver}
        onRestart={() => startNewGame()}
        moves={moves}
        time={formatTime(timer)}
        bestScore={bestScores[difficulty]}
      />
    </div>
  );
};

export default App;