import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../utils/translations';

const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="language-toggle">
      <button 
        className="btn btn-language" 
        onClick={toggleLanguage}
        title={getTranslation(language, 'language')}
      >
        {language === 'ja' ? 'EN' : 'JP'}
      </button>
    </div>
  );
};

export default LanguageToggle;