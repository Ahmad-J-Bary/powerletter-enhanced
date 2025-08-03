import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { 
  RotateCcw, 
  Delete, 
  CheckCircle, 
  Lightbulb, 
  Eye,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useGameMode } from '../../../contexts/GameModeContext.jsx';

const GameControls = ({ 
  onRemoveLetter,
  onClearAnswer,
  onCheckAnswer,
  onGetHint,
  onShowSolution,
  onPreviousLevel,
  onNextLevel,
  canRemove = false,
  canClear = false,
  canCheck = false,
  canGetHint = false,
  hintsRemaining = 0,
  hasPrevious = false,
  hasNext = false,
  disabled = false
}) => {
  const { isRTL } = useGameMode();
  
  return (
    <div className="space-y-4">
      {/* Answer Controls */}
      <div className="flex justify-center gap-2 flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={onRemoveLetter}
          disabled={!canRemove || disabled}
          className="flex items-center gap-2"
        >
          <Delete className="w-4 h-4" />
          {isRTL ? 'حذف' : 'Remove'}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={onClearAnswer}
          disabled={!canClear || disabled}
          className="flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          {isRTL ? 'مسح' : 'Clear'}
        </Button>
        
        <Button
          onClick={onCheckAnswer}
          disabled={!canCheck || disabled}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <CheckCircle className="w-4 h-4" />
          {isRTL ? 'تحقق من الإجابة' : 'Check Answer'}
        </Button>
      </div>
      
      {/* Help Controls */}
      <div className="flex justify-center gap-2 flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={onGetHint}
          disabled={!canGetHint || disabled}
          className="flex items-center gap-2 text-orange-600 border-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900"
        >
          <Lightbulb className="w-4 h-4" />
          {isRTL ? `تلميح (${hintsRemaining} متبقي)` : `Hint (${hintsRemaining} left)`}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={onShowSolution}
          disabled={disabled}
          className="flex items-center gap-2 text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900"
        >
          <Eye className="w-4 h-4" />
          {isRTL ? 'إظهار الحل' : 'Show Solution'}
        </Button>
      </div>
      
      {/* Navigation Controls */}
      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPreviousLevel}
          disabled={!hasPrevious || disabled}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          {isRTL ? 'السابق' : 'Previous'}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={onNextLevel}
          disabled={!hasNext || disabled}
          className="flex items-center gap-2"
        >
          {isRTL ? 'التالي' : 'Next'}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default GameControls;

