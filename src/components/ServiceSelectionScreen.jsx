import { useState, useEffect } from 'react';
import './ServiceSelectionScreen.css';

const ServiceSelectionScreen = ({ selectedLanguage, serviceData, onNavigate, onBack }) => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);

  const salon = serviceData?.salon;

  // Calculate totals whenever selectedServices changes
  useEffect(() => {
    const price = selectedServices.reduce((sum, service) => sum + service.price, 0);
    const duration = selectedServices.reduce((sum, service) => sum + service.durationMinutes, 0);
    
    setTotalPrice(price);
    setTotalDuration(duration);
  }, [selectedServices]);

  const handleServiceToggle = (categoryId, serviceIndex) => {
    const category = salon.detailedServices.find(cat => cat.id === categoryId);
    const service = category.items[serviceIndex];
    
    // Create a unique service object with category info
    const serviceWithCategory = {
      ...service,
      categoryId,
      categoryName: category.category,
      serviceIndex,
      durationMinutes: parseInt(service.duration.split(' ')[0]), // Convert "30 min" to 30
      uniqueId: `${categoryId}-${serviceIndex}` // For easy identification
    };

    const isSelected = selectedServices.some(s => s.uniqueId === serviceWithCategory.uniqueId);
    
    if (isSelected) {
      // Remove service
      setSelectedServices(prev => prev.filter(s => s.uniqueId !== serviceWithCategory.uniqueId));
    } else {
      // Add service
      setSelectedServices(prev => [...prev, serviceWithCategory]);
    }
  };

  const isServiceSelected = (categoryId, serviceIndex) => {
    const uniqueId = `${categoryId}-${serviceIndex}`;
    return selectedServices.some(s => s.uniqueId === uniqueId);
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes} min`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      if (remainingMinutes === 0) {
        return `${hours}h`;
      } else {
        return `${hours}h ${remainingMinutes}m`;
      }
    }
  };

  const handleProceedToBarberSelection = () => {
    if (selectedServices.length === 0) {
      alert('Please select at least one service to continue.');
      return;
    }

    const bookingData = {
      salon,
      selectedServices,
      totalPrice,
      totalDuration
    };

    onNavigate('barberSelection', bookingData);
  };

  const renderServiceCategory = (category) => (
    <div key={category.id} className="service-category">
      <div className="category-header">
        <h3 className="category-title">{category.category}</h3>
        <span className="category-count">{category.items.length} services</span>
      </div>
      
      <div className="service-items">
        {category.items.map((service, index) => {
          const isSelected = isServiceSelected(category.id, index);
          
          return (
            <div 
              key={index}
              className={`service-item ${isSelected ? 'selected' : ''}`}
              onClick={() => handleServiceToggle(category.id, index)}
            >
              <div className="service-checkbox">
                <div className={`checkbox ${isSelected ? 'checked' : ''}`}>
                  {isSelected && <span className="checkmark">✓</span>}
                </div>
              </div>
              
              <div className="service-content">
                <div className="service-main">
                  <div className="service-info">
                    <h4 className="service-name">{service.name}</h4>
                    <p className="service-description">{service.description}</p>
                  </div>
                  <div className="service-price">₹{service.price}</div>
                </div>
                
                <div className="service-meta">
                  <div className="service-duration">
                    <span className="duration-icon">🕐</span>
                    <span>{service.duration}</span>
                  </div>
                  {isSelected && (
                    <div className="selected-indicator">
                      <span className="selected-text">Added</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (!salon) {
    return (
      <div className="service-selection-screen">
        <div className="error-state">
          <h2>Salon Information Missing</h2>
          <p>Please go back and select a salon first.</p>
          <button onClick={onBack} className="back-button">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="service-selection-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <div className="header-info">
          <h1>Select Services</h1>
          <p className="salon-name">{salon.name}</p>
        </div>
      </div>

      {/* Selected Services Summary (when services are selected) */}
      {selectedServices.length > 0 && (
        <div className="selected-summary">
          <div className="summary-header">
            <h3>Selected Services ({selectedServices.length})</h3>
            <button 
              className="clear-all-btn"
              onClick={() => setSelectedServices([])}
            >
              Clear All
            </button>
          </div>
          
          <div className="selected-services-list">
            {selectedServices.map((service) => (
              <div key={service.uniqueId} className="selected-service-item">
                <div className="selected-service-info">
                  <span className="selected-service-name">{service.name}</span>
                  <span className="selected-service-category">{service.categoryName}</span>
                </div>
                <div className="selected-service-details">
                  <span className="selected-service-duration">{service.duration}</span>
                  <span className="selected-service-price">₹{service.price}</span>
                  <button 
                    className="remove-service-btn"
                    onClick={() => handleServiceToggle(service.categoryId, service.serviceIndex)}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Service Categories */}
      <div className="services-content">
        <div className="selection-instructions">
          <h2>Choose Your Services</h2>
          <p>Select one or more services you'd like to book at {salon.name}</p>
        </div>

        <div className="service-categories">
          {salon.detailedServices.map(category => renderServiceCategory(category))}
        </div>
      </div>

      {/* Popular Combinations (Optional) */}
      <div className="popular-combinations">
        <h3>Popular Combinations</h3>
        <div className="combination-cards">
          <div className="combination-card" onClick={() => {
            // Add Classic Cut + Beard Trim
            const classicCut = salon.detailedServices[0].items[0]; // Classic Cut
            const beardTrim = salon.detailedServices[1].items[0]; // Beard Trim
            
            const services = [
              { ...classicCut, categoryId: 1, categoryName: 'Haircuts', serviceIndex: 0, durationMinutes: 30, uniqueId: '1-0' },
              { ...beardTrim, categoryId: 2, categoryName: 'Beard & Mustache', serviceIndex: 0, durationMinutes: 20, uniqueId: '2-0' }
            ];
            
            setSelectedServices(services);
          }}>
            <h4>Classic Combo</h4>
            <p>Haircut + Beard Trim</p>
            <div className="combo-details">
              <span className="combo-duration">🕐 50 min</span>
              <span className="combo-price">₹500</span>
            </div>
          </div>

          <div className="combination-card" onClick={() => {
            // Add Premium Cut + Face Clean Up
            const premiumCut = salon.detailedServices[0].items[2]; // Premium Cut
            const faceCleanUp = salon.detailedServices[2].items[1]; // Face Clean Up
            
            const services = [
              { ...premiumCut, categoryId: 1, categoryName: 'Haircuts', serviceIndex: 2, durationMinutes: 60, uniqueId: '1-2' },
              { ...faceCleanUp, categoryId: 3, categoryName: 'Treatments', serviceIndex: 1, durationMinutes: 45, uniqueId: '3-1' }
            ];
            
            setSelectedServices(services);
          }}>
            <h4>Premium Package</h4>
            <p>Premium Cut + Face Treatment</p>
            <div className="combo-details">
              <span className="combo-duration">🕐 1h 45m</span>
              <span className="combo-price">₹1400</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Summary & CTA */}
      <div className="bottom-summary">
        <div className="summary-details">
          <div className="summary-row">
            <span className="summary-label">Services Selected:</span>
            <span className="summary-value">{selectedServices.length}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Total Duration:</span>
            <span className="summary-value">{formatDuration(totalDuration)}</span>
          </div>
          <div className="summary-row total-row">
            <span className="summary-label">Total Amount:</span>
            <span className="summary-value total-price">₹{totalPrice}</span>
          </div>
        </div>

        <button 
          className={`proceed-btn ${selectedServices.length === 0 ? 'disabled' : ''}`}
          onClick={handleProceedToBarberSelection}
          disabled={selectedServices.length === 0}
        >
          {selectedServices.length === 0 ? 'Select Services' : 'Choose Barber'}
        </button>
      </div>
    </div>
  );
};

export default ServiceSelectionScreen;