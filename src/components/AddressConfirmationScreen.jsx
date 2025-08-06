import { useState } from 'react'
import './AddressConfirmationScreen.css'

const AddressConfirmationScreen = ({ selectedLanguage, bookingData, onNavigate, onBack }) => {
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [currentLocation, setCurrentLocation] = useState(null)
  const [locationLoading, setLocationLoading] = useState(false)
  const [newAddress, setNewAddress] = useState({
    type: 'home',
    address: '',
    landmark: '',
    area: '',
    pincode: ''
  })

  const texts = {
    english: {
      title: "Select Address",
      currentLocation: "Current Location",
      useCurrentLocation: "Use Current Location",
      savedAddresses: "Saved Addresses",
      addNewAddress: "Add New Address",
      specialInstructions: "Special Instructions (Optional)",
      instructionsPlaceholder: "Any specific instructions for the professional...",
      continue: "Continue",
      selectAddressFirst: "Please select an address",
      gettingLocation: "Getting your location...",
      locationError: "Unable to get location",
      addressTypes: {
        home: "Home",
        work: "Work",
        other: "Other"
      },
      addressForm: {
        title: "Add New Address",
        type: "Address Type",
        address: "Complete Address",
        landmark: "Nearby Landmark",
        area: "Area/Colony",
        pincode: "Pincode",
        save: "Save Address",
        cancel: "Cancel",
        addressPlaceholder: "House/Flat No., Building Name, Street",
        landmarkPlaceholder: "Near metro station, mall, etc.",
        areaPlaceholder: "Sector, Colony name",
        pincodePlaceholder: "110001"
      }
    },
    hindi: {
      title: "पता चुनें",
      currentLocation: "वर्तमान स्थान",
      useCurrentLocation: "वर्तमान स्थान का उपयोग करें",
      savedAddresses: "सेव किए गए पते",
      addNewAddress: "नया पता जोड़ें",
      specialInstructions: "विशेष निर्देश (वैकल्पिक)",
      instructionsPlaceholder: "पेशेवर के लिए कोई विशेष निर्देश...",
      continue: "जारी रखें",
      selectAddressFirst: "कृपया पहले पता चुनें",
      gettingLocation: "आपका स्थान प्राप्त कर रहे हैं...",
      locationError: "स्थान प्राप्त नहीं हो सका",
      addressTypes: {
        home: "घर",
        work: "कार्यालय",
        other: "अन्य"
      },
      addressForm: {
        title: "नया पता जोड़ें",
        type: "पता प्रकार",
        address: "पूरा पता",
        landmark: "पास का स्थान",
        area: "क्षेत्र/कॉलोनी",
        pincode: "पिनकोड",
        save: "पता सेव करें",
        cancel: "रद्द करें",
        addressPlaceholder: "मकान/फ्लैट नं., बिल्डिंग का नाम, गली",
        landmarkPlaceholder: "मेट्रो स्टेशन, मॉल के पास, आदि",
        areaPlaceholder: "सेक्टर, कॉलोनी का नाम",
        pincodePlaceholder: "110001"
      }
    }
  }

  const currentTexts = texts[selectedLanguage] || texts.english

  // Mock saved addresses
  const savedAddresses = [
    {
      id: 'home1',
      type: 'home',
      title: currentTexts.addressTypes.home,
      address: 'A-123, Green Park Apartments',
      area: 'Sector 14, Faridabad',
      landmark: 'Near Metro Station',
      pincode: '121001',
      isDefault: true
    },
    {
      id: 'work1',
      type: 'work',
      title: currentTexts.addressTypes.work,
      address: 'Office Complex, Tower B, 5th Floor',
      area: 'Cyber City, Gurgaon',
      landmark: 'Near Cyber Hub',
      pincode: '122002',
      isDefault: false
    }
  ]

  const getCurrentLocation = () => {
    setLocationLoading(true)
    
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            id: 'current',
            type: 'current',
            title: currentTexts.currentLocation,
            address: 'Current Location',
            area: 'Faridabad, Haryana', // Mock area based on coordinates
            landmark: 'GPS Location',
            pincode: '121001',
            coordinates: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          }
          setCurrentLocation(location)
          setSelectedAddress(location)
          setLocationLoading(false)
        },
        (error) => {
          console.error('Location error:', error)
          alert(currentTexts.locationError)
          setLocationLoading(false)
        }
      )
    } else {
      alert(currentTexts.locationError)
      setLocationLoading(false)
    }
  }

  const handleAddressSelect = (address) => {
    setSelectedAddress(address)
  }

  const handleAddNewAddress = () => {
    setShowAddressForm(true)
  }

  const handleSaveNewAddress = () => {
    if (!newAddress.address || !newAddress.area || !newAddress.pincode) {
      alert('Please fill all required fields')
      return
    }

    const address = {
      id: `new_${Date.now()}`,
      type: newAddress.type,
      title: currentTexts.addressTypes[newAddress.type],
      address: newAddress.address,
      area: newAddress.area,
      landmark: newAddress.landmark,
      pincode: newAddress.pincode,
      isDefault: false
    }

    setSelectedAddress(address)
    setShowAddressForm(false)
    setNewAddress({
      type: 'home',
      address: '',
      landmark: '',
      area: '',
      pincode: ''
    })
  }

  const handleContinue = () => {
    if (!selectedAddress) {
      alert(currentTexts.selectAddressFirst)
      return
    }

    const addressData = {
      ...bookingData,
      address: selectedAddress,
      specialInstructions: specialInstructions
    }

    onNavigate('bookingSummary', addressData)
  }

  if (showAddressForm) {
    return (
      <div className="address-confirmation-screen">
        <div className="header">
          <button className="back-btn" onClick={() => setShowAddressForm(false)}>
            ←
          </button>
          <h1 className="title">{currentTexts.addressForm.title}</h1>
          <div></div>
        </div>

        <div className="content">
          <div className="address-form">
            <div className="form-group">
              <label className="form-label">{currentTexts.addressForm.type}</label>
              <div className="address-type-selector">
                {['home', 'work', 'other'].map((type) => (
                  <button
                    key={type}
                    className={`type-btn ${newAddress.type === type ? 'selected' : ''}`}
                    onClick={() => setNewAddress(prev => ({ ...prev, type }))}
                  >
                    <span className="type-icon">
                      {type === 'home' && '🏠'}
                      {type === 'work' && '🏢'}
                      {type === 'other' && '📍'}
                    </span>
                    {currentTexts.addressTypes[type]}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{currentTexts.addressForm.address} *</label>
              <textarea
                className="form-textarea"
                placeholder={currentTexts.addressForm.addressPlaceholder}
                value={newAddress.address}
                onChange={(e) => setNewAddress(prev => ({ ...prev, address: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{currentTexts.addressForm.landmark}</label>
              <input
                type="text"
                className="form-input"
                placeholder={currentTexts.addressForm.landmarkPlaceholder}
                value={newAddress.landmark}
                onChange={(e) => setNewAddress(prev => ({ ...prev, landmark: e.target.value }))}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{currentTexts.addressForm.area} *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={currentTexts.addressForm.areaPlaceholder}
                  value={newAddress.area}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, area: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{currentTexts.addressForm.pincode} *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={currentTexts.addressForm.pincodePlaceholder}
                  value={newAddress.pincode}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, pincode: e.target.value }))}
                  maxLength={6}
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="cancel-btn" onClick={() => setShowAddressForm(false)}>
                {currentTexts.addressForm.cancel}
              </button>
              <button className="save-btn" onClick={handleSaveNewAddress}>
                {currentTexts.addressForm.save}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="address-confirmation-screen">
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1 className="title">{currentTexts.title}</h1>
        <div></div>
      </div>

      <div className="content">
        {/* Current Location */}
        <div className="section">
          <h3 className="section-title">{currentTexts.currentLocation}</h3>
          <button 
            className={`location-btn ${locationLoading ? 'loading' : ''}`}
            onClick={getCurrentLocation}
            disabled={locationLoading}
          >
            <span className="location-icon">📍</span>
            <div className="location-info">
              <span className="location-text">
                {locationLoading ? currentTexts.gettingLocation : currentTexts.useCurrentLocation}
              </span>
              {currentLocation && (
                <span className="location-details">{currentLocation.area}</span>
              )}
            </div>
            {locationLoading && <div className="loading-spinner">⟳</div>}
          </button>
        </div>

        {/* Saved Addresses */}
        {savedAddresses.length > 0 && (
          <div className="section">
            <h3 className="section-title">{currentTexts.savedAddresses}</h3>
            <div className="addresses-list">
              {savedAddresses.map((address) => (
                <div
                  key={address.id}
                  className={`address-card ${selectedAddress?.id === address.id ? 'selected' : ''}`}
                  onClick={() => handleAddressSelect(address)}
                >
                  <div className="address-header">
                    <div className="address-type">
                      <span className="address-icon">
                        {address.type === 'home' && '🏠'}
                        {address.type === 'work' && '🏢'}
                        {address.type === 'other' && '📍'}
                      </span>
                      <span className="address-title">{address.title}</span>
                      {address.isDefault && <span className="default-badge">Default</span>}
                    </div>
                    <div className="address-radio">
                      {selectedAddress?.id === address.id ? '●' : '○'}
                    </div>
                  </div>
                  <div className="address-details">
                    <p className="address-line">{address.address}</p>
                    <p className="address-line">{address.area} - {address.pincode}</p>
                    {address.landmark && (
                      <p className="address-landmark">Near {address.landmark}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add New Address */}
        <div className="section">
          <button className="add-address-btn" onClick={handleAddNewAddress}>
            <span className="add-icon">+</span>
            <span className="add-text">{currentTexts.addNewAddress}</span>
          </button>
        </div>

        {/* Special Instructions */}
        <div className="section">
          <h3 className="section-title">{currentTexts.specialInstructions}</h3>
          <textarea
            className="instructions-input"
            placeholder={currentTexts.instructionsPlaceholder}
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      {/* Continue Button */}
      <div className="bottom-section">
        <button 
          className={`continue-btn ${selectedAddress ? 'active' : 'disabled'}`}
          onClick={handleContinue}
          disabled={!selectedAddress}
        >
          {currentTexts.continue}
        </button>
      </div>
    </div>
  )
}

export default AddressConfirmationScreen