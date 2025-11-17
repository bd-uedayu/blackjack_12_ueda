export const translations = {
  ja: {
    // Game title and main UI
    gameTitle: 'ブラックジャック',
    newGame: '新しいゲーム',
    playAgain: 'もう一度プレイ',
    hit: 'ヒット',
    stand: 'スタンド',
    
    // Player labels
    dealer: 'ディーラー',
    player: 'プレイヤー',
    score: 'スコア',
    
    // Game messages
    startNewGame: '新しいゲームを開始してください',
    chooseHitOrStand: 'ヒットまたはスタンドを選択してください',
    blackjackDealerTurn: 'ブラックジャック！ディーラーのターンです...',
    dealerTurn: 'ディーラーのターンです...',
    
    // Game results
    playerBust: 'バストしました！ディーラーの勝ちです。',
    dealerBust: 'ディーラーがバストしました！あなたの勝ちです！',
    bothBlackjack: '引き分けです！',
    playerBlackjack: 'ブラックジャック！あなたの勝ちです！',
    dealerBlackjack: 'ディーラーのブラックジャック！ディーラーの勝ちです。',
    playerWins: 'あなたの勝ちです！',
    dealerWins: 'ディーラーの勝ちです。',
    push: '引き分けです！',
    
    // Language toggle
    language: '言語',
    switchToEnglish: 'English'
  },
  
  en: {
    // Game title and main UI
    gameTitle: 'Blackjack',
    newGame: 'New Game',
    playAgain: 'Play Again',
    hit: 'Hit',
    stand: 'Stand',
    
    // Player labels
    dealer: 'Dealer',
    player: 'Player',
    score: 'Score',
    
    // Game messages
    startNewGame: 'Please start a new game',
    chooseHitOrStand: 'Choose Hit or Stand',
    blackjackDealerTurn: 'Blackjack! Dealer\'s turn...',
    dealerTurn: 'Dealer\'s turn...',
    
    // Game results
    playerBust: 'You busted! Dealer wins.',
    dealerBust: 'Dealer busted! You win!',
    bothBlackjack: 'Push!',
    playerBlackjack: 'Blackjack! You win!',
    dealerBlackjack: 'Dealer blackjack! Dealer wins.',
    playerWins: 'You win!',
    dealerWins: 'Dealer wins.',
    push: 'Push!',
    
    // Language toggle
    language: 'Language',
    switchToJapanese: '日本語'
  }
};

export const getTranslation = (language, key) => {
  return translations[language]?.[key] || translations.en[key] || key;
};