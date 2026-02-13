import React, { useEffect } from 'react';
import { Trophy, RotateCcw, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface VictoryModalProps {
  isOpen: boolean;
  onRestart: () => void;
  moves: number;
  time: string;
  bestScore: number | null;
}

const VictoryModal: React.FC<VictoryModalProps> = ({ isOpen, onRestart, moves, time, bestScore }) => {
  useEffect(() => {
    if (isOpen) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center relative overflow-hidden">
        
        {/* Decorative background circle */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-yellow-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Trophy className="w-10 h-10 text-yellow-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-slate-800 mb-2">You Won!</h2>
          <p className="text-slate-500 mb-8">Great memory! Here is how you did:</p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="text-slate-400 text-xs font-bold uppercase mb-1">Time</div>
              <div className="text-xl font-black text-slate-700">{time}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="text-slate-400 text-xs font-bold uppercase mb-1">Moves</div>
              <div className="text-xl font-black text-slate-700">{moves}</div>
            </div>
          </div>
          
          {bestScore && moves <= bestScore && (
             <div className="mb-6 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-bold inline-block">
                New Best Score! 🏆
             </div>
          )}

          <button
            onClick={onRestart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
          >
            <RotateCcw size={20} />
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default VictoryModal;