import { useState } from 'react';
import './SalonDiscoveryScreen.css';

const SalonDiscoveryScreen = ({ selectedLanguage, onNavigate, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'

  // Mock salon data
  const mockSalons = [
    {
      id: 1,
      name: 'Elite Men\'s Salon',
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=250&fit=crop',
      rating: 4.8,
      reviews: 142,
      distance: '0.8 km',
      address: 'Sector 15, Faridabad',
      services: ['Haircut', 'Beard Trim', 'Massage'],
      priceRange: '₹200 - ₹800',
      openNow: true,
      nextSlot: '2:30 PM'
    },
    {
      id: 2,
      name: 'Royal Groom Studio',
      image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=250&fit=crop',
      rating: 4.6,
      reviews: 98,
      distance: '1.2 km',
      address: 'Sector 21, Faridabad',
      services: ['Premium Cut', 'Facial', 'Hair Styling'],
      priceRange: '₹300 - ₹1200',
      openNow: true,
      nextSlot: '3:15 PM'
    },
    {
      id: 3,
      name: 'Urban Cuts',
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=250&fit=crop',
      rating: 4.4,
      reviews: 76,
      distance: '1.8 km',
      address: 'NIT Market, Faridabad',
      services: ['Classic Cut', 'Shave', 'Head Massage'],
      priceRange: '₹150 - ₹600',
      openNow: false,
      nextSlot: 'Opens 10 AM Tomorrow'
    },
    {
      id: 4,
      name: 'The Gentleman\'s Club',
      image: 'https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?w=400&h=250&fit=crop',
      rating: 4.9,
      reviews: 203,
      distance: '2.1 km',
      address: 'Old Faridabad',
      services: ['Luxury Cut', 'Beard Styling', 'Spa'],
      priceRange: '₹500 - ₹2000',
      openNow: true,
      nextSlot: '4:00 PM'
    },
    {
      id: 5,
      name: 'Quick Trim Express',
      image: 'https://images.unsplash.com/photo-1567313711055-6cfa8cfdbb5e?w=400&h=250&fit=crop',
      rating: 4.2,
      reviews: 54,
      distance: '2.5 km',
      address: 'BPTP, Faridabad',
      services: ['Express Cut', 'Basic Trim', 'Wash'],
      priceRange: '₹100 - ₹400',
      openNow: true,
      nextSlot: '2:45 PM'
    }
  ];

  const filteredSalons = mockSalons.filter(salon => {
    const matchesSearch = salon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         salon.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'open') return matchesSearch && salon.openNow;
    if (selectedFilter === 'nearby') return matchesSearch && parseFloat(salon.distance) <= 1.5;
    if (selectedFilter === 'rated') return matchesSearch && salon.rating >= 4.7;
    
    return matchesSearch;
  });

  const handleSalonSelect = (salon) => {
    onNavigate('salonProfile', { salon });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}>
        ⭐
      </span>
    ));
  };

  return (
    <div className="salon-discovery-screen">
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1>Find Salons Near You</h1>
        <button 
          className={`view-toggle ${viewMode === 'map' ? 'active' : ''}`}
          onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
        >
          {viewMode === 'list' ? '🗺️' : '📋'}
        </button>
      </div>

      <div className="search-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search salons, services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          <button 
            className={`filter-tab ${selectedFilter === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-tab ${selectedFilter === 'open' ? 'active' : ''}`}
            onClick={() => setSelectedFilter('open')}
          >
            Open Now
          </button>
          <button 
            className={`filter-tab ${selectedFilter === 'nearby' ? 'active' : ''}`}
            onClick={() => setSelectedFilter('nearby')}
          >
            Nearby
          </button>
          <button 
            className={`filter-tab ${selectedFilter === 'rated' ? 'active' : ''}`}
            onClick={() => setSelectedFilter('rated')}
          >
            Top Rated
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="salons-list">
          <div className="results-count">
            {filteredSalons.length} salons found
          </div>
          
          {filteredSalons.map(salon => (
            <div 
              key={salon.id} 
              className="salon-card"
              onClick={() => handleSalonSelect(salon)}
            >
              <div className="salon-image">
                <img src={salon.image} alt={salon.name} />
                <div className={`status-badge ${salon.openNow ? 'open' : 'closed'}`}>
                  {salon.openNow ? 'Open' : 'Closed'}
                </div>
              </div>
              
              <div className="salon-info">
                <div className="salon-header">
                  <h3>{salon.name}</h3>
                  <div className="rating">
                    <span className="rating-score">{salon.rating}</span>
                    <div className="stars">
                      {renderStars(salon.rating)}
                    </div>
                    <span className="review-count">({salon.reviews})</span>
                  </div>
                </div>
                
                <div className="salon-location">
                  <span className="location-icon">📍</span>
                  <span>{salon.address}</span>
                  <span className="distance">{salon.distance}</span>
                </div>
                
                <div className="salon-services">
                  {salon.services.slice(0, 3).map((service, index) => (
                    <span key={index} className="service-tag">
                      {service}
                    </span>
                  ))}
                  {salon.services.length > 3 && (
                    <span className="service-tag more">
                      +{salon.services.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="salon-footer">
                  <div className="price-range">
                    <span className="price-label">Price: </span>
                    <span className="price">{salon.priceRange}</span>
                  </div>
                  <div className="next-slot">
                    <span className="slot-icon">🕐</span>
                    <span>{salon.nextSlot}</span>
                  </div>
                </div>
              </div>
              
              <div className="card-arrow">
                →
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="map-view">
          <div className="map-placeholder">
            <div className="map-content">
              <span className="map-icon">🗺️</span>
              <h3>Map View</h3>
              <p>Interactive map with salon locations</p>
              <p className="map-note">
                {filteredSalons.length} salons shown on map
              </p>
            </div>
          </div>
          
          <div className="map-salon-list">
            {filteredSalons.slice(0, 3).map(salon => (
              <div 
                key={salon.id} 
                className="map-salon-item"
                onClick={() => handleSalonSelect(salon)}
              >
                <img src={salon.image} alt={salon.name} />
                <div className="map-salon-info">
                  <h4>{salon.name}</h4>
                  <span className="map-salon-rating">⭐ {salon.rating}</span>
                  <span className="map-salon-distance">{salon.distance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {filteredSalons.length === 0 && (
        <div className="no-results">
          <span className="no-results-icon">🔍</span>
          <h3>No salons found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default SalonDiscoveryScreen;