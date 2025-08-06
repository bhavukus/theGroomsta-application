import { useState } from 'react'
import './HomeServicesScreen.css'

const HomeServicesScreen = ({ selectedLanguage, onNavigate, onBack }) => {
  const [selectedGender, setSelectedGender] = useState(null)

  const texts = {
    english: {
      title: "Home Services",
      subtitle: "Select your preference",
      genderTitle: "Who is this for?",
      men: "Men",
      women: "Women",
      categoriesTitle: "Select Service Category",
      selectGenderFirst: "Please select gender first",
      categories: {
        haircut: {
          title: "Haircut & Styling",
          desc: "Professional haircuts at your doorstep"
        },
        beard: {
          title: "Beard & Grooming",
          desc: "Expert beard trimming & styling"
        },
        skincare: {
          title: "Skincare",
          desc: "Facial treatments & skincare"
        },
        fullPackage: {
          title: "Full Grooming Package",
          desc: "Complete grooming experience"
        }
      }
    },
    hindi: {
      title: "घर पर सेवाएं",
      subtitle: "अपनी पसंद चुनें",
      genderTitle: "यह किसके लिए है?",
      men: "पुरुष",
      women: "महिला",
      categoriesTitle: "सेवा श्रेणी चुनें",
      selectGenderFirst: "कृपया पहले लिंग चुनें",
      categories: {
        haircut: {
          title: "बाल कटाना और स्टाइलिंग",
          desc: "आपके घर पर पेशेवर हेयरकट"
        },
        beard: {
          title: "दाढ़ी और ग्रूमिंग",
          desc: "विशेषज्ञ दाढ़ी ट्रिमिंग और स्टाइलिंग"
        },
        skincare: {
          title: "त्वचा की देखभाल",
          desc: "फेशियल ट्रीटमेंट और स्किनकेयर"
        },
        fullPackage: {
          title: "पूर्ण ग्रूमिंग पैकेज",
          desc: "संपूर्ण ग्रूमिंग अनुभव"
        }
      }
    }
  }

  const currentTexts = texts[selectedLanguage] || texts.english
  
  const serviceCategories = [
    {
      id: 'haircut',
      icon: '✂️',
      title: currentTexts.categories.haircut.title,
      description: currentTexts.categories.haircut.desc,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 'beard',
      icon: '🧔',
      title: currentTexts.categories.beard.title,
      description: currentTexts.categories.beard.desc,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 'skincare',
      icon: '✨',
      title: currentTexts.categories.skincare.title,
      description: currentTexts.categories.skincare.desc,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 'fullPackage',
      icon: '💫',
      title: currentTexts.categories.fullPackage.title,
      description: currentTexts.categories.fullPackage.desc,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ]

  const handleGenderSelect = (gender) => {
    setSelectedGender(gender)
    
    // Immediately navigate to service list after gender selection
    onNavigate('serviceList', {
      serviceType: 'home',
      gender: gender
    })
  }

  return (
    <div className="home-services-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <h1 className="title">{currentTexts.title}</h1>
        <div></div>
      </div>

      <div className="content">
        {/* Subtitle */}
        <p className="subtitle">{currentTexts.subtitle}</p>

        {/* Gender Selection */}
        <div className="gender-section">
          <h2 className="section-title">{currentTexts.genderTitle}</h2>
          <div className="gender-options">
            <button 
              className={`gender-btn ${selectedGender === 'men' ? 'selected' : ''}`}
              onClick={() => handleGenderSelect('men')}
            >
              <span className="gender-icon">👨</span>
              <span className="gender-text">{currentTexts.men}</span>
            </button>
            <button 
              className={`gender-btn ${selectedGender === 'women' ? 'selected' : ''}`}
              onClick={() => handleGenderSelect('women')}
            >
              <span className="gender-icon">👩</span>
              <span className="gender-text">{currentTexts.women}</span>
            </button>
          </div>
        </div>

        {/* Service Categories - Remove this section since gender selection directly navigates */}
        {/* We'll move categories to the Service List Screen */}
      </div>
    </div>
  )
}

export default HomeServicesScreen