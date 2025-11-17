// Card suits and values
export const SUITS = ['♠', '♥', '♦', '♣'];
export const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

// Create a standard deck of 52 cards
export const createDeck = () => {
  const deck = [];
  SUITS.forEach(suit => {
    VALUES.forEach(value => {
      deck.push({
        suit,
        value,
        isRed: suit === '♥' || suit === '♦'
      });
    });
  });
  return shuffleDeck(deck);
};

// Shuffle deck using Fisher-Yates algorithm
export const shuffleDeck = (deck) => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Calculate hand value
export const calculateHandValue = (hand) => {
  let value = 0;
  let aces = 0;

  hand.forEach(card => {
    if (card.value === 'A') {
      aces++;
      value += 11;
    } else if (['J', 'Q', 'K'].includes(card.value)) {
      value += 10;
    } else {
      value += parseInt(card.value);
    }
  });

  // Adjust for aces
  while (value > 21 && aces > 0) {
    value -= 10;
    aces--;
  }

  return value;
};

// Check if hand is blackjack (21 with 2 cards)
export const isBlackjack = (hand) => {
  return hand.length === 2 && calculateHandValue(hand) === 21;
};

// Check if hand is bust (over 21)
export const isBust = (hand) => {
  return calculateHandValue(hand) > 21;
};

// Determine game result
export const determineWinner = (playerHand, dealerHand, getTranslation) => {
  const playerValue = calculateHandValue(playerHand);
  const dealerValue = calculateHandValue(dealerHand);
  const playerBlackjack = isBlackjack(playerHand);
  const dealerBlackjack = isBlackjack(dealerHand);

  // Player bust
  if (isBust(playerHand)) {
    return { result: 'lose', message: getTranslation('playerBust') };
  }

  // Dealer bust
  if (isBust(dealerHand)) {
    return { result: 'win', message: getTranslation('dealerBust') };
  }

  // Both have blackjack
  if (playerBlackjack && dealerBlackjack) {
    return { result: 'push', message: getTranslation('bothBlackjack') };
  }

  // Player blackjack
  if (playerBlackjack) {
    return { result: 'win', message: getTranslation('playerBlackjack') };
  }

  // Dealer blackjack
  if (dealerBlackjack) {
    return { result: 'lose', message: getTranslation('dealerBlackjack') };
  }

  // Compare values
  if (playerValue > dealerValue) {
    return { result: 'win', message: getTranslation('playerWins') };
  } else if (dealerValue > playerValue) {
    return { result: 'lose', message: getTranslation('dealerWins') };
  } else {
    return { result: 'push', message: getTranslation('push') };
  }
};

// Dealer should hit logic
export const shouldDealerHit = (dealerHand) => {
  return calculateHandValue(dealerHand) < 17;
};