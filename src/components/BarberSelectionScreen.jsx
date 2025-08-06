import { useState } from 'react';
import './BarberSelectionScreen.css';

const BarberSelectionScreen = ({ selectedLanguage, serviceData, onNavigate, onBack }) => {
  const [selectedBarber, setSelectedBarber] = useState(null);

  const bookingData = serviceData;
  const salon = bookingData?.salon;

  // Mock barber data for the salon
  const barbers = [
    {
      id: 'any-available',
      name: 'Any Available Barber',
      isAnyAvailable: true,
      speciality: 'Quick & Flexible Booking',
      rating: 4.7,
      experience: 'Mixed Experience',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      availability: 'Available',
      nextSlot: 'Next available slot',
      description: 'Get matched with any available barber based on your service requirements',
      reviews: 'Based on salon average',
      discount: '10% faster booking'
    },
    {
      id: 1,
      name: 'Rahul Kumar',
      speciality: 'Classic Cuts & Traditional Styling',
      rating: 4.9,
      experience: '8+ years',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
      availability: 'Available',
      nextSlot: '2:30 PM today',
      description: 'Expert in classic haircuts, traditional shaves, and beard styling. Known for attention to detail.',
      reviews: 156,
      specialServices: ['Classic Cuts', 'Traditional Shave', 'Beard Styling'],
      languages: ['Hindi', 'English']
    },
    {
      id: 2,
      name: 'Amit Singh',
      speciality: 'Modern Cuts & Hair Styling',
      rating: 4.8,
      experience: '6+ years',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
      availability: 'Available',
      nextSlot: '3:15 PM today',
      description: 'Specialist in modern haircuts, trendy styles, and contemporary grooming techniques.',
      reviews: 124,
      specialServices: ['Modern Cuts', 'Hair Styling', 'Treatments'],
      languages: ['Hindi', 'English', 'Punjabi']
    },
    {
      id: 3,
      name: 'Vikash Sharma',
      speciality: 'Premium Services & Spa',
      rating: 4.7,
      experience: '10+ years',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=80&h=80&fit=crop&crop=face',
      availability: 'Busy',
      nextSlot: '5:00 PM today',
      description: 'Senior barber specializing in premium cuts, luxury treatments, and spa services.',
      reviews: 203,
      specialServices: ['Premium Cuts', 'Face Treatments', 'Head Massage'],
      languages: ['Hindi', 'English']
    },
    {
      id: 4,
      name: 'Suresh Gupta',
      speciality: 'Quick Service & Basic Cuts',
      rating: 4.5,
      experience: '5+ years',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      availability: 'Available',
      nextSlot: '2:45 PM today',
      description: 'Fast and efficient service for basic cuts, trims, and quick grooming needs.',
      reviews: 87,
      specialServices: ['Quick Cuts', 'Basic Trim', 'Express Service'],
      languages: ['Hindi']
    }
  ];

  const handleBarberSelect = (barber) => {
    setSelectedBarber(barber);
  };

  const handleProceedToDateTime = () => {
    if (!selectedBarber) {
      alert('Please select a barber to continue.');
      return;
    }

    const updatedBookingData = {
      ...bookingData,
      selectedBarber
    };

    onNavigate('dateTimeSelection', updatedBookingData);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}>
        ⭐
      </span>
    ));
  };

  const renderBarberCard = (barber) => {
    const isSelected = selectedBarber?.id === barber.id;
    const isAvailable = barber.availability === 'Available';

    return (
      <div 
        key={barber.id}
        className={`barber-card ${isSelected ? 'selected' : ''} ${!isAvailable ? 'busy' : ''}`}
        onClick={() => handleBarberSelect(barber)}
      >
        <div className="barber-avatar-section">
          <div className="barber-avatar">
            <img src={barber.avatar} alt={barber.name} />
            <div className={`availability-indicator ${isAvailable ? 'available' : 'busy'}`}>
              <span className="availability-dot"></span>
            </div>
            {barber.isAnyAvailable && (
              <div className="any-available-badge">
                <span className="shuffle-icon">🔀</span>
              </div>
            )}
          </div>
          
          {isSelected && (
            <div className="selection-indicator">
              <span className="checkmark">✓</span>
            </div>
          )}
        </div>

        <div className="barber-info">
          <div className="barber-header">
            <h3 className="barber-name">{barber.name}</h3>
            {barber.discount && (
              <span className="discount-badge">{barber.discount}</span>
            )}
          </div>

          <div className="barber-speciality">
            <span className="speciality-icon">✨</span>
            <span>{barber.speciality}</span>
          </div>

          <div className="barber-rating">
            <div className="rating-stars">
              {renderStars(barber.rating)}
            </div>
            <span className="rating-score">{barber.rating}</span>
            <span className="rating-reviews">
              {barber.isAnyAvailable ? barber.reviews : `(${barber.reviews} reviews)`}
            </span>
          </div>

          <div className="barber-experience">
            <span className="experience-icon">🎯</span>
            <span>{barber.experience}</span>
          </div>

          <p className="barber-description">{barber.description}</p>

          {barber.specialServices && (
            <div className="special-services">
              <div className="services-label">Specializes in:</div>
              <div className="services-tags">
                {barber.specialServices.map((service, index) => (
                  <span key={index} className="service-tag">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          )}

          {barber.languages && (
            <div className="languages">
              <span className="language-icon">💬</span>
              <span className="language-text">
                Speaks: {barber.languages.join(', ')}
              </span>
            </div>
          )}

          <div className="barber-availability">
            <div className="availability-status">
              <span className={`status-text ${isAvailable ? 'available' : 'busy'}`}>
                {barber.availability}
              </span>
              <span className="next-slot">{barber.nextSlot}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!bookingData || !salon) {
    return (
      <div className="barber-selection-screen">
        <div className="error-state">
          <h2>Booking Information Missing</h2>
          <p>Please go back and select your services first.</p>
          <button onClick={onBack} className="back-button">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="barber-selection-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <div className="header-info">
          <h1>Choose Your Barber</h1>
          <p className="salon-name">{salon.name}</p>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="booking-summary">
        <div className="summary-header">
          <h3>Your Booking Summary</h3>
        </div>
        <div className="summary-details">
          <div className="services-count">
            <span className="count-number">{bookingData.selectedServices.length}</span>
            <span className="count-label">Services</span>
          </div>
          <div className="total-duration">
            <span className="duration-number">{Math.floor(bookingData.totalDuration / 60) > 0 ? `${Math.floor(bookingData.totalDuration / 60)}h ` : ''}{bookingData.totalDuration % 60}m</span>
            <span className="duration-label">Duration</span>
          </div>
          <div className="total-price">
            <span className="price-number">₹{bookingData.totalPrice}</span>
            <span className="price-label">Total</span>
          </div>
        </div>
        <div className="selected-services">
          {bookingData.selectedServices.map((service, index) => (
            <span key={service.uniqueId} className="service-pill">
              {service.name}
            </span>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="selection-instructions">
        <h2>Select Your Preferred Barber</h2>
        <p>Choose from our experienced barbers or let us assign the next available one</p>
      </div>

      {/* Barber List */}
      <div className="barbers-content">
        <div className="barbers-list">
          {barbers.map(barber => renderBarberCard(barber))}
        </div>
      </div>

      {/* Selection Info */}
      {selectedBarber && (
        <div className="selection-info">
          <div className="selected-barber-summary">
            <img src={selectedBarber.avatar} alt={selectedBarber.name} className="selected-avatar" />
            <div className="selected-details">
              <h4>{selectedBarber.name}</h4>
              <p>{selectedBarber.speciality}</p>
              <span className="next-appointment">Next: {selectedBarber.nextSlot}</span>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="bottom-cta">
        <div className="selection-status">
          {selectedBarber ? (
            <div className="selected-status">
              <span className="selected-icon">✓</span>
              <span className="selected-text">
                {selectedBarber.isAnyAvailable ? 'Flexible booking selected' : `${selectedBarber.name} selected`}
              </span>
            </div>
          ) : (
            <span className="no-selection">Select a barber to continue</span>
          )}
        </div>

        <button 
          className={`proceed-btn ${!selectedBarber ? 'disabled' : ''}`}
          onClick={handleProceedToDateTime}
          disabled={!selectedBarber}
        >
          {!selectedBarber ? 'Select Barber' : 'Choose Date & Time'}
        </button>
      </div>
    </div>
  );
};

export default BarberSelectionScreen;