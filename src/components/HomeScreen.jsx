import { useState, useEffect } from 'react'
import './HomeScreen.css'

function HomeScreen({ userData, onNavigate }) {
  const [currentLocation, setCurrentLocation] = useState('Getting location...')
  const [searchQuery, setSearchQuery] = useState('')

  // Text content based on selected language
  const content = {
    english: {
      searchPlaceholder: "Search for services...",
      homeServices: "Home Services",
      homeServicesDesc: "Professional grooming at your doorstep",
      visitSalon: "Visit Salon",
      visitSalonDesc: "Book appointments at nearby salons",
      recentlyBooked: "Recently Booked",
      viewAll: "View All",
      noRecentBookings: "No recent bookings",
      promoTitle: "Special Offer!",
      promoDesc: "Get 20% off on your first booking",
      bookNow: "Book Now",
      bottomNav: {
        home: "Home",
        bookings: "Bookings", 
        offers: "Offers",
        profile: "Profile"
      }
    },
    hindi: {
      searchPlaceholder: "सेवाएं खोजें...",
      homeServices: "घर पर सेवा",
      homeServicesDesc: "आपके घर पर पेशेवर ग्रूमिंग",
      visitSalon: "सैलून जाएं",
      visitSalonDesc: "नजदीकी सैलून में अपॉइंटमेंट बुक करें",
      recentlyBooked: "हाल ही में बुक किया गया",
      viewAll: "सभी देखें",
      noRecentBookings: "कोई हाल की बुकिंग नहीं",
      promoTitle: "विशेष ऑफर!",
      promoDesc: "अपनी पहली बुकिंग पर 20% छूट पाएं",
      bookNow: "अभी बुक करें",
      bottomNav: {
        home: "होम",
        bookings: "बुकिंग",
        offers: "ऑफर",
        profile: "प्रोफाइल"
      }
    }
  }

  const text = content[userData?.language] || content.english

  // Mock recent bookings data
  const recentBookings = [
    {
      id: 1,
      service: "Hair Cut + Beard Trim",
      date: "Dec 15, 2024",
      status: "completed",
      rating: 4.8
    },
    {
      id: 2,
      service: "Face Cleanup",
      date: "Dec 10, 2024", 
      status: "completed",
      rating: 4.9
    }
  ]

  // Get user's location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In real app, you'd reverse geocode this
          setCurrentLocation("Faridabad, Haryana")
        },
        (error) => {
          console.log("Location access denied")
          setCurrentLocation("Faridabad, Haryana") // Default location
        }
      )
    }
  }, [])

  const handleServiceSelect = (serviceType) => {
    console.log('Selected service:', serviceType)
    onNavigate('serviceCategories', { serviceType })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery)
      onNavigate('search', { query: searchQuery })
    }
  }

  const handleBottomNavClick = (tab) => {
    console.log('Bottom nav clicked:', tab)
    onNavigate(tab)
  }

  const getProfileInitial = () => {
    const name = userData?.profile?.name || 'User'
    return name.charAt(0).toUpperCase()
  }

  return (
    <div className="home-screen">
      {/* Header */}
      <div className="home-header">
        <div className="location-section">
          <span className="location-icon">📍</span>
          <div className="location-info">
            <span className="location-label">Your location</span>
            <span className="location-text">{currentLocation}</span>
          </div>
        </div>

        <div className="header-actions">
          <div className="search-container">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                className="search-input"
                placeholder={text.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-btn">
                <span className="search-icon">🔍</span>
              </button>
            </form>
          </div>

          <button className="profile-avatar" onClick={() => handleBottomNavClick('profile')}>
            {userData?.profile?.photoUrl ? (
              <img src={userData.profile.photoUrl} alt="Profile" className="avatar-image" />
            ) : (
              <span className="avatar-initial">{getProfileInitial()}</span>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="home-content">
        {/* Service Categories */}
        <div className="service-categories">
          <div 
            className="service-card home-service"
            onClick={() => handleServiceSelect('home')}
          >
            <div className="service-icon">🏠</div>
            <div className="service-info">
              <h3 className="service-title">{text.homeServices}</h3>
              <p className="service-desc">{text.homeServicesDesc}</p>
            </div>
            <div className="service-arrow">→</div>
          </div>

          <div 
            className="service-card salon-service"
            onClick={() => handleServiceSelect('salon')}
          >
            <div className="service-icon">✂️</div>
            <div className="service-info">
              <h3 className="service-title">{text.visitSalon}</h3>
              <p className="service-desc">{text.visitSalonDesc}</p>
            </div>
            <div className="service-arrow">→</div>
          </div>
        </div>

        {/* Promo Banner */}
        <div className="promo-banner">
          <div className="promo-content">
            <div className="promo-icon">🎉</div>
            <div className="promo-text">
              <h3 className="promo-title">{text.promoTitle}</h3>
              <p className="promo-desc">{text.promoDesc}</p>
            </div>
            <button className="promo-btn">{text.bookNow}</button>
          </div>
        </div>

        {/* Recently Booked */}
        <div className="recent-section">
          <div className="section-header">
            <h2 className="section-title">{text.recentlyBooked}</h2>
            {recentBookings.length > 0 && (
              <button className="view-all-btn" onClick={() => handleBottomNavClick('bookings')}>
                {text.viewAll}
              </button>
            )}
          </div>

          {recentBookings.length > 0 ? (
            <div className="recent-bookings">
              {recentBookings.map(booking => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-info">
                    <h4 className="booking-service">{booking.service}</h4>
                    <p className="booking-date">{booking.date}</p>
                  </div>
                  <div className="booking-status">
                    <div className="rating">
                      <span className="star">⭐</span>
                      <span className="rating-value">{booking.rating}</span>
                    </div>
                    <button 
                      className="book-again-btn"
                      onClick={() => handleServiceSelect('home')}
                    >
                      Book Again
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-bookings">
              <div className="no-bookings-icon">📅</div>
              <p className="no-bookings-text">{text.noRecentBookings}</p>
              <button 
                className="first-booking-btn"
                onClick={() => handleServiceSelect('home')}
              >
                {text.bookNow}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">
        <button 
          className="nav-item active"
          onClick={() => handleBottomNavClick('home')}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">{text.bottomNav.home}</span>
        </button>

        <button 
          className="nav-item"
          onClick={() => handleBottomNavClick('bookings')}
        >
          <span className="nav-icon">📋</span>
          <span className="nav-label">{text.bottomNav.bookings}</span>
        </button>

        <button 
          className="nav-item"
          onClick={() => handleBottomNavClick('offers')}
        >
          <span className="nav-icon">🎁</span>
          <span className="nav-label">{text.bottomNav.offers}</span>
        </button>

        <button 
          className="nav-item"
          onClick={() => handleBottomNavClick('profile')}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">{text.bottomNav.profile}</span>
        </button>
      </div>
    </div>
  )
}

export default HomeScreen