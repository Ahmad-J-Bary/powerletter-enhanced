// Game utility functions for PowerLetter

// Difficulty settings based on specifications
export const DIFFICULTY_SETTINGS = {
  easy: { totalLetters: 10 },
  medium: { totalLetters: 14 },
  hard: { totalLetters: 20 }
};

// Generate random letters excluding certain characters
export const generateRandomLetters = (count, excludeLetters = [], language = 'en') => {
  const alphabets = {
    en: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    ar: 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'
  };
  
  const alphabet = alphabets[language] || alphabets.en;
  const availableLetters = alphabet.split('').filter(letter => 
    !excludeLetters.includes(letter)
  );
  
  const randomLetters = [];
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * availableLetters.length);
    randomLetters.push(availableLetters[randomIndex]);
  }
  
  return randomLetters;
};

// Generate letters for a level based on solution and difficulty
export const generateLetters = (solution, difficulty, language = 'en') => {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const solutionLetters = [...solution.replace(/\s/g, '')]; // Remove spaces
  const extraLettersCount = settings.totalLetters - solutionLetters.length;
  
  // Generate extra letters
  const extraLetters = generateRandomLetters(extraLettersCount, solutionLetters, language);
  
  // Combine and shuffle
  const allLetters = [...solutionLetters, ...extraLetters];
  return shuffleArray(allLetters);
};

// Shuffle array using Fisher-Yates algorithm
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Check if a word can be formed from available letters
export const canFormWord = (word, availableLetters) => {
  const wordLetters = [...word.replace(/\s/g, '')];
  const letterCount = {};
  
  // Count available letters
  availableLetters.forEach(letter => {
    letterCount[letter] = (letterCount[letter] || 0) + 1;
  });
  
  // Check if word can be formed
  for (const letter of wordLetters) {
    if (!letterCount[letter] || letterCount[letter] === 0) {
      return false;
    }
    letterCount[letter]--;
  }
  
  return true;
};

// Get hint by revealing a random correct letter position
export const getHint = (solution, currentAnswer) => {
  const solutionArray = [...solution.replace(/\s/g, '')];
  const answerArray = [...currentAnswer.replace(/\s/g, '')];
  
  // Find positions where the answer is incorrect or missing
  const incorrectPositions = [];
  for (let i = 0; i < solutionArray.length; i++) {
    if (answerArray[i] !== solutionArray[i]) {
      incorrectPositions.push(i);
    }
  }
  
  if (incorrectPositions.length === 0) {
    return null; // No hint needed
  }
  
  // Return a random incorrect position with the correct letter
  const randomIndex = Math.floor(Math.random() * incorrectPositions.length);
  const position = incorrectPositions[randomIndex];
  
  return {
    position,
    letter: solutionArray[position]
  };
};

// Calculate score based on difficulty and hints used
export const calculateScore = (difficulty, hintsUsed = 0) => {
  const baseScores = {
    easy: 10,
    medium: 20,
    hard: 30
  };
  
  const baseScore = baseScores[difficulty] || 10;
  const hintPenalty = hintsUsed * 2;
  
  return Math.max(1, baseScore - hintPenalty);
};

// Load levels from JSON data
export const loadLevels = async (language) => {
  try {
    let levelsData;
    if (language === 'ar') {
      levelsData = await import('../data/ar/clueLevels.json');
    } else {
      levelsData = await import('../data/en/clueLevels.json');
    }
    return levelsData.default?.levels || levelsData.levels || [];
  } catch (error) {
    console.error('Failed to load levels:', error);
    return [];
  }
};

