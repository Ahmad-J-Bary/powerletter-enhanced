import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { ArrowLeft, Clock, Puzzle, BookOpen } from 'lucide-react';
import { useGameMode } from '../../contexts/GameModeContext.jsx';

const ComingSoon = ({ gameType, onBack }) => {
  const { isRTL } = useGameMode();
  
  const gameTypes = {
    formation: {
      title: isRTL ? 'تحدي تكوين الكلمات' : 'Word Formation Challenge',
      description: isRTL 
        ? 'اعثر على جميع الكلمات الممكنة من مجموعة من الحروف المعطاة'
        : 'Find all possible words that can be formed from a given set of letters',
      icon: <Puzzle className="w-16 h-16" />,
      features: [
        isRTL ? 'اكتشاف كلمات متعددة' : 'Multiple word discovery',
        isRTL ? 'صعوبة متدرجة' : 'Progressive difficulty',
        isRTL ? 'دعم ثنائي اللغة' : 'Bilingual support',
        isRTL ? 'نظام نقاط متقدم' : 'Advanced scoring system'
      ]
    },
    category: {
      title: isRTL ? 'تخمين كلمة الفئة' : 'Category Word Guess',
      description: isRTL 
        ? 'خمن الكلمة الصحيحة بناءً على أدلة من فئات مختلفة'
        : 'Guess the correct word based on clues from various categories',
      icon: <BookOpen className="w-16 h-16" />,
      features: [
        isRTL ? 'أدلة موضوعية' : 'Topic-based clues',
        isRTL ? 'فئات متعددة' : 'Multiple categories',
        isRTL ? 'محتوى تعليمي' : 'Educational content',
        isRTL ? 'مستويات تخصصية' : 'Specialized levels'
      ]
    }
  };
  
  const currentGame = gameTypes[gameType] || gameTypes.formation;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {isRTL ? 'رجوع' : 'Back'}
          </Button>
        </div>
        
        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-4 text-gray-400 dark:text-gray-500">
              {currentGame.icon}
            </div>
            
            <div className="flex justify-center mb-4">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                {isRTL ? 'قريباً' : 'Coming Soon'}
              </Badge>
            </div>
            
            <CardTitle className={`text-3xl mb-4 ${isRTL ? 'text-right' : ''}`}>
              {currentGame.title}
            </CardTitle>
            
            <CardDescription className={`text-lg ${isRTL ? 'text-right' : ''}`}>
              {currentGame.description}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-6">
              {/* Features */}
              <div>
                <h3 className={`text-lg font-semibold mb-4 text-gray-800 dark:text-white ${isRTL ? 'text-right' : ''}`}>
                  {isRTL ? 'المميزات المخططة:' : 'Planned Features:'}
                </h3>
                <ul className={`space-y-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'text-right' : ''}`}>
                  {currentGame.features.map((feature, index) => (
                    <li key={index} className={`flex items-center ${isRTL ? 'justify-end' : ''}`}>
                      <span className={`w-2 h-2 bg-blue-400 rounded-full ${isRTL ? 'ml-3' : 'mr-3'}`}></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Development Status */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h4 className={`font-semibold text-blue-800 dark:text-blue-300 mb-2 ${isRTL ? 'text-right' : ''}`}>
                  {isRTL ? 'حالة التطوير' : 'Development Status'}
                </h4>
                <p className={`text-blue-700 dark:text-blue-400 ${isRTL ? 'text-right' : ''}`}>
                  {isRTL 
                    ? 'نحن نعمل بجد لإحضار هذا النمط من اللعب إليك. ابق متابعاً للتحديثات!'
                    : 'We are working hard to bring this game mode to you. Stay tuned for updates!'
                  }
                </p>
              </div>
              
              {/* Alternative Action */}
              <div className="pt-4">
                <p className={`text-gray-600 dark:text-gray-400 mb-4 ${isRTL ? 'text-right' : ''}`}>
                  {isRTL 
                    ? 'في الوقت الحالي، يمكنك الاستمتاع بلعبة البحث عن الكلمات بالأدلة'
                    : 'In the meantime, you can enjoy the Clue-Driven Word Find game'
                  }
                </p>
                <Button 
                  onClick={onBack}
                  className="w-full"
                >
                  {isRTL ? 'جرب لعبة البحث عن الكلمات' : 'Try Clue-Driven Word Find'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComingSoon;

