import './BookingSummaryScreen.css'

const BookingSummaryScreen = ({ selectedLanguage, bookingData, onNavigate, onBack }) => {
  const texts = {
    english: {
      title: "Booking Summary",
      serviceDetails: "Service Details",
      professionalInfo: "Your Professional",
      dateTimeAddress: "Date, Time & Address",
      pricing: "Pricing",
      specialInstructions: "Special Instructions",
      confirmBooking: "Confirm Booking",
      duration: "Duration",
      minutes: "min",
      date: "Date",
      time: "Time",
      address: "Address",
      servicePrice: "Service Price",
      addOns: "Add-ons",
      total: "Total Amount",
      paymentMethod: "Payment Method",
      cashOnDelivery: "Cash on Delivery",
      arriving: "Arriving in",
      experience: "years experience",
      rating: "Rating",
      services: "Services",
      edit: "Edit"
    },
    hindi: {
      title: "बुकिंग सारांश",
      serviceDetails: "सेवा विवरण",
      professionalInfo: "आपके पेशेवर",
      dateTimeAddress: "दिनांक, समय और पता",
      pricing: "मूल्य निर्धारण",
      specialInstructions: "विशेष निर्देश",
      confirmBooking: "बुकिंग पुष्टि करें",
      duration: "अवधि",
      minutes: "मिनट",
      date: "दिनांक",
      time: "समय",
      address: "पता",
      servicePrice: "सेवा मूल्य",
      addOns: "अतिरिक्त सेवाएं",
      total: "कुल राशि",
      paymentMethod: "भुगतान विधि",
      cashOnDelivery: "डिलीवरी पर भुगतान",
      arriving: "पहुंचने में",
      experience: "साल का अनुभव",
      rating: "रेटिंग",
      services: "सेवाएं",
      edit: "संपादित करें"
    }
  }

  const currentTexts = texts[selectedLanguage] || texts.english

  // Mock professional data
  const professional = {
    id: 'prof_001',
    name: 'Rajesh Kumar',
    avatar: '👨‍💼',
    rating: 4.8,
    experience: 5,
    totalServices: 1200,
    specialties: ['Haircut', 'Beard Styling', 'Facial'],
    arrivalTime: '30-45'
  }

  const service = bookingData.service
  const addOns = bookingData.addOns || []
  const address = bookingData.address
  const date = bookingData.date
  const time = bookingData.time
  const specialInstructions = bookingData.specialInstructions

  const calculateSubtotal = () => {
    const servicePrice = service.price
    const addOnsPrice = addOns.reduce((sum, addOn) => sum + addOn.price, 0)
    return servicePrice + addOnsPrice
  }

  const calculateTotal = () => {
    return calculateSubtotal() // No additional charges for now
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>)
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>)
    }
    
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>)
    }
    
    return stars
  }

  const handleConfirmBooking = () => {
    const finalBookingData = {
      ...bookingData,
      professional: professional,
      bookingId: `BK${Date.now()}`,
      totalAmount: calculateTotal(),
      paymentMethod: 'cod'
    }

    onNavigate('paymentSelection', finalBookingData)
  }

  return (
    <div className="booking-summary-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1 className="title">{currentTexts.title}</h1>
        <div></div>
      </div>

      <div className="content">
        {/* Service Details */}
        <div className="summary-section">
          <div className="section-header">
            <h3 className="section-title">{currentTexts.serviceDetails}</h3>
            <button className="edit-btn">{currentTexts.edit}</button>
          </div>
          
          <div className="service-card">
            <div className="service-image">
              <span className="service-emoji">{service.image}</span>
            </div>
            <div className="service-info">
              <h4 className="service-name">{service.name}</h4>
              <p className="service-description">{service.description}</p>
              <div className="service-meta">
                <span className="duration-info">
                  ⏱️ {bookingData.totalDuration} {currentTexts.minutes}
                </span>
                <div className="rating-info">
                  <div className="stars">{renderStars(service.rating)}</div>
                  <span className="rating-number">{service.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Add-ons */}
          {addOns.length > 0 && (
            <div className="addons-summary">
              <h5 className="addons-title">{currentTexts.addOns}:</h5>
              {addOns.map((addOn) => (
                <div key={addOn.id} className="addon-item">
                  <span className="addon-name">+ {addOn.name}</span>
                  <span className="addon-price">₹{addOn.price}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Professional Info */}
        <div className="summary-section">
          <h3 className="section-title">{currentTexts.professionalInfo}</h3>
          
          <div className="professional-card">
            <div className="professional-avatar">
              <span className="avatar-emoji">{professional.avatar}</span>
            </div>
            <div className="professional-info">
              <h4 className="professional-name">{professional.name}</h4>
              <div className="professional-stats">
                <div className="stat-item">
                  <div className="stars">{renderStars(professional.rating)}</div>
                  <span className="stat-text">{professional.rating} {currentTexts.rating}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">🎯</span>
                  <span className="stat-text">{professional.experience} {currentTexts.experience}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">✂️</span>
                  <span className="stat-text">{professional.totalServices}+ {currentTexts.services}</span>
                </div>
              </div>
              <div className="arrival-info">
                <span className="arrival-icon">🚗</span>
                <span className="arrival-text">{currentTexts.arriving} {professional.arrivalTime} min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Date, Time & Address */}
        <div className="summary-section">
          <div className="section-header">
            <h3 className="section-title">{currentTexts.dateTimeAddress}</h3>
            <button className="edit-btn">{currentTexts.edit}</button>
          </div>
          
          <div className="datetime-address-card">
            <div className="datetime-info">
              <div className="datetime-item">
                <span className="datetime-icon">📅</span>
                <div className="datetime-details">
                  <span className="datetime-label">{currentTexts.date}</span>
                  <span className="datetime-value">{formatDate(date)}</span>
                </div>
              </div>
              <div className="datetime-item">
                <span className="datetime-icon">⏰</span>
                <div className="datetime-details">
                  <span className="datetime-label">{currentTexts.time}</span>
                  <span className="datetime-value">{time}</span>
                </div>
              </div>
            </div>
            
            <div className="address-info">
              <div className="address-header">
                <span className="address-icon">
                  {address.type === 'home' && '🏠'}
                  {address.type === 'work' && '🏢'}
                  {address.type === 'current' && '📍'}
                  {address.type === 'other' && '📍'}
                </span>
                <span className="address-title">{address.title}</span>
              </div>
              <div className="address-details">
                <p className="address-line">{address.address}</p>
                <p className="address-line">{address.area} - {address.pincode}</p>
                {address.landmark && (
                  <p className="address-landmark">Near {address.landmark}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Special Instructions */}
        {specialInstructions && (
          <div className="summary-section">
            <h3 className="section-title">{currentTexts.specialInstructions}</h3>
            <div className="instructions-card">
              <p className="instructions-text">{specialInstructions}</p>
            </div>
          </div>
        )}

        {/* Pricing */}
        <div className="summary-section">
          <h3 className="section-title">{currentTexts.pricing}</h3>
          
          <div className="pricing-card">
            <div className="pricing-item">
              <span className="pricing-label">{currentTexts.servicePrice}</span>
              <span className="pricing-value">₹{service.price}</span>
            </div>
            
            {addOns.map((addOn) => (
              <div key={addOn.id} className="pricing-item addon">
                <span className="pricing-label">{addOn.name}</span>
                <span className="pricing-value">₹{addOn.price}</span>
              </div>
            ))}
            
            <div className="pricing-divider"></div>
            
            <div className="pricing-item total">
              <span className="pricing-label">{currentTexts.total}</span>
              <span className="pricing-value">₹{calculateTotal()}</span>
            </div>
            
            <div className="payment-method">
              <span className="payment-icon">💵</span>
              <span className="payment-text">{currentTexts.cashOnDelivery}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="bottom-section">
        <div className="total-summary">
          <span className="total-label">{currentTexts.total}</span>
          <span className="total-amount">₹{calculateTotal()}</span>
        </div>
        <button className="confirm-btn" onClick={handleConfirmBooking}>
          {currentTexts.confirmBooking}
        </button>
      </div>
    </div>
  )
}

export default BookingSummaryScreen