import React, { useState } from 'react';
import './App.css';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { GameModeProvider } from './contexts/GameModeContext.jsx';
import ModeToggler from './components/GameSetup/ModeToggler.jsx';
import LanguageSelector from './components/GameSetup/LanguageSelector.jsx';
import GameModeSelector from './components/GameSetup/GameModeSelector.jsx';
import TeamConfigurator from './components/GameSetup/TeamConfigurator.jsx';
import GameTypeSelector from './components/GameScreens/GameTypeSelector.jsx';
import ClueGameScreen from './components/GameScreens/ClueGame/ClueGameScreen.jsx';
import ComingSoon from './components/GameScreens/ComingSoon.jsx';

// App flow states
const FLOW_STATES = {
  LANGUAGE_SELECTION: 'language_selection',
  MODE_SELECTION: 'mode_selection',
  TEAM_SETUP: 'team_setup',
  GAME_TYPE_SELECTION: 'game_type_selection',
  CLUE_GAME: 'clue_game',
  COMING_SOON: 'coming_soon'
};

function App() {
  const [currentFlow, setCurrentFlow] = useState(FLOW_STATES.LANGUAGE_SELECTION);
  const [selectedGameType, setSelectedGameType] = useState(null);

  // Navigation handlers
  const handleLanguageSelect = (language) => {
    setCurrentFlow(FLOW_STATES.MODE_SELECTION);
  };

  const handleModeSelect = (mode) => {
    if (mode === 'competitive') {
      setCurrentFlow(FLOW_STATES.TEAM_SETUP);
    } else {
      setCurrentFlow(FLOW_STATES.GAME_TYPE_SELECTION);
    }
  };

  const handleTeamsConfigured = (teamConfig) => {
    setCurrentFlow(FLOW_STATES.GAME_TYPE_SELECTION);
  };

  const handleGameTypeSelect = (gameType) => {
    setSelectedGameType(gameType);
    if (gameType === 'clue') {
      setCurrentFlow(FLOW_STATES.CLUE_GAME);
    } else {
      setCurrentFlow(FLOW_STATES.COMING_SOON);
    }
  };

  // Back navigation handlers
  const handleBackToLanguage = () => {
    setCurrentFlow(FLOW_STATES.LANGUAGE_SELECTION);
  };

  const handleBackToMode = () => {
    setCurrentFlow(FLOW_STATES.MODE_SELECTION);
  };

  const handleBackToTeamSetup = () => {
    setCurrentFlow(FLOW_STATES.TEAM_SETUP);
  };

  const handleBackToGameType = () => {
    setCurrentFlow(FLOW_STATES.GAME_TYPE_SELECTION);
  };

  // Render current screen based on flow state
  const renderCurrentScreen = () => {
    switch (currentFlow) {
      case FLOW_STATES.LANGUAGE_SELECTION:
        return (
          <LanguageSelector 
            onLanguageSelect={handleLanguageSelect}
          />
        );

      case FLOW_STATES.MODE_SELECTION:
        return (
          <GameModeSelector 
            onModeSelect={handleModeSelect}
            onBack={handleBackToLanguage}
          />
        );

      case FLOW_STATES.TEAM_SETUP:
        return (
          <TeamConfigurator 
            onTeamsConfigured={handleTeamsConfigured}
            onBack={handleBackToMode}
          />
        );

      case FLOW_STATES.GAME_TYPE_SELECTION:
        return (
          <GameTypeSelector 
            onGameTypeSelect={handleGameTypeSelect}
            onBack={handleBackToMode}
          />
        );

      case FLOW_STATES.CLUE_GAME:
        return (
          <ClueGameScreen 
            onBack={handleBackToGameType}
          />
        );

      case FLOW_STATES.COMING_SOON:
        return (
          <ComingSoon 
            gameType={selectedGameType}
            onBack={handleBackToGameType}
          />
        );

      default:
        return (
          <LanguageSelector 
            onLanguageSelect={handleLanguageSelect}
          />
        );
    }
  };

  return (
    <ThemeProvider>
      <GameModeProvider>
        <div className="min-h-screen transition-colors duration-300">
          {/* Theme Toggle - Always visible */}
          <ModeToggler />
          
          {/* Main Content */}
          {renderCurrentScreen()}
        </div>
      </GameModeProvider>
    </ThemeProvider>
  );
}

export default App;

