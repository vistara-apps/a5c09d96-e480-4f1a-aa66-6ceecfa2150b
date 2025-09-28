'use client';

import { useState } from 'react';
import { Zap } from 'lucide-react';

interface SpinWheelProps {
  onSpin: () => void;
  isSpinning: boolean;
  canSpin: boolean;
}

export function SpinWheel({ onSpin, isSpinning, canSpin }: SpinWheelProps) {
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (!canSpin || isSpinning) return;
    
    const newRotation = rotation + 1800 + Math.random() * 360;
    setRotation(newRotation);
    onSpin();
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      <div className="spin-wheel-container">
        <div 
          className={`spin-wheel transition-transform duration-[3000ms] ease-out ${isSpinning ? 'animate-spin-wheel' : ''}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Wheel segments with labels */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full relative">
              {/* Segment labels */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                Finance
              </div>
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 rotate-90 text-white font-bold text-sm">
                Tech
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                Wellness
              </div>
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2 -rotate-90 text-white font-bold text-sm">
                Business
              </div>
            </div>
          </div>
        </div>
        
        {/* Center hub */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-accent rounded-full border-4 border-bg flex items-center justify-center shadow-lg">
          <Zap className="w-8 h-8 text-bg" />
        </div>
        
        {/* Pointer */}
        <div className="spin-wheel-pointer"></div>
      </div>

      <button
        onClick={handleSpin}
        disabled={!canSpin || isSpinning}
        className={`btn-primary text-xl px-8 py-4 ${
          !canSpin || isSpinning 
            ? 'opacity-50 cursor-not-allowed transform-none hover:scale-100' 
            : ''
        }`}
      >
        {isSpinning ? 'Spinning...' : canSpin ? 'Spin Now!' : 'Come Back Tomorrow'}
      </button>
      
      {!canSpin && !isSpinning && (
        <p className="text-text-secondary text-center">
          You've already spun today! Come back tomorrow for your next dose of awesome.
        </p>
      )}
    </div>
  );
}
