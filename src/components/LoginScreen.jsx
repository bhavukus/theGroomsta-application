import { useState } from 'react'
import { sendPhoneOTP, sendEmailOTP } from '../firebase'
import './LoginScreen.css'

function LoginScreen({ onNext, onBack, selectedLanguage }) {
  const [loginMethod, setLoginMethod] = useState('phone') // 'phone' or 'email'
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Text content based on selected language
  const content = {
    english: {
      title: "Welcome Back!",
      subtitle: "Login or create your account",
      phoneTab: "Phone Number",
      emailTab: "Email Address",
      phonePlaceholder: "Enter your phone number",
      emailPlaceholder: "Enter your email address",
      sendOtp: "Send OTP",
      terms: "By continuing, you agree to our Terms & Privacy Policy"
    },
    hindi: {
      title: "वापस स्वागत है!",
      subtitle: "लॉग इन करें या अपना खाता बनाएं",
      phoneTab: "फ़ोन नंबर",
      emailTab: "ईमेल पता",
      phonePlaceholder: "अपना फ़ोन नंबर दर्ज करें",
      emailPlaceholder: "अपना ईमेल पता दर्ज करें",
      sendOtp: "OTP भेजें",
      terms: "जारी रखकर, आप हमारी शर्तों और गोपनीयता नीति से सहमत हैं"
    }
  }

  const text = content[selectedLanguage] || content.english

  const handleSendOTP = async () => {
    const contactInfo = loginMethod === 'phone' ? phoneNumber : email
    
    if (!contactInfo.trim()) {
      alert(`Please enter your ${loginMethod === 'phone' ? 'phone number' : 'email address'}`)
      return
    }

    // Basic validation
    if (loginMethod === 'phone' && phoneNumber.replace(/\D/g, '').length !== 10) {
      alert('Please enter a valid 10-digit phone number')
      return
    }

    if (loginMethod === 'email' && !email.includes('@')) {
      alert('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    
    try {
      let result
      if (loginMethod === 'phone') {
        result = await sendPhoneOTP(phoneNumber.replace(/\D/g, ''))
        
        // If phone auth fails due to billing, suggest email instead
        if (!result.success && result.message && result.message.includes('billing-not-enabled')) {
          alert('Phone authentication requires a paid Firebase plan. Please use email authentication instead.')
          setLoginMethod('email')
          setIsLoading(false)
          return
        }
      } else {
        result = await sendEmailOTP(email)
      }

      if (result.success) {
        console.log('OTP sent successfully to:', contactInfo)
        onNext({
          method: loginMethod,
          contact: contactInfo,
          language: selectedLanguage
        })
      } else {
        alert(result.message || 'Failed to send OTP')
      }
    } catch (error) {
      console.error('Error sending OTP:', error)
      alert('Failed to send OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const formatPhoneNumber = (value) => {
    // Remove all non-digits
    const numbers = value.replace(/\D/g, '')
    
    // Limit to 10 digits
    const limited = numbers.slice(0, 10)
    
    // Format as XXX-XXX-XXXX
    if (limited.length >= 6) {
      return `${limited.slice(0, 3)}-${limited.slice(3, 6)}-${limited.slice(6)}`
    } else if (limited.length >= 3) {
      return `${limited.slice(0, 3)}-${limited.slice(3)}`
    }
    return limited
  }

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value)
    setPhoneNumber(formatted)
  }

  return (
    <div className="login-screen">
      <div className="login-container">
        {/* Header */}
        <div className="login-header">
          <button className="back-btn" onClick={onBack}>
            <span className="back-arrow">←</span>
          </button>
          <div className="header-content">
            <div className="logo-small">
              <span className="logo-text-small">TG</span>
            </div>
            <h1 className="screen-title">{text.title}</h1>
            <p className="screen-subtitle">{text.subtitle}</p>
          </div>
        </div>

        {/* Login Method Tabs */}
        <div className="login-tabs">
          <button 
            className={`tab-btn ${loginMethod === 'phone' ? 'active' : ''}`}
            onClick={() => setLoginMethod('phone')}
          >
            <span className="tab-icon">📱</span>
            {text.phoneTab}
          </button>
          <button 
            className={`tab-btn ${loginMethod === 'email' ? 'active' : ''}`}
            onClick={() => setLoginMethod('email')}
          >
            <span className="tab-icon">✉️</span>
            {text.emailTab}
          </button>
        </div>

        {/* Input Form */}
        <div className="login-form">
          {loginMethod === 'phone' ? (
            <div className="input-group">
              <div className="country-code">
                <span className="flag">🇮🇳</span>
                <span className="code">+91</span>
              </div>
              <input
                type="tel"
                className="login-input phone-input"
                placeholder={text.phonePlaceholder}
                value={phoneNumber}
                onChange={handlePhoneChange}
                maxLength="12"
              />
            </div>
          ) : (
            <div className="input-group">
              <input
                type="email"
                className="login-input email-input"
                placeholder={text.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}

          <button 
            className={`btn btn-primary send-otp-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleSendOTP}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading-spinner">⏳</span>
            ) : (
              text.sendOtp
            )}
          </button>
        </div>

        {/* Terms */}
        <div className="login-footer">
          <p className="terms-text">{text.terms}</p>
          {/* reCAPTCHA container for Firebase phone auth */}
          <div id="recaptcha-container"></div>
        </div>
      </div>
    </div>
  )
}

export default LoginScreen