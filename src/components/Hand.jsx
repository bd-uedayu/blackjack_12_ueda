import React from 'react';
import Card from './Card';
import { calculateHandValue } from '../utils/gameLogic';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../utils/translations';

const Hand = ({ cards, title, hideFirstCard = false, showScore = true }) => {
  const { language } = useLanguage();
  const visibleCards = hideFirstCard ? cards.slice(1) : cards;
  const score = hideFirstCard && cards.length > 0
    ? calculateHandValue(visibleCards)
    : calculateHandValue(cards);

  return (
    <div className="player-section">
      <h3 className="player-title">{title}</h3>
      <div className="cards-container">
        {cards.map((card, index) => (
          <Card
            key={index}
            card={card}
            isHidden={hideFirstCard && index === 0}
          />
        ))}
      </div>
      {showScore && (
        <div className="score">
          {getTranslation(language, 'score')}: {hideFirstCard && cards.length > 0 ? `${score}+?` : score}
        </div>
      )}
    </div>
  );
};

export default Hand;