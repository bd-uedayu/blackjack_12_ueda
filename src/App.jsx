import React, { useState, useEffect } from 'react';
import Hand from './components/Hand';
import LanguageToggle from './components/LanguageToggle';
import { useLanguage } from './contexts/LanguageContext';
import { getTranslation } from './utils/translations';
import {
  createDeck,
  calculateHandValue,
  determineWinner,
  shouldDealerHit,
  isBust
} from './utils/gameLogic';

const GAME_STATES = {
  BETTING: 'betting',
  PLAYING: 'playing',
  DEALER_TURN: 'dealer_turn',
  GAME_OVER: 'game_over'
};

function App() {
  const { language } = useLanguage();
  const [deck, setDeck] = useState([]);
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [gameState, setGameState] = useState(GAME_STATES.BETTING);
  const [gameResult, setGameResult] = useState(null);
  const [message, setMessage] = useState('');

  // Update message when language changes
  useEffect(() => {
    if (gameState === GAME_STATES.BETTING) {
      setMessage(getTranslation(language, 'startNewGame'));
    } else if (gameState === GAME_STATES.GAME_OVER && gameResult) {
      // Re-generate the game result message in the new language
      const newResult = determineWinner(playerHand, dealerHand, (key) => getTranslation(language, key));
      setGameResult(newResult);
      setMessage(newResult.message);
    }
  }, [language, gameState]); // Remove gameResult, playerHand, dealerHand from dependencies

  // Initialize new game
  const startNewGame = () => {
    const newDeck = createDeck();
    const newPlayerHand = [newDeck[0], newDeck[2]];
    const newDealerHand = [newDeck[1], newDeck[3]];
    
    setDeck(newDeck.slice(4));
    setPlayerHand(newPlayerHand);
    setDealerHand(newDealerHand);
    setGameState(GAME_STATES.PLAYING);
    setGameResult(null);
    setMessage(getTranslation(language, 'chooseHitOrStand'));

    // Check for immediate blackjack
    if (calculateHandValue(newPlayerHand) === 21) {
      setGameState(GAME_STATES.DEALER_TURN);
      setMessage(getTranslation(language, 'blackjackDealerTurn'));
      setTimeout(() => dealerPlay(newDealerHand, newDeck.slice(4)), 1000);
    }
  };

  // Player hits (takes another card)
  const hit = () => {
    if (gameState !== GAME_STATES.PLAYING || deck.length === 0) return;

    const newCard = deck[0];
    const newPlayerHand = [...playerHand, newCard];
    const newDeck = deck.slice(1);

    setPlayerHand(newPlayerHand);
    setDeck(newDeck);

    if (isBust(newPlayerHand)) {
      const result = determineWinner(newPlayerHand, dealerHand, (key) => getTranslation(language, key));
      setGameResult(result);
      setGameState(GAME_STATES.GAME_OVER);
      setMessage(result.message);
    } else if (calculateHandValue(newPlayerHand) === 21) {
      stand();
    }
  };

  // Player stands (ends their turn)
  const stand = () => {
    if (gameState !== GAME_STATES.PLAYING) return;
    
    setGameState(GAME_STATES.DEALER_TURN);
    setMessage(getTranslation(language, 'dealerTurn'));
    setTimeout(() => dealerPlay(dealerHand, deck), 1000);
  };

  // Dealer plays automatically
  const dealerPlay = (currentDealerHand, currentDeck) => {
    let newDealerHand = [...currentDealerHand];
    let newDeck = [...currentDeck];

    const dealerTurn = () => {
      if (shouldDealerHit(newDealerHand) && newDeck.length > 0) {
        const newCard = newDeck[0];
        newDealerHand = [...newDealerHand, newCard];
        newDeck = newDeck.slice(1);
        
        setDealerHand(newDealerHand);
        setDeck(newDeck);
        
        setTimeout(dealerTurn, 1000);
      } else {
        // Dealer is done
        const result = determineWinner(playerHand, newDealerHand, (key) => getTranslation(language, key));
        setGameResult(result);
        setGameState(GAME_STATES.GAME_OVER);
        setMessage(result.message);
      }
    };

    dealerTurn();
  };

  const getGameStatusClass = () => {
    if (!gameResult) return '';
    switch (gameResult.result) {
      case 'win': return 'status-win';
      case 'lose': return 'status-lose';
      case 'push': return 'status-push';
      default: return '';
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1 className="game-title">{getTranslation(language, 'gameTitle')}</h1>
        <LanguageToggle />
      </div>
      
      <div className={`game-status ${getGameStatusClass()}`}>
        {message}
      </div>

      <div className="game-board">
        <Hand
          cards={dealerHand}
          title={getTranslation(language, 'dealer')}
          hideFirstCard={gameState === GAME_STATES.PLAYING}
          showScore={true}
        />
        
        <Hand
          cards={playerHand}
          title={getTranslation(language, 'player')}
          hideFirstCard={false}
          showScore={true}
        />
      </div>

      <div className="controls">
        {gameState === GAME_STATES.BETTING && (
          <button className="btn btn-primary" onClick={startNewGame}>
            {getTranslation(language, 'newGame')}
          </button>
        )}
        
        {gameState === GAME_STATES.PLAYING && (
          <>
            <button className="btn btn-primary" onClick={hit}>
              {getTranslation(language, 'hit')}
            </button>
            <button className="btn btn-secondary" onClick={stand}>
              {getTranslation(language, 'stand')}
            </button>
          </>
        )}
        
        {gameState === GAME_STATES.GAME_OVER && (
          <button className="btn btn-primary" onClick={startNewGame}>
            {getTranslation(language, 'playAgain')}
          </button>
        )}
      </div>
    </div>
  );
}

export default App;