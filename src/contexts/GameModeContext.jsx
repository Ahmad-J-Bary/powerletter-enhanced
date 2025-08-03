import React, { createContext, useContext, useState } from 'react';

const GameModeContext = createContext();

export const useGameMode = () => {
  const context = useContext(GameModeContext);
  if (!context) {
    throw new Error('useGameMode must be used within a GameModeProvider');
  }
  return context;
};

export const GameModeProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // 'en' or 'ar'
  const [gameMode, setGameMode] = useState('single'); // 'single' or 'competitive'
  const [gameType, setGameType] = useState('clue'); // 'clue', 'formation', 'category'
  const [teams, setTeams] = useState([]);
  const [currentTeam, setCurrentTeam] = useState(0);
  const [scores, setScores] = useState({});

  const initializeTeams = (teamCount) => {
    const newTeams = Array.from({ length: teamCount }, (_, i) => ({
      id: i + 1,
      name: `Team ${i + 1}`,
      score: 0
    }));
    setTeams(newTeams);
    
    const newScores = {};
    newTeams.forEach(team => {
      newScores[team.id] = 0;
    });
    setScores(newScores);
    setCurrentTeam(0);
  };

  const updateScore = (teamId, points) => {
    setScores(prev => ({
      ...prev,
      [teamId]: (prev[teamId] || 0) + points
    }));
  };

  const nextTurn = () => {
    setCurrentTeam(prev => (prev + 1) % teams.length);
  };

  const resetGame = () => {
    setGameMode('single');
    setGameType('clue');
    setTeams([]);
    setCurrentTeam(0);
    setScores({});
  };

  const value = {
    language,
    setLanguage,
    gameMode,
    setGameMode,
    gameType,
    setGameType,
    teams,
    setTeams,
    currentTeam,
    setCurrentTeam,
    scores,
    setScores,
    initializeTeams,
    updateScore,
    nextTurn,
    resetGame,
    isRTL: language === 'ar'
  };

  return (
    <GameModeContext.Provider value={value}>
      {children}
    </GameModeContext.Provider>
  );
};

