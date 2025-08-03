import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useGameMode } from '../../../contexts/GameModeContext.jsx';

const LetterGrid = ({ letters, onLetterClick, usedLetters = [], disabled = false }) => {
  const { isRTL } = useGameMode();
  
  // Split letters into two rows for better layout
  const midPoint = Math.ceil(letters.length / 2);
  const firstRow = letters.slice(0, midPoint);
  const secondRow = letters.slice(midPoint);
  
  const renderLetterButton = (letter, index, rowIndex) => {
    const letterKey = `${rowIndex}-${index}`;
    const isUsed = usedLetters.includes(letter);
    
    return (
      <Button
        key={letterKey}
        variant={isUsed ? "secondary" : "outline"}
        className={`
          w-12 h-12 text-lg font-bold rounded-lg transition-all duration-200
          ${isUsed 
            ? 'opacity-50 cursor-not-allowed bg-gray-200 dark:bg-gray-700' 
            : 'hover:scale-110 hover:bg-blue-50 dark:hover:bg-blue-900 border-blue-300 dark:border-blue-600'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onClick={() => !isUsed && !disabled && onLetterClick(letter)}
        disabled={isUsed || disabled}
      >
        {letter}
      </Button>
    );
  };
  
  return (
    <div className="space-y-3" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* First Row */}
      <div className="flex justify-center gap-2 flex-wrap">
        {firstRow.map((letter, index) => renderLetterButton(letter, index, 0))}
      </div>
      
      {/* Second Row */}
      <div className="flex justify-center gap-2 flex-wrap">
        {secondRow.map((letter, index) => renderLetterButton(letter, index, 1))}
      </div>
    </div>
  );
};

export default LetterGrid;

