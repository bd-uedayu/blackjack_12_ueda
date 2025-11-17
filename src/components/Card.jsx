import React from 'react';

const Card = ({ card, isHidden = false }) => {
  if (isHidden) {
    return (
      <div className="card card-back">
        <div>?</div>
      </div>
    );
  }

  return (
    <div className={`card ${card.isRed ? 'red' : 'black'}`}>
      <div className="card-value">{card.value}</div>
      <div className="card-suit">{card.suit}</div>
    </div>
  );
};

export default Card;