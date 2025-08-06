import { useState } from 'react';
import './SalonProfileScreen.css';

const SalonProfileScreen = ({
  selectedLanguage,
  serviceData,
  onNavigate,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState('services');
  const [showAllReviews, setShowAllReviews] = useState(false);

  const salon = serviceData?.salon;

  // Extended salon data with full profile information
  const salonProfile = {
    ...salon,
    description:
      "Premium men's grooming destination offering exceptional haircuts, beard styling, and grooming services. Our experienced barbers use the finest products and techniques to deliver the perfect look.",
    phone: '+91 98765 43210',
    email: 'contact@elitemensalon.com',
    website: 'www.elitemensalon.com',
    coordinates: { lat: 28.4089, lng: 77.3178 },
    gallery: [
      salon?.image,
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1567313711055-6cfa8cfdbb5e?w=400&h=300&fit=crop',
    ],
    detailedServices: [
      {
        id: 1,
        category: 'Haircuts',
        items: [
          {
            name: 'Classic Cut',
            price: 300,
            duration: '30 min',
            description: 'Traditional scissors cut',
          },
          {
            name: 'Modern Style Cut',
            price: 500,
            duration: '45 min',
            description: 'Contemporary styling with clipper work',
          },
          {
            name: 'Premium Cut & Style',
            price: 800,
            duration: '60 min',
            description: 'Complete cut with washing and styling',
          },
        ],
      },
      {
        id: 2,
        category: 'Beard & Mustache',
        items: [
          {
            name: 'Beard Trim',
            price: 200,
            duration: '20 min',
            description: 'Professional beard shaping',
          },
          {
            name: 'Full Shave',
            price: 250,
            duration: '25 min',
            description: 'Hot towel traditional shave',
          },
          {
            name: 'Beard Style & Shape',
            price: 400,
            duration: '35 min',
            description: 'Complete beard makeover',
          },
        ],
      },
      {
        id: 3,
        category: 'Treatments',
        items: [
          {
            name: 'Head Massage',
            price: 300,
            duration: '30 min',
            description: 'Relaxing scalp massage with oils',
          },
          {
            name: 'Face Clean Up',
            price: 600,
            duration: '45 min',
            description: 'Deep cleansing facial treatment',
          },
          {
            name: 'Hair Spa',
            price: 800,
            duration: '60 min',
            description: 'Complete hair treatment and conditioning',
          },
        ],
      },
    ],
    workingHours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 10:00 PM',
      saturday: '9:00 AM - 10:00 PM',
      sunday: '9:00 AM - 9:00 PM',
    },
    amenities: [
      'Free WiFi',
      'AC',
      'Parking',
      'Card Payment',
      'Sanitized Tools',
      'Premium Products',
    ],
    reviews: [
      {
        id: 1,
        name: 'Rahul Sharma',
        rating: 5,
        date: '2 days ago',
        comment:
          'Excellent service! The barber was very skilled and gave me exactly the cut I wanted. Great ambiance too.',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
      },
      {
        id: 2,
        name: 'Amit Kumar',
        rating: 4,
        date: '1 week ago',
        comment:
          'Good haircut and reasonable prices. Staff is friendly and professional. Will definitely come back.',
        avatar:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
      },
      {
        id: 3,
        name: 'Vikash Singh',
        rating: 5,
        date: '2 weeks ago',
        comment:
          'Best salon in the area! Clean, hygienic, and the barbers are experts. Highly recommended.',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face',
      },
      {
        id: 4,
        name: 'Suresh Gupta',
        rating: 4,
        date: '3 weeks ago',
        comment:
          'Great experience overall. The head massage was very relaxing. Good value for money.',
        avatar:
          'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=50&h=50&fit=crop&crop=face',
      },
    ],
  };

  const handleBookAppointment = () => {
    onNavigate('serviceSelection', { salon: salonProfile });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}
      >
        ⭐
      </span>
    ));
  };

  const renderServices = () => (
    <div className="services-section">
      {salonProfile.detailedServices.map((category) => (
        <div key={category.id} className="service-category">
          <h3 className="category-title">{category.category}</h3>
          <div className="service-items">
            {category.items.map((service, index) => (
              <div key={index} className="service-item">
                <div className="service-main">
                  <div className="service-info">
                    <h4 className="service-name">{service.name}</h4>
                    <p className="service-description">{service.description}</p>
                    <div className="service-meta">
                      <span className="service-duration">
                        🕐 {service.duration}
                      </span>
                    </div>
                  </div>
                  <div className="service-price">₹{service.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderReviews = () => (
    <div className="reviews-section">
      <div className="reviews-header">
        <div className="rating-summary">
          <div className="overall-rating">
            <span className="rating-number">{salonProfile.rating}</span>
            <div className="rating-stars">
              {renderStars(salonProfile.rating)}
            </div>
          </div>
          <div className="rating-info">
            <p className="rating-text">
              Based on {salonProfile.reviews.length} reviews
            </p>
            <div className="rating-bars">
              <div className="rating-bar">
                <span>5★</span>
                <div className="bar">
                  <div className="fill" style={{ width: '75%' }}></div>
                </div>
                <span>75%</span>
              </div>
              <div className="rating-bar">
                <span>4★</span>
                <div className="bar">
                  <div className="fill" style={{ width: '20%' }}></div>
                </div>
                <span>20%</span>
              </div>
              <div className="rating-bar">
                <span>3★</span>
                <div className="bar">
                  <div className="fill" style={{ width: '3%' }}></div>
                </div>
                <span>3%</span>
              </div>
              <div className="rating-bar">
                <span>2★</span>
                <div className="bar">
                  <div className="fill" style={{ width: '1%' }}></div>
                </div>
                <span>1%</span>
              </div>
              <div className="rating-bar">
                <span>1★</span>
                <div className="bar">
                  <div className="fill" style={{ width: '1%' }}></div>
                </div>
                <span>1%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="individual-reviews">
        {salonProfile.reviews
          .slice(0, showAllReviews ? salonProfile.reviews.length : 3)
          .map((review) => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="reviewer-avatar"
                />
                <div className="reviewer-info">
                  <h4 className="reviewer-name">{review.name}</h4>
                  <div className="review-meta">
                    <div className="review-rating">
                      {renderStars(review.rating)}
                    </div>
                    <span className="review-date">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="review-comment">{review.comment}</p>
            </div>
          ))}

        {salonProfile.reviews.length > 3 && (
          <button
            className="show-more-reviews"
            onClick={() => setShowAllReviews(!showAllReviews)}
          >
            {showAllReviews
              ? 'Show Less Reviews'
              : `Show All ${salonProfile.reviews.length} Reviews`}
          </button>
        )}
      </div>
    </div>
  );

  const renderInfo = () => (
    <div className="info-section">
      <div className="info-group">
        <h3>Contact Information</h3>
        <div className="info-item">
          <span className="info-icon">📞</span>
          <div className="info-content">
            <span className="info-label">Phone</span>
            <span className="info-value">{salonProfile.phone}</span>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">✉️</span>
          <div className="info-content">
            <span className="info-label">Email</span>
            <span className="info-value">{salonProfile.email}</span>
          </div>
        </div>
        <div className="info-item">
          <span className="info-icon">🌐</span>
          <div className="info-content">
            <span className="info-label">Website</span>
            <span className="info-value">{salonProfile.website}</span>
          </div>
        </div>
      </div>

      <div className="info-group">
        <h3>Working Hours</h3>
        {Object.entries(salonProfile.workingHours).map(([day, hours]) => (
          <div key={day} className="hours-item">
            <span className="day-name">
              {day.charAt(0).toUpperCase() + day.slice(1)}
            </span>
            <span className="day-hours">{hours}</span>
          </div>
        ))}
      </div>

      <div className="info-group">
        <h3>Amenities</h3>
        <div className="amenities-grid">
          {salonProfile.amenities.map((amenity, index) => (
            <div key={index} className="amenity-item">
              <span className="amenity-icon">✓</span>
              <span className="amenity-name">{amenity}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (!salon) {
    return (
      <div className="salon-profile-screen">
        <div className="error-state">
          <h2>Salon Not Found</h2>
          <p>Please go back and select a salon.</p>
          <button onClick={onBack} className="back-button">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="salon-profile-screen">
      {/* Header with back button */}
      <div className="profile-header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1>Salon Details</h1>
        <div className="header-actions">
          <button className="share-btn">📤</button>
          <button className="favorite-btn">❤️</button>
        </div>
      </div>

      {/* Salon Hero Section */}
      <div className="salon-hero">
        <div className="salon-gallery">
          <img
            src={salonProfile.gallery[0]}
            alt={salonProfile.name}
            className="main-image"
          />
          <div className="gallery-thumbnails">
            {salonProfile.gallery.slice(1, 4).map((image, index) => (
              <img key={index} src={image} alt={`Gallery ${index + 1}`} />
            ))}
            <div className="more-photos">
              +{salonProfile.gallery.length - 4}
            </div>
          </div>
        </div>

        <div className="salon-basic-info">
          <div className="salon-title-section">
            <h1 className="salon-name">{salonProfile.name}</h1>
            <div className="salon-rating">
              <div className="rating-stars">
                {renderStars(salonProfile.rating)}
              </div>
              <span className="rating-text">
                {salonProfile.rating} ({salonProfile.reviews.length} reviews)
              </span>
            </div>
          </div>

          <div className="salon-location-info">
            <div className="location-details">
              <span className="location-icon">📍</span>
              <div className="location-text">
                <span className="address">{salonProfile.address}</span>
                <span className="distance">{salonProfile.distance} away</span>
              </div>
            </div>
            <button className="directions-btn">🗺️ Directions</button>
          </div>

          <div className="salon-status">
            <div
              className={`status-indicator ${
                salonProfile.openNow ? 'open' : 'closed'
              }`}
            >
              <span className="status-dot"></span>
              <span className="status-text">
                {salonProfile.openNow ? 'Open Now' : 'Closed'}
              </span>
            </div>
            <span className="next-slot">
              Next slot: {salonProfile.nextSlot}
            </span>
          </div>

          <p className="salon-description">{salonProfile.description}</p>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="map-placeholder">
          <div className="map-overlay">
            <div className="map-info">
              <span className="map-icon">🗺️</span>
              <div className="map-details">
                <h3>Location</h3>
                <p>{salonProfile.address}</p>
                <p>{salonProfile.distance} from your location</p>
              </div>
            </div>
            <button className="full-map-btn">View Full Map</button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => setActiveTab('services')}
        >
          Services
        </button>
        <button
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
        <button
          className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Info
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'services' && renderServices()}
        {activeTab === 'reviews' && renderReviews()}
        {activeTab === 'info' && renderInfo()}
      </div>

      {/* Fixed Bottom CTA */}
      <div className="bottom-cta">
        <div className="price-info">
          <span className="price-label">Starting from</span>
          <span className="price-range">{salonProfile.priceRange}</span>
        </div>
        <button
          className="book-appointment-btn"
          onClick={handleBookAppointment}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default SalonProfileScreen;
