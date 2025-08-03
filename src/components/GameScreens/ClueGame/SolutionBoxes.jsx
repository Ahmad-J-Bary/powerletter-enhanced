import React from 'react';
import { useGameMode } from '../../../contexts/GameModeContext.jsx';

const SolutionBoxes = ({ solution, currentAnswer, showSolution = false }) => {
  const { isRTL } = useGameMode();
  
  // Remove spaces from solution for box generation
  const solutionLetters = solution.replace(/\s/g, '').split('');
  const answerLetters = currentAnswer.replace(/\s/g, '').split('');
  
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-6" dir={isRTL ? 'rtl' : 'ltr'}>
      {solutionLetters.map((letter, index) => {
        const isCorrect = answerLetters[index] === letter;
        const hasAnswer = answerLetters[index];
        const displayLetter = showSolution ? letter : (hasAnswer ? answerLetters[index] : '');
        
        return (
          <div
            key={index}
            className={`
              w-12 h-12 border-2 rounded-lg flex items-center justify-center text-xl font-bold
              transition-all duration-300 transform hover:scale-105
              ${showSolution 
                ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300' 
                : isCorrect 
                  ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300'
                  : hasAnswer 
                    ? 'border-red-500 bg-red-50 text-red-700 dark:bg-red-900 dark:text-red-300'
                    : 'border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-600'
              }
            `}
          >
            {displayLetter}
          </div>
        );
      })}
    </div>
  );
};

export default SolutionBoxes;

