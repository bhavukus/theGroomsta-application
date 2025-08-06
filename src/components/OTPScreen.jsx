import { useState, useRef, useEffect } from 'react'
import { verifyPhoneOTP } from '../firebase'
import './OTPScreen.css'

function OTPScreen({ onNext, onBack, loginData }) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)
  const inputRefs = useRef([])

  // Text content based on selected language
  const content = {
    english: {
      title: "Verify OTP",
      subtitle: `Enter the 6-digit code sent to`,
      verifyButton: "Verify OTP",
      resendText: "Didn't receive code?",
      resendButton: "Resend OTP",
      resendWait: "Resend in",
      seconds: "seconds",
      changeNumber: "Change number"
    },
    hindi: {
      title: "OTP सत्यापित करें",
      subtitle: `6-अंक का कोड दर्ज करें जो भेजा गया है`,
      verifyButton: "OTP सत्यापित करें",
      resendText: "कोड नहीं मिला?",
      resendButton: "OTP फिर से भेजें",
      resendWait: "फिर से भेजें",
      seconds: "सेकंड में",
      changeNumber: "नंबर बदलें"
    }
  }

  const text = content[loginData?.language] || content.english

  // Start countdown timer
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [resendTimer])

  // Auto-focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  const handleInputChange = (index, value) => {
    // Only allow single digit
    if (value.length > 1) return

    const newOtp = [...otp]
    newOtp[index] = value

    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-verify when all 6 digits are entered
    if (newOtp.every(digit => digit !== '') && newOtp.join('').length === 6) {
      setTimeout(() => verifyOTP(newOtp.join('')), 300)
    }
  }

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    
    // Handle arrow keys
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Only allow numbers
    if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
      e.preventDefault()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    
    if (pastedData.length === 6) {
      const pastedOtp = pastedData.split('')
      setOtp(pastedOtp)
      
      // Focus last input
      inputRefs.current[5]?.focus()
      
      // Auto-verify
      setTimeout(() => verifyOTP(pastedData), 300)
    }
  }

  const verifyOTP = async (otpCode = otp.join('')) => {
    if (otpCode.length !== 6) {
      alert('Please enter complete 6-digit OTP')
      return
    }

    setIsLoading(true)

    try {
      if (loginData?.method === 'phone') {
        const result = await verifyPhoneOTP(otpCode)
        
        if (result.success) {
          console.log('Phone OTP verified successfully')
          onNext({
            ...loginData,
            verified: true,
            otp: otpCode,
            user: result.user
          })
        } else {
          alert(result.message || 'Invalid OTP')
          setOtp(['', '', '', '', '', ''])
          inputRefs.current[0]?.focus()
        }
      } else {
        // For email, we'll implement email verification in next phase
        // For now, accept any 6-digit code
        console.log('Email OTP verified (demo mode)')
        onNext({
          ...loginData,
          verified: true,
          otp: otpCode
        })
      }
    } catch (error) {
      console.error('Error verifying OTP:', error)
      alert('Failed to verify OTP. Please try again.')
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOTP = () => {
    if (!canResend) return

    setCanResend(false)
    setResendTimer(30)
    setOtp(['', '', '', '', '', ''])
    
    console.log('Resending OTP to:', loginData?.contact)
    
    // Focus first input
    inputRefs.current[0]?.focus()
    
    // Show success message
    alert('OTP has been resent!')
  }

  const maskContact = (contact, method) => {
    if (method === 'phone') {
      return contact.replace(/(\d{3})-(\d{3})-(\d{4})/, '$1-***-$3')
    } else {
      const [username, domain] = contact.split('@')
      return `${username.slice(0, 2)}***@${domain}`
    }
  }

  return (
    <div className="otp-screen">
      <div className="otp-container">
        {/* Header */}
        <div className="otp-header">
          <button className="back-btn" onClick={onBack}>
            <span className="back-arrow">←</span>
          </button>
          <div className="header-content">
            <div className="logo-small">
              <span className="logo-text-small">TG</span>
            </div>
            <h1 className="screen-title">{text.title}</h1>
            <p className="screen-subtitle">
              {text.subtitle}
            </p>
            <p className="contact-display">
              <span className="contact-method-icon">
                {loginData?.method === 'phone' ? '📱' : '✉️'}
              </span>
              <strong>{maskContact(loginData?.contact || '', loginData?.method || 'phone')}</strong>
            </p>
          </div>
        </div>

        {/* OTP Input */}
        <div className="otp-form">
          <div className="otp-inputs" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                className={`otp-input ${digit ? 'filled' : ''}`}
                value={digit}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                maxLength="1"
              />
            ))}
          </div>

          <button 
            className={`btn btn-primary verify-btn ${isLoading ? 'loading' : ''}`}
            onClick={() => verifyOTP()}
            disabled={isLoading || otp.some(digit => !digit)}
          >
            {isLoading ? (
              <span className="loading-spinner">⏳</span>
            ) : (
              text.verifyButton
            )}
          </button>
        </div>

        {/* Resend Section */}
        <div className="otp-footer">
          <p className="resend-text">{text.resendText}</p>
          
          {canResend ? (
            <button className="resend-btn" onClick={handleResendOTP}>
              <span className="resend-icon">🔄</span>
              {text.resendButton}
            </button>
          ) : (
            <p className="timer-text">
              {text.resendWait} <strong>{resendTimer}</strong> {text.seconds}
            </p>
          )}

          <button className="change-contact-btn" onClick={onBack}>
            {text.changeNumber}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OTPScreen