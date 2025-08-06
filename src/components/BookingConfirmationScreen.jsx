import './BookingConfirmationScreen.css'

const BookingConfirmationScreen = ({ selectedLanguage, bookingData, onNavigate, onBack }) => {
  const texts = {
    english: {
      title: "Booking Confirmed!",
      bookingSuccess: "Your booking has been confirmed successfully",
      bookingId: "Booking ID",
      professionalAssigned: "Professional Assigned",
      serviceDetails: "Service Details",
      estimatedArrival: "Estimated Arrival",
      contactProfessional: "Contact Professional",
      trackBooking: "Track Booking",
      reschedule: "Reschedule",
      cancelBooking: "Cancel Booking",
      paymentMethod: "Payment Method",
      cashOnDelivery: "Cash on Delivery",
      totalAmount: "Total Amount",
      date: "Date",
      time: "Time",
      address: "Address",
      minutes: "min",
      viewAllBookings: "View All Bookings",
      bookAnother: "Book Another Service",
      whatNext: "What happens next?",
      nextSteps: [
        "Professional will call you 15 minutes before arrival",
        "Ensure you're available at the scheduled time",
        "Have the exact amount ready for cash payment",
        "Rate your experience after service completion"
      ],
      helpSupport: "Need Help?",
      callSupport: "Call Support",
      chatSupport: "Chat Support"
    },
    hindi: {
      title: "बुकिंग पुष्टि!",
      bookingSuccess: "आपकी बुकिंग सफलतापूर्वक पुष्टि हो गई है",
      bookingId: "बुकिंग आईडी",
      professionalAssigned: "नियुक्त पेशेवर",
      serviceDetails: "सेवा विवरण",
      estimatedArrival: "अनुमानित आगमन",
      contactProfessional: "पेशेवर से संपर्क करें",
      trackBooking: "बुकिंग ट्रैक करें",
      reschedule: "समय बदलें",
      cancelBooking: "बुकिंग रद्द करें",
      paymentMethod: "भुगतान विधि",
      cashOnDelivery: "डिलीवरी पर भुगतान",
      totalAmount: "कुल राशि",
      date: "दिनांक",
      time: "समय",
      address: "पता",
      minutes: "मिनट",
      viewAllBookings: "सभी बुकिंग देखें",
      bookAnother: "अन्य सेवा बुक करें",
      whatNext: "आगे क्या होता है?",
      nextSteps: [
        "पेशेवर आने से 15 मिनट पहले कॉल करेगा",
        "निर्धारित समय पर उपलब्ध रहें",
        "नकद भुगतान के लिए सही राशि तैयार रखें",
        "सेवा पूर्ण होने के बाद अपना अनुभव रेट करें"
      ],
      helpSupport: "मदद चाहिए?",
      callSupport: "सपोर्ट कॉल करें",
      chatSupport: "चैट सपोर्ट"
    }
  }

  const currentTexts = texts[selectedLanguage] || texts.english

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const generateEstimatedArrival = () => {
    const bookingTime = new Date(`${bookingData.date} ${bookingData.time}`)
    const arrivalStart = new Date(bookingTime.getTime() - 15 * 60000) // 15 minutes before
    const arrivalEnd = new Date(bookingTime.getTime() + 15 * 60000) // 15 minutes after
    
    return `${arrivalStart.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })} - ${arrivalEnd.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}`
  }

  const handleTrackBooking = () => {
    alert(`🚀 Track Booking Feature Coming Soon!\nBooking ID: ${bookingData.bookingId}`)
  }

  const handleContactProfessional = () => {
    alert(`📞 Contact: ${bookingData.professional.name}\nPhone: +91 98765 43210`)
  }

  const handleReschedule = () => {
    alert('📅 Reschedule feature coming soon!')
  }

  const handleCancelBooking = () => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      alert('❌ Booking cancelled successfully!')
    }
  }

  const handleViewAllBookings = () => {
    onNavigate('myBookings')
  }

  const handleBookAnother = () => {
    onNavigate('home')
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>)
    }
    
    const emptyStars = 5 - fullStars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>)
    }
    
    return stars
  }

  return (
    <div className="booking-confirmation-screen">
      {/* Header */}
      <div className="header">
        <div className="success-animation">
          <div className="success-circle">
            <div className="success-checkmark">✓</div>
          </div>
        </div>
        <h1 className="title">{currentTexts.title}</h1>
        <p className="subtitle">{currentTexts.bookingSuccess}</p>
      </div>

      <div className="content">
        {/* Booking ID */}
        <div className="booking-id-section">
          <div className="booking-id-card">
            <span className="booking-id-label">{currentTexts.bookingId}</span>
            <span className="booking-id-value">{bookingData.bookingId}</span>
          </div>
        </div>

        {/* Professional Info */}
        <div className="section">
          <h3 className="section-title">{currentTexts.professionalAssigned}</h3>
          <div className="professional-card">
            <div className="professional-avatar">
              <span className="avatar-emoji">{bookingData.professional.avatar}</span>
            </div>
            <div className="professional-info">
              <h4 className="professional-name">{bookingData.professional.name}</h4>
              <div className="professional-stats">
                <div className="stat-item">
                  <div className="stars">{renderStars(bookingData.professional.rating)}</div>
                  <span className="rating-text">{bookingData.professional.rating}</span>
                </div>
                <span className="stat-separator">•</span>
                <span className="experience-text">
                  {bookingData.professional.experience}+ years
                </span>
              </div>
              <div className="arrival-time">
                <span className="arrival-icon">🚗</span>
                <span className="arrival-text">
                  {currentTexts.estimatedArrival}: {generateEstimatedArrival()}
                </span>
              </div>
            </div>
            <button 
              className="contact-btn"
              onClick={handleContactProfessional}
            >
              📞
            </button>
          </div>
        </div>

        {/* Service Details */}
        <div className="section">
          <h3 className="section-title">{currentTexts.serviceDetails}</h3>
          <div className="service-summary-card">
            <div className="service-info">
              <div className="service-header">
                <span className="service-emoji">{bookingData.service.image}</span>
                <h4 className="service-name">{bookingData.service.name}</h4>
              </div>
              <div className="service-meta">
                <span className="duration">⏱️ {bookingData.totalDuration} {currentTexts.minutes}</span>
                <span className="amount">₹{bookingData.totalAmount}</span>
              </div>
            </div>
            
            <div className="booking-details">
              <div className="detail-item">
                <span className="detail-icon">📅</span>
                <div className="detail-info">
                  <span className="detail-label">{currentTexts.date}</span>
                  <span className="detail-value">{formatDate(bookingData.date)}</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">⏰</span>
                <div className="detail-info">
                  <span className="detail-label">{currentTexts.time}</span>
                  <span className="detail-value">{bookingData.time}</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <div className="detail-info">
                  <span className="detail-label">{currentTexts.address}</span>
                  <span className="detail-value">{bookingData.address.address}</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">💵</span>
                <div className="detail-info">
                  <span className="detail-label">{currentTexts.paymentMethod}</span>
                  <span className="detail-value">{currentTexts.cashOnDelivery}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What's Next */}
        <div className="section">
          <h3 className="section-title">{currentTexts.whatNext}</h3>
          <div className="next-steps-card">
            {currentTexts.nextSteps.map((step, index) => (
              <div key={index} className="step-item">
                <span className="step-number">{index + 1}</span>
                <span className="step-text">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="section">
          <div className="action-buttons">
            <button 
              className="action-btn primary"
              onClick={handleTrackBooking}
            >
              <span className="btn-icon">📍</span>
              {currentTexts.trackBooking}
            </button>
            
            <div className="secondary-actions">
              <button 
                className="action-btn secondary"
                onClick={handleReschedule}
              >
                <span className="btn-icon">📅</span>
                {currentTexts.reschedule}
              </button>
              <button 
                className="action-btn secondary danger"
                onClick={handleCancelBooking}
              >
                <span className="btn-icon">❌</span>
                {currentTexts.cancelBooking}
              </button>
            </div>
          </div>
        </div>

        {/* Help & Support */}
        <div className="section">
          <h3 className="section-title">{currentTexts.helpSupport}</h3>
          <div className="support-options">
            <button className="support-btn">
              <span className="support-icon">📞</span>
              <span className="support-text">{currentTexts.callSupport}</span>
            </button>
            <button className="support-btn">
              <span className="support-icon">💬</span>
              <span className="support-text">{currentTexts.chatSupport}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bottom-section">
        <button 
          className="bottom-btn secondary"
          onClick={handleViewAllBookings}
        >
          {currentTexts.viewAllBookings}
        </button>
        <button 
          className="bottom-btn primary"
          onClick={handleBookAnother}
        >
          {currentTexts.bookAnother}
        </button>
      </div>
    </div>
  )
}

export default BookingConfirmationScreen