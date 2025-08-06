import { useState } from 'react'
import './LanguageSelector.css'

function LanguageSelector({ onNext, onBack }) {
  const [selectedLanguage, setSelectedLanguage] = useState('english')

  const languages = [
    {
      code: 'english',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸'
    },
    {
      code: 'hindi',
      name: 'Hindi',
      nativeName: 'हिंदी',
      flag: '🇮🇳'
    }
  ]

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode)
  }

  const handleContinue = () => {
    // Store selected language (we'll add localStorage later)
    console.log('Selected language:', selectedLanguage)
    onNext(selectedLanguage)
  }

  return (
    <div className="language-screen">
      <div className="language-container">
        {/* Header */}
        <div className="language-header">
          <button className="back-btn" onClick={onBack}>
            <span className="back-arrow">←</span>
          </button>
          <div className="header-content">
            <div className="logo-small">
              <span className="logo-text-small">TG</span>
            </div>
            <h1 className="screen-title">Choose Language</h1>
            <p className="screen-subtitle">Select your preferred language</p>
          </div>
        </div>

        {/* Language Options */}
        <div className="language-options">
          {languages.map((language) => (
            <div
              key={language.code}
              className={`language-option ${selectedLanguage === language.code ? 'selected' : ''}`}
              onClick={() => handleLanguageSelect(language.code)}
            >
              <div className="language-flag">{language.flag}</div>
              <div className="language-info">
                <h3 className="language-name">{language.name}</h3>
                <p className="language-native">{language.nativeName}</p>
              </div>
              <div className="language-radio">
                <div className={`radio-dot ${selectedLanguage === language.code ? 'active' : ''}`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <div className="language-footer">
          <button 
            className="btn btn-primary continue-btn"
            onClick={handleContinue}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

export default LanguageSelector