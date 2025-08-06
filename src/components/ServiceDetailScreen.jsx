import { useState } from 'react';
import './ServiceDetailScreen.css';

const ServiceDetailScreen = ({
  selectedLanguage,
  serviceData,
  onNavigate,
  onBack,
}) => {
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  const texts = {
    english: {
      duration: 'Duration',
      minutes: 'min',
      rating: 'Rating',
      reviews: 'reviews',
      addOns: 'Add-ons (Optional)',
      selectDate: 'Select Date',
      selectTime: 'Select Time Slot',
      totalAmount: 'Total Amount',
      bookNow: 'Book Now',
      serviceIncludes: 'Service Includes',
      availableSlots: 'Available Time Slots',
      today: 'Today',
      tomorrow: 'Tomorrow',
      selectDateFirst: 'Please select a date first',
      selectTimeFirst: 'Please select a time slot',
      bookingSuccess: 'Booking Confirmed!',
      whatToExpect: 'What to Expect',
    },
    hindi: {
      duration: 'अवधि',
      minutes: 'मिनट',
      rating: 'रेटिंग',
      reviews: 'समीक्षा',
      addOns: 'अतिरिक्त सेवाएं (वैकल्पिक)',
      selectDate: 'दिनांक चुनें',
      selectTime: 'समय चुनें',
      totalAmount: 'कुल राशि',
      bookNow: 'बुक करें',
      serviceIncludes: 'सेवा में शामिल',
      availableSlots: 'उपलब्ध समय',
      today: 'आज',
      tomorrow: 'कल',
      selectDateFirst: 'कृपया पहले दिनांक चुनें',
      selectTimeFirst: 'कृपया समय चुनें',
      bookingSuccess: 'बुकिंग पुष्टि!',
      whatToExpected: 'क्या अपेक्षा करें',
    },
  };

  const currentTexts = texts[selectedLanguage] || texts.english;

  // Mock add-ons data
  const addOnsData = {
    haircut: [
      {
        id: 'hair-wash',
        name: selectedLanguage === 'hindi' ? 'हेयर वॉश' : 'Hair Wash',
        price: 100,
        duration: 10,
      },
      {
        id: 'hair-oil',
        name:
          selectedLanguage === 'hindi' ? 'हेयर ऑयल मसाज' : 'Hair Oil Massage',
        price: 150,
        duration: 15,
      },
    ],
    beard: [
      {
        id: 'aftershave',
        name:
          selectedLanguage === 'hindi'
            ? 'आफ्टरशेव ट्रीटमेंट'
            : 'Aftershave Treatment',
        price: 50,
        duration: 5,
      },
      {
        id: 'beard-oil',
        name:
          selectedLanguage === 'hindi' ? 'बियर्ड ऑयल' : 'Beard Oil Application',
        price: 80,
        duration: 5,
      },
    ],
    skincare: [
      {
        id: 'face-mask',
        name: selectedLanguage === 'hindi' ? 'फेस मास्क' : 'Premium Face Mask',
        price: 200,
        duration: 15,
      },
      {
        id: 'head-massage',
        name: selectedLanguage === 'hindi' ? 'हेड मसाज' : 'Head Massage',
        price: 150,
        duration: 10,
      },
    ],
    fullPackage: [
      {
        id: 'premium-products',
        name:
          selectedLanguage === 'hindi' ? 'प्रीमियम उत्पाद' : 'Premium Products',
        price: 300,
        duration: 0,
      },
    ],
  };

  // Generate dates for next 7 days
  const generateDates = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const dateStr = date.toISOString().split('T')[0];
      const dayName =
        i === 0
          ? currentTexts.today
          : i === 1
          ? currentTexts.tomorrow
          : date.toLocaleDateString('en', { weekday: 'short' });

      dates.push({
        value: dateStr,
        label: dayName,
        fullDate: date.toLocaleDateString('en', {
          day: 'numeric',
          month: 'short',
        }),
      });
    }

    return dates;
  };

  // Time slots
  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
  ];

  const service = serviceData.service;
  const category = serviceData.category;
  const availableAddOns = addOnsData[category] || [];

  const handleAddOnToggle = (addOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.find((item) => item.id === addOn.id);
      if (exists) {
        return prev.filter((item) => item.id !== addOn.id);
      } else {
        return [...prev, addOn];
      }
    });
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTimeSlot(''); // Reset time when date changes
  };

  const handleTimeSelect = (time) => {
    if (!selectedDate) {
      alert(currentTexts.selectDateFirst);
      return;
    }
    setSelectedTimeSlot(time);
  };

  const calculateTotal = () => {
    const servicePrice = service.price;
    const addOnsPrice = selectedAddOns.reduce(
      (sum, addOn) => sum + addOn.price,
      0
    );
    return servicePrice + addOnsPrice;
  };

  const calculateTotalDuration = () => {
    const serviceDuration = service.duration;
    const addOnsDuration = selectedAddOns.reduce(
      (sum, addOn) => sum + addOn.duration,
      0
    );
    return serviceDuration + addOnsDuration;
  };

  const handleBookNow = () => {
    if (!selectedDate) {
      alert(currentTexts.selectDateFirst);
      return;
    }
    if (!selectedTimeSlot) {
      alert(currentTexts.selectTimeFirst);
      return;
    }

    const bookingData = {
      service: service,
      addOns: selectedAddOns,
      date: selectedDate,
      time: selectedTimeSlot,
      totalAmount: calculateTotal(),
      totalDuration: calculateTotalDuration(),
      serviceType: serviceData.serviceType,
      gender: serviceData.gender,
      category: serviceData.category,
    };

    onNavigate('addressConfirmation', bookingData);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="star filled">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="star half">
          ★
        </span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="star empty">
          ★
        </span>
      );
    }

    return stars;
  };

  const serviceIncludes = {
    'mens-basic-cut': [
      'Consultation',
      'Hair Cut',
      'Hair Wash',
      'Basic Styling',
    ],
    'mens-premium-cut': [
      'Consultation',
      'Premium Hair Cut',
      'Hair Wash',
      'Professional Styling',
      'Hair Serum',
    ],
    'beard-trim': [
      'Beard Assessment',
      'Professional Trimming',
      'Edge Cleanup',
      'Aftershave',
    ],
    'mens-facial': [
      'Deep Cleansing',
      'Exfoliation',
      'Face Mask',
      'Moisturizing',
      'Face Massage',
    ],
    'womens-facial': [
      'Deep Cleansing',
      'Exfoliation',
      'Premium Face Mask',
      'Moisturizing',
      'Face & Neck Massage',
    ],
    default: [
      'Professional Service',
      'Quality Products',
      'Expert Technique',
      'Aftercare Tips',
    ],
  };

  const currentIncludes =
    serviceIncludes[service.id] || serviceIncludes.default;

  return (
    <div className="service-detail-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1 className="title">{service.name}</h1>
        <div></div>
      </div>

      <div className="content">
        {/* Service Hero */}
        <div className="service-hero">
          <div className="service-image-large">
            <span className="service-emoji-large">{service.image}</span>
          </div>

          <div className="service-meta">
            <div className="service-stats">
              <div className="stat-item">
                <span className="stat-icon">⏱️</span>
                <span className="stat-text">
                  {calculateTotalDuration()} {currentTexts.minutes}
                </span>
              </div>

              <div className="stat-item">
                <div className="rating-display">
                  <div className="stars">{renderStars(service.rating)}</div>
                  <span className="rating-text">
                    {service.rating} (150+ {currentTexts.reviews})
                  </span>
                </div>
              </div>
            </div>

            <p className="service-description-full">{service.description}</p>
          </div>
        </div>

        {/* Service Includes */}
        <div className="section">
          <h3 className="section-title">{currentTexts.serviceIncludes}</h3>
          <div className="includes-list">
            {currentIncludes.map((item, index) => (
              <div key={index} className="include-item">
                <span className="include-icon">✓</span>
                <span className="include-text">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        {availableAddOns.length > 0 && (
          <div className="section">
            <h3 className="section-title">{currentTexts.addOns}</h3>
            <div className="addons-list">
              {availableAddOns.map((addOn) => (
                <div
                  key={addOn.id}
                  className={`addon-item ${
                    selectedAddOns.find((item) => item.id === addOn.id)
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() => handleAddOnToggle(addOn)}
                >
                  <div className="addon-info">
                    <span className="addon-name">{addOn.name}</span>
                    <span className="addon-duration">
                      +{addOn.duration} {currentTexts.minutes}
                    </span>
                  </div>
                  <div className="addon-price">+₹{addOn.price}</div>
                  <div className="addon-checkbox">
                    {selectedAddOns.find((item) => item.id === addOn.id)
                      ? '✓'
                      : '○'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Date Selection */}
        <div className="section">
          <h3 className="section-title">{currentTexts.selectDate}</h3>
          <div className="date-selector">
            {generateDates().map((date) => (
              <button
                key={date.value}
                className={`date-btn ${
                  selectedDate === date.value ? 'selected' : ''
                }`}
                onClick={() => handleDateSelect(date.value)}
              >
                <span className="date-day">{date.label}</span>
                <span className="date-full">{date.fullDate}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div className="section">
          <h3 className="section-title">{currentTexts.selectTime}</h3>
          <div className="time-selector">
            {timeSlots.map((time) => (
              <button
                key={time}
                className={`time-btn ${
                  selectedTimeSlot === time ? 'selected' : ''
                } ${!selectedDate ? 'disabled' : ''}`}
                onClick={() => handleTimeSelect(time)}
                disabled={!selectedDate}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Book Section */}
      <div className="book-section">
        <div className="pricing-summary">
          <div className="total-amount">
            <span className="total-label">{currentTexts.totalAmount}</span>
            <div className="price-breakdown">
              {service.originalPrice && (
                <span className="original-price">₹{service.originalPrice}</span>
              )}
              <span className="total-price">₹{calculateTotal()}</span>
            </div>
          </div>
        </div>

        <button className="book-btn" onClick={handleBookNow}>
          {currentTexts.bookNow}
        </button>
      </div>
    </div>
  );
};

export default ServiceDetailScreen;
