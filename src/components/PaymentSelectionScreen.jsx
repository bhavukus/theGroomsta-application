import { useState } from 'react'
import './PaymentSelectionScreen.css'

const PaymentSelectionScreen = ({ selectedLanguage, bookingData, onNavigate, onBack }) => {
  const [selectedPayment, setSelectedPayment] = useState('cod')

  const texts = {
    english: {
      title: "Payment Method",
      selectPayment: "Select Payment Method",
      cashOnDelivery: "Cash on Delivery",
      codDescription: "Pay when the professional arrives",
      codFeatures: [
        "No advance payment required",
        "Pay in cash to the professional",
        "100% secure and convenient"
      ],
      onlinePayment: "Online Payment",
      onlineDescription: "Pay now using UPI, Card, or Wallet",
      comingSoon: "Coming Soon",
      onlineFeatures: [
        "UPI (GPay, PhonePe, Paytm)",
        "Credit/Debit Cards",
        "Digital Wallets"
      ],
      proceedToPay: "Proceed to Pay",
      totalAmount: "Total Amount",
      paymentSecurity: "Your payment is secured with 256-bit SSL encryption",
      whyCOD: "Why choose Cash on Delivery?",
      codBenefits: [
        "Inspect service quality first",
        "No online transaction fees",
        "Complete flexibility"
      ],
      terms: "By proceeding, you agree to our Terms & Conditions"
    },
    hindi: {
      title: "भुगतान विधि",
      selectPayment: "भुगतान विधि चुनें",
      cashOnDelivery: "डिलीवरी पर भुगतान",
      codDescription: "पेशेवर के आने पर भुगतान करें",
      codFeatures: [
        "अग्रिम भुगतान की आवश्यकता नहीं",
        "पेशेवर को नकद भुगतान करें",
        "100% सुरक्षित और सुविधाजनक"
      ],
      onlinePayment: "ऑनलाइन भुगतान",
      onlineDescription: "UPI, कार्ड, या वॉलेट से अभी भुगतान करें",
      comingSoon: "जल्द आ रहा है",
      onlineFeatures: [
        "UPI (GPay, PhonePe, Paytm)",
        "क्रेडिट/डेबिट कार्ड",
        "डिजिटल वॉलेट"
      ],
      proceedToPay: "भुगतान के लिए आगे बढ़ें",
      totalAmount: "कुल राशि",
      paymentSecurity: "आपका भुगतान 256-बिट SSL एन्क्रिप्शन से सुरक्षित है",
      whyCOD: "डिलीवरी पर भुगतान क्यों चुनें?",
      codBenefits: [
        "पहले सेवा गुणवत्ता देखें",
        "कोई ऑनलाइन लेनदेन शुल्क नहीं",
        "पूर्ण लचीलापन"
      ],
      terms: "आगे बढ़कर, आप हमारी नियम और शर्तों से सहमत हैं"
    }
  }

  const currentTexts = texts[selectedLanguage] || texts.english

  const handlePaymentSelect = (method) => {
    setSelectedPayment(method)
  }

  const handleProceedToPay = () => {
    const finalBookingData = {
      ...bookingData,
      paymentMethod: selectedPayment,
      paymentStatus: selectedPayment === 'cod' ? 'pending' : 'completed'
    }

    onNavigate('bookingConfirmation', finalBookingData)
  }

  return (
    <div className="payment-selection-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1 className="title">{currentTexts.title}</h1>
        <div></div>
      </div>

      <div className="content">
        {/* Payment Method Selection */}
        <div className="section">
          <h3 className="section-title">{currentTexts.selectPayment}</h3>

          {/* Cash on Delivery */}
          <div 
            className={`payment-option ${selectedPayment === 'cod' ? 'selected' : ''}`}
            onClick={() => handlePaymentSelect('cod')}
          >
            <div className="payment-header">
              <div className="payment-icon cod-icon">💵</div>
              <div className="payment-info">
                <h4 className="payment-title">{currentTexts.cashOnDelivery}</h4>
                <p className="payment-description">{currentTexts.codDescription}</p>
              </div>
              <div className="payment-radio">
                {selectedPayment === 'cod' ? '●' : '○'}
              </div>
            </div>
            
            <div className="payment-features">
              {currentTexts.codFeatures.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Online Payment (Coming Soon) */}
          <div className="payment-option disabled">
            <div className="payment-header">
              <div className="payment-icon online-icon">💳</div>
              <div className="payment-info">
                <h4 className="payment-title">
                  {currentTexts.onlinePayment}
                  <span className="coming-soon-badge">{currentTexts.comingSoon}</span>
                </h4>
                <p className="payment-description">{currentTexts.onlineDescription}</p>
              </div>
              <div className="payment-radio disabled-radio">○</div>
            </div>
            
            <div className="payment-features">
              {currentTexts.onlineFeatures.map((feature, index) => (
                <div key={index} className="feature-item disabled">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose COD */}
        <div className="section">
          <div className="info-card">
            <h4 className="info-title">{currentTexts.whyCOD}</h4>
            <div className="info-benefits">
              {currentTexts.codBenefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <span className="benefit-icon">👍</span>
                  <span className="benefit-text">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="section">
          <div className="order-summary">
            <div className="summary-header">
              <h4 className="summary-title">Order Summary</h4>
            </div>
            
            <div className="summary-details">
              <div className="summary-item">
                <span className="summary-label">{bookingData.service.name}</span>
                <span className="summary-value">₹{bookingData.service.price}</span>
              </div>
              
              {bookingData.addOns && bookingData.addOns.map((addOn) => (
                <div key={addOn.id} className="summary-item addon">
                  <span className="summary-label">+ {addOn.name}</span>
                  <span className="summary-value">₹{addOn.price}</span>
                </div>
              ))}
              
              <div className="summary-divider"></div>
              
              <div className="summary-item total">
                <span className="summary-label">{currentTexts.totalAmount}</span>
                <span className="summary-value">₹{bookingData.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Info */}
        <div className="section">
          <div className="security-info">
            <span className="security-icon">🔒</span>
            <span className="security-text">{currentTexts.paymentSecurity}</span>
          </div>
        </div>

        {/* Terms */}
        <div className="section">
          <div className="terms-info">
            <span className="terms-text">{currentTexts.terms}</span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        <div className="amount-display">
          <span className="amount-label">{currentTexts.totalAmount}</span>
          <span className="amount-value">₹{bookingData.totalAmount}</span>
        </div>
        
        <button 
          className="proceed-btn"
          onClick={handleProceedToPay}
        >
          {currentTexts.proceedToPay}
        </button>
      </div>
    </div>
  )
}

export default PaymentSelectionScreen