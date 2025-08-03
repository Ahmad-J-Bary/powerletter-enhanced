import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Button } from '@/components/ui/button.jsx';
import { ArrowLeft, Trophy, Users } from 'lucide-react';
import { useGameMode } from '../../../contexts/GameModeContext.jsx';
import { loadLevels, generateLetters, calculateScore } from '../../../lib/gameUtils.js';
import SolutionBoxes from './SolutionBoxes.jsx';
import LetterGrid from './LetterGrid.jsx';
import GameControls from './GameControls.jsx';

const ClueGameScreen = ({ onBack }) => {
  const { 
    language, 
    gameMode, 
    teams, 
    currentTeam, 
    scores, 
    updateScore, 
    nextTurn, 
    isRTL 
  } = useGameMode();
  
  const [levels, setLevels] = useState([]);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [availableLetters, setAvailableLetters] = useState([]);
  const [usedLetters, setUsedLetters] = useState([]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [hintMessage, setHintMessage] = useState('');
  
  // Load levels on component mount or language change
  useEffect(() => {
    const loadGameLevels = async () => {
      const loadedLevels = await loadLevels(language);
      setLevels(loadedLevels);
      if (loadedLevels.length > 0) {
        initializeLevel(loadedLevels[0]);
      }
    };
    
    loadGameLevels();
  }, [language]);
  
  // Initialize a level
  const initializeLevel = (level) => {
    if (!level) return;
    
    const letters = generateLetters(level.solution, level.difficulty, language);
    setAvailableLetters(letters);
    setCurrentAnswer('');
    setUsedLetters([]);
    setHintsUsed(0);
    setShowSolution(false);
    setGameCompleted(false);
    setHintMessage('');
  };
  
  // Handle level change
  const changeLevel = (newIndex) => {
    if (newIndex >= 0 && newIndex < levels.length) {
      setCurrentLevelIndex(newIndex);
      initializeLevel(levels[newIndex]);
    }
  };
  
  // Handle letter click
  const handleLetterClick = (letter) => {
    if (gameCompleted || showSolution) return;
    
    setCurrentAnswer(prev => prev + letter);
    setUsedLetters(prev => [...prev, letter]);
  };
  
  // Handle remove letter
  const handleRemoveLetter = () => {
    if (currentAnswer.length === 0) return;
    
    const lastLetter = currentAnswer[currentAnswer.length - 1];
    setCurrentAnswer(prev => prev.slice(0, -1));
    
    // Remove only the last occurrence of the letter from usedLetters
    const lastIndex = usedLetters.lastIndexOf(lastLetter);
    if (lastIndex > -1) {
      const newUsedLetters = [...usedLetters];
      newUsedLetters.splice(lastIndex, 1);
      setUsedLetters(newUsedLetters);
    }
  };
  
  // Handle clear answer
  const handleClearAnswer = () => {
    setCurrentAnswer('');
    setUsedLetters([]);
  };
  
  // Handle check answer
  const handleCheckAnswer = () => {
    const currentLevel = levels[currentLevelIndex];
    if (!currentLevel) return;
    
    const normalizedAnswer = currentAnswer.replace(/\s/g, '').toLowerCase();
    const normalizedSolution = currentLevel.solution.replace(/\s/g, '').toLowerCase();
    
    if (normalizedAnswer === normalizedSolution) {
      setGameCompleted(true);
      
      // Update score for competitive mode
      if (gameMode === 'competitive' && teams.length > 0) {
        const points = calculateScore(currentLevel.difficulty, hintsUsed);
        updateScore(teams[currentTeam].id, points);
        
        // Auto-advance to next turn after a delay
        setTimeout(() => {
          nextTurn();
          if (currentLevelIndex < levels.length - 1) {
            changeLevel(currentLevelIndex + 1);
          }
        }, 2000);
      }
    } else {
      // Show feedback for incorrect answer
      setHintMessage(isRTL ? 'إجابة خاطئة، حاول مرة أخرى!' : 'Incorrect answer, try again!');
      setTimeout(() => setHintMessage(''), 3000);
    }
  };
  
  // Handle get hint
  const handleGetHint = () => {
    const currentLevel = levels[currentLevelIndex];
    if (!currentLevel || hintsUsed >= 3) return;
    
    setHintsUsed(prev => prev + 1);
    
    // Simple hint: reveal the first letter if not already in answer
    const solution = currentLevel.solution.replace(/\s/g, '');
    const firstLetter = solution[0];
    
    if (!currentAnswer.includes(firstLetter)) {
      setHintMessage(isRTL 
        ? `تلميح: الحرف الأول هو "${firstLetter}"`
        : `Hint: The first letter is "${firstLetter}"`
      );
    } else {
      setHintMessage(isRTL 
        ? `تلميح: الكلمة تحتوي على ${solution.length} حرف`
        : `Hint: The word has ${solution.length} letters`
      );
    }
    
    setTimeout(() => setHintMessage(''), 5000);
  };
  
  // Handle show solution
  const handleShowSolution = () => {
    setShowSolution(true);
    setGameCompleted(true);
  };
  
  const currentLevel = levels[currentLevelIndex];
  
  if (!currentLevel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {isRTL ? 'جاري تحميل المستويات...' : 'Loading levels...'}
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {isRTL ? 'رجوع' : 'Back'}
          </Button>
          
          {/* Competitive Mode Info */}
          {gameMode === 'competitive' && teams.length > 0 && (
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-lg px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                {teams[currentTeam]?.name}
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Trophy className="w-4 h-4 mr-2" />
                {scores[teams[currentTeam]?.id] || 0}
              </Badge>
            </div>
          )}
        </div>
        
        {/* Game Content */}
        <div className="space-y-6">
          {/* Level Info */}
          <Card>
            <CardHeader className={`text-center ${isRTL ? 'text-right' : ''}`}>
              <div className="flex justify-between items-center mb-2">
                <Badge variant="outline">
                  {isRTL ? `المستوى ${currentLevelIndex + 1}` : `Level ${currentLevelIndex + 1}`}
                </Badge>
                <Badge variant={
                  currentLevel.difficulty === 'easy' ? 'default' :
                  currentLevel.difficulty === 'medium' ? 'secondary' : 'destructive'
                }>
                  {isRTL 
                    ? currentLevel.difficulty === 'easy' ? 'سهل' : 
                      currentLevel.difficulty === 'medium' ? 'متوسط' : 'صعب'
                    : currentLevel.difficulty
                  }
                </Badge>
              </div>
              <CardTitle className={`text-2xl ${isRTL ? 'text-right font-arabic' : ''}`}>
                {currentLevel.clue}
              </CardTitle>
              <CardDescription>
                {isRTL 
                  ? 'رتب الحروف لتكوين الكلمة الصحيحة'
                  : 'Arrange the letters to form the correct word'
                }
              </CardDescription>
            </CardHeader>
          </Card>
          
          {/* Solution Boxes */}
          <Card>
            <CardContent className="pt-6">
              <SolutionBoxes 
                solution={currentLevel.solution}
                currentAnswer={currentAnswer}
                showSolution={showSolution}
              />
            </CardContent>
          </Card>
          
          {/* Letter Grid */}
          <Card>
            <CardContent className="pt-6">
              <LetterGrid 
                letters={availableLetters}
                onLetterClick={handleLetterClick}
                usedLetters={usedLetters}
                disabled={gameCompleted}
              />
            </CardContent>
          </Card>
          
          {/* Game Controls */}
          <Card>
            <CardContent className="pt-6">
              <GameControls 
                onRemoveLetter={handleRemoveLetter}
                onClearAnswer={handleClearAnswer}
                onCheckAnswer={handleCheckAnswer}
                onGetHint={handleGetHint}
                onShowSolution={handleShowSolution}
                onPreviousLevel={() => changeLevel(currentLevelIndex - 1)}
                onNextLevel={() => changeLevel(currentLevelIndex + 1)}
                canRemove={currentAnswer.length > 0}
                canClear={currentAnswer.length > 0}
                canCheck={currentAnswer.length > 0 && !gameCompleted}
                canGetHint={hintsUsed < 3 && !gameCompleted}
                hintsRemaining={3 - hintsUsed}
                hasPrevious={currentLevelIndex > 0}
                hasNext={currentLevelIndex < levels.length - 1}
                disabled={gameCompleted && !showSolution}
              />
            </CardContent>
          </Card>
          
          {/* Feedback Messages */}
          {hintMessage && (
            <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="pt-4">
                <p className={`text-blue-800 dark:text-blue-300 text-center ${isRTL ? 'text-right' : ''}`}>
                  {hintMessage}
                </p>
              </CardContent>
            </Card>
          )}
          
          {/* Success Message */}
          {gameCompleted && !showSolution && (
            <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
              <CardContent className="pt-4">
                <p className={`text-green-800 dark:text-green-300 text-center text-lg font-semibold ${isRTL ? 'text-right' : ''}`}>
                  {isRTL ? '🎉 أحسنت! لقد حللت اللغز!' : '🎉 Excellent! You solved the puzzle!'}
                </p>
                {gameMode === 'competitive' && (
                  <p className={`text-green-700 dark:text-green-400 text-center mt-2 ${isRTL ? 'text-right' : ''}`}>
                    {isRTL 
                      ? `نقاط مكتسبة: ${calculateScore(currentLevel.difficulty, hintsUsed)}`
                      : `Points earned: ${calculateScore(currentLevel.difficulty, hintsUsed)}`
                    }
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClueGameScreen;

