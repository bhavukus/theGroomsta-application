import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import LanguageSelector from './components/LanguageSelector'
import LoginScreen from './components/LoginScreen'
import OTPScreen from './components/OTPScreen'
import ProfileSetup from './components/ProfileSetup'
import HomeScreen from './components/HomeScreen'
import HomeServicesScreen from './components/HomeServicesScreen'
import ServiceListScreen from './components/ServiceListScreen'
import ServiceDetailScreen from './components/ServiceDetailScreen'
import AddressConfirmationScreen from './components/AddressConfirmationScreen'
import BookingSummaryScreen from './components/BookingSummaryScreen'
import PaymentSelectionScreen from './components/PaymentSelectionScreen'
import BookingConfirmationScreen from './components/BookingConfirmationScreen'

// New Salon Booking Screens
import SalonDiscoveryScreen from './components/SalonDiscoveryScreen'
import SalonProfileScreen from './components/SalonProfileScreen'
import ServiceSelectionScreen from './components/ServiceSelectionScreen'
import BarberSelectionScreen from './components/BarberSelectionScreen'
// import DateTimeSelectionScreen from './components/DateTimeSelectionScreen' // You'll need to create this

import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome')
  const [selectedLanguage, setSelectedLanguage] = useState('english')
  const [loginData, setLoginData] = useState(null)
  const [userData, setUserData] = useState(null)
  const [serviceData, setServiceData] = useState(null) // Store service selection data
  const [salonBookingData, setSalonBookingData] = useState(null) // Store salon booking data

  const navigateTo = (screen) => {
    setCurrentScreen(screen)
  }

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language)
    console.log('App: Language selected:', language)
    navigateTo('login')
  }

  const handleLoginData = (data) => {
    setLoginData(data)
    console.log('App: Login data:', data)
    navigateTo('otp')
  }

  const handleOTPVerified = (verifiedData) => {
    setUserData(verifiedData)
    console.log('App: OTP verified:', verifiedData)
    navigateTo('profile')
  }

  const handleProfileComplete = (completeUserData) => {
    setUserData(completeUserData)
    console.log('App: Profile setup complete:', completeUserData)
    navigateTo('home') // Navigate to home screen
  }

  const handleHomeNavigation = (screen, data = null) => {
    console.log('Home navigation:', screen, data)
    
    if (screen === 'serviceCategories') {
      if (data.serviceType === 'home') {
        navigateTo('homeServices')
      } else if (data.serviceType === 'salon') {
        // Navigate to salon discovery instead of showing alert
        navigateTo('salonDiscovery')
      }
    } else if (screen === 'search') {
      alert(`🔍 Searching for: ${data.query}`)
    } else if (screen === 'bookings') {
      alert('📋 Bookings screen coming soon!')
    } else if (screen === 'offers') {
      alert('🎁 Offers screen coming soon!')
    } else if (screen === 'profile') {
      alert('👤 Profile screen coming soon!')
    }
  }

  const handleServicesNavigation = (screen, data = null) => {
    console.log('Services navigation:', screen, data)
    
    if (screen === 'serviceList') {
      setServiceData(data) // Store the service data (gender, serviceType)
      navigateTo('serviceList')
    }
  }

  const handleServiceListNavigation = (screen, data = null) => {
    console.log('Service List navigation:', screen, data)
    
    if (screen === 'serviceDetail') {
      setServiceData(data) // Update serviceData with the selected service details
      navigateTo('serviceDetail')
    }
  }

  const handleServiceDetailNavigation = (screen, data = null) => {
    console.log('Service Detail navigation:', screen, data)
    
    if (screen === 'addressConfirmation') {
      setServiceData(data) // Update serviceData with booking details
      navigateTo('addressConfirmation')
    }
  }

  const handleAddressNavigation = (screen, data = null) => {
    console.log('Address navigation:', screen, data)
    
    if (screen === 'bookingSummary') {
      setServiceData(data)
      navigateTo('bookingSummary')
    }
  }

  const handleBookingSummaryNavigation = (screen, data = null) => {
    console.log('Booking Summary navigation:', screen, data)
    
    if (screen === 'paymentSelection') {
      setServiceData(data)
      navigateTo('paymentSelection')
    }
  }

  const handlePaymentNavigation = (screen, data = null) => {
    console.log('Payment navigation:', screen, data)
    
    if (screen === 'bookingConfirmation') {
      setServiceData(data)
      navigateTo('bookingConfirmation')
    }
  }

  const handleBookingConfirmationNavigation = (screen, data = null) => {
    console.log('Booking Confirmation navigation:', screen, data)
    
    if (screen === 'home') {
      navigateTo('home')
    } else if (screen === 'myBookings') {
      alert('📋 My Bookings screen coming soon!')
    }
  }

  // New Salon Booking Navigation Handlers
  const handleSalonDiscoveryNavigation = (screen, data = null) => {
    console.log('Salon Discovery navigation:', screen, data)
    
    if (screen === 'salonProfile') {
      setSalonBookingData(data)
      navigateTo('salonProfile')
    }
  }

  const handleSalonProfileNavigation = (screen, data = null) => {
    console.log('Salon Profile navigation:', screen, data)
    
    if (screen === 'serviceSelection') {
      setSalonBookingData(data)
      navigateTo('serviceSelection')
    }
  }

  const handleServiceSelectionNavigation = (screen, data = null) => {
    console.log('Service Selection navigation:', screen, data)
    
    if (screen === 'barberSelection') {
      setSalonBookingData(data)
      navigateTo('barberSelection')
    }
  }

  const handleBarberSelectionNavigation = (screen, data = null) => {
    console.log('Barber Selection navigation:', screen, data)
    
    if (screen === 'dateTimeSelection') {
      setSalonBookingData(data)
      // For now, show alert until DateTimeSelectionScreen is created
      alert('📅 Date & Time Selection coming soon!')
      // navigateTo('dateTimeSelection')
    }
  }

  // Generic back navigation handler for salon flow
  const handleSalonBackNavigation = () => {
    switch(currentScreen) {
      case 'salonProfile':
        navigateTo('salonDiscovery')
        break
      case 'serviceSelection':
        navigateTo('salonProfile')
        break
      case 'barberSelection':
        navigateTo('serviceSelection')
        break
      case 'dateTimeSelection':
        navigateTo('barberSelection')
        break
      default:
        navigateTo('home')
        break
    }
  }

  const renderScreen = () => {
    switch(currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNext={() => navigateTo('language')} />
      case 'language':
        return (
          <LanguageSelector 
            onNext={handleLanguageSelect}
            onBack={() => navigateTo('welcome')}
          />
        )
      case 'login':
        return (
          <LoginScreen 
            onNext={handleLoginData}
            onBack={() => navigateTo('language')}
            selectedLanguage={selectedLanguage}
          />
        )
      case 'otp':
        return (
          <OTPScreen 
            onNext={handleOTPVerified}
            onBack={() => navigateTo('login')}
            loginData={loginData}
          />
        )
      case 'profile':
        return (
          <ProfileSetup 
            onNext={handleProfileComplete}
            onBack={() => navigateTo('otp')}
            userData={userData}
          />
        )
      case 'home':
        return (
          <HomeScreen 
            userData={userData}
            onNavigate={handleHomeNavigation}
          />
        )
      case 'homeServices':
        return (
          <HomeServicesScreen 
            selectedLanguage={selectedLanguage}
            onNavigate={handleServicesNavigation}
            onBack={() => navigateTo('home')}
          />
        )
      case 'serviceList':
        return (
          <ServiceListScreen 
            selectedLanguage={selectedLanguage}
            serviceData={serviceData}
            onNavigate={handleServiceListNavigation}
            onBack={() => navigateTo('homeServices')}
          />
        )
      case 'serviceDetail':
        return (
          <ServiceDetailScreen 
            selectedLanguage={selectedLanguage}
            serviceData={serviceData}
            onNavigate={handleServiceDetailNavigation}
            onBack={() => navigateTo('serviceList')}
          />
        )
      case 'addressConfirmation':
        return (
          <AddressConfirmationScreen 
            selectedLanguage={selectedLanguage}
            bookingData={serviceData}
            onNavigate={handleAddressNavigation}
            onBack={() => navigateTo('serviceDetail')}
          />
        )
      case 'bookingSummary':
        return (
          <BookingSummaryScreen 
            selectedLanguage={selectedLanguage}
            bookingData={serviceData}
            onNavigate={handleBookingSummaryNavigation}
            onBack={() => navigateTo('addressConfirmation')}
          />
        )
      case 'paymentSelection':
        return (
          <PaymentSelectionScreen 
            selectedLanguage={selectedLanguage}
            bookingData={serviceData}
            onNavigate={handlePaymentNavigation}
            onBack={() => navigateTo('bookingSummary')}
          />
        )
      case 'bookingConfirmation':
        return (
          <BookingConfirmationScreen 
            selectedLanguage={selectedLanguage}
            bookingData={serviceData}
            onNavigate={handleBookingConfirmationNavigation}
            onBack={() => navigateTo('home')}
          />
        )

      // New Salon Booking Screens
      case 'salonDiscovery':
        return (
          <SalonDiscoveryScreen 
            selectedLanguage={selectedLanguage}
            onNavigate={handleSalonDiscoveryNavigation}
            onBack={() => navigateTo('home')}
          />
        )
      case 'salonProfile':
        return (
          <SalonProfileScreen 
            selectedLanguage={selectedLanguage}
            serviceData={salonBookingData}
            onNavigate={handleSalonProfileNavigation}
            onBack={handleSalonBackNavigation}
          />
        )
      case 'serviceSelection':
        return (
          <ServiceSelectionScreen 
            selectedLanguage={selectedLanguage}
            serviceData={salonBookingData}
            onNavigate={handleServiceSelectionNavigation}
            onBack={handleSalonBackNavigation}
          />
        )
      case 'barberSelection':
        return (
          <BarberSelectionScreen 
            selectedLanguage={selectedLanguage}
            serviceData={salonBookingData}
            onNavigate={handleBarberSelectionNavigation}
            onBack={handleSalonBackNavigation}
          />
        )
      // case 'dateTimeSelection':
      //   return (
      //     <DateTimeSelectionScreen 
      //       selectedLanguage={selectedLanguage}
      //       serviceData={salonBookingData}
      //       onNavigate={handleDateTimeSelectionNavigation}
      //       onBack={handleSalonBackNavigation}
      //     />
      //   )
      
      default:
        return <WelcomeScreen onNext={() => navigateTo('language')} />
    }
  }

  return (
    <div className="app">
      {renderScreen()}
    </div>
  )
}

export default App