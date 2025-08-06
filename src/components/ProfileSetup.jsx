import { useState } from 'react'
import './ProfileSetup.css'

function ProfileSetup({ onNext, onBack, userData }) {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    profilePhoto: null,
    photoPreview: null
  })
  const [isLoading, setIsLoading] = useState(false)

  // Text content based on selected language
  const content = {
    english: {
      title: "Complete Your Profile",
      subtitle: "Help us personalize your experience",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your full name",
      ageLabel: "Age (Optional)",
      agePlaceholder: "Enter your age",
      photoLabel: "Profile Photo (Optional)",
      photoButton: "Choose Photo",
      photoChange: "Change Photo",
      photoRemove: "Remove Photo",
      completeButton: "Complete Setup",
      skipButton: "Skip for now",
      nameRequired: "Please enter your name",
      processing: "Setting up your profile..."
    },
    hindi: {
      title: "अपनी प्रोफ़ाइल पूरी करें",
      subtitle: "अपने अनुभव को व्यक्तिगत बनाने में हमारी सहायता करें",
      nameLabel: "पूरा नाम",
      namePlaceholder: "अपना पूरा नाम दर्ज करें",
      ageLabel: "आयु (वैकल्पिक)",
      agePlaceholder: "अपनी आयु दर्ज करें",
      photoLabel: "प्रोफ़ाइल फ़ोटो (वैकल्पिक)",
      photoButton: "फ़ोटो चुनें",
      photoChange: "फ़ोटो बदलें",
      photoRemove: "फ़ोटो हटाएं",
      completeButton: "सेटअप पूरा करें",
      skipButton: "अभी के लिए छोड़ें",
      nameRequired: "कृपया अपना नाम दर्ज करें",
      processing: "आपकी प्रोफ़ाइल सेट की जा रही है..."
    }
  }

  const text = content[userData?.language] || content.english

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Photo size should be less than 5MB')
        return
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        setProfile(prev => ({
          ...prev,
          profilePhoto: file,
          photoPreview: e.target.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = () => {
    setProfile(prev => ({
      ...prev,
      profilePhoto: null,
      photoPreview: null
    }))
  }

  const handleCompleteSetup = async () => {
    if (!profile.name.trim()) {
      alert(text.nameRequired)
      return
    }

    setIsLoading(true)

    // Simulate profile creation API call
    setTimeout(() => {
      const completeUserData = {
        ...userData,
        profile: {
          name: profile.name.trim(),
          age: profile.age || null,
          hasPhoto: !!profile.profilePhoto,
          photoUrl: profile.photoPreview // In real app, this would be uploaded to Firebase Storage
        },
        setupComplete: true,
        createdAt: new Date().toISOString()
      }

      console.log('Profile setup complete:', completeUserData)
      setIsLoading(false)
      onNext(completeUserData)
    }, 2000)
  }

  const handleSkip = () => {
    const basicUserData = {
      ...userData,
      profile: {
        name: 'User', // Default name
        age: null,
        hasPhoto: false,
        photoUrl: null
      },
      setupComplete: true,
      skipped: true,
      createdAt: new Date().toISOString()
    }

    console.log('Profile setup skipped:', basicUserData)
    onNext(basicUserData)
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="profile-screen">
      <div className="profile-container">
        {/* Header */}
        <div className="profile-header">
          <button className="back-btn" onClick={onBack}>
            <span className="back-arrow">←</span>
          </button>
          <div className="header-content">
            <div className="logo-small">
              <span className="logo-text-small">TG</span>
            </div>
            <h1 className="screen-title">{text.title}</h1>
            <p className="screen-subtitle">{text.subtitle}</p>
          </div>
        </div>

        {/* Profile Form */}
        <div className="profile-form">
          {/* Profile Photo Section */}
          <div className="photo-section">
            <label className="photo-label">{text.photoLabel}</label>
            <div className="photo-upload-area">
              {profile.photoPreview ? (
                <div className="photo-preview">
                  <img src={profile.photoPreview} alt="Profile" className="preview-image" />
                  <div className="photo-actions">
                    <label className="photo-action-btn change-photo">
                      {text.photoChange}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        hidden
                      />
                    </label>
                    <button className="photo-action-btn remove-photo" onClick={removePhoto}>
                      {text.photoRemove}
                    </button>
                  </div>
                </div>
              ) : (
                <label className="photo-upload-btn">
                  <div className="upload-placeholder">
                    {profile.name ? (
                      <div className="name-avatar">
                        {getInitials(profile.name)}
                      </div>
                    ) : (
                      <div className="upload-icon">📷</div>
                    )}
                  </div>
                  <span className="upload-text">{text.photoButton}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    hidden
                  />
                </label>
              )}
            </div>
          </div>

          {/* Name Input */}
          <div className="input-group">
            <label className="input-label required">{text.nameLabel}</label>
            <input
              type="text"
              className="profile-input"
              placeholder={text.namePlaceholder}
              value={profile.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              maxLength="50"
            />
          </div>

          {/* Age Input */}
          <div className="input-group">
            <label className="input-label">{text.ageLabel}</label>
            <input
              type="number"
              className="profile-input"
              placeholder={text.agePlaceholder}
              value={profile.age}
              onChange={(e) => handleInputChange('age', e.target.value)}
              min="13"
              max="100"
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="profile-footer">
          <button 
            className={`btn btn-primary complete-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleCompleteSetup}
            disabled={isLoading || !profile.name.trim()}
          >
            {isLoading ? (
              <>
                <span className="loading-spinner">⏳</span>
                {text.processing}
              </>
            ) : (
              text.completeButton
            )}
          </button>

          <button className="skip-btn" onClick={handleSkip} disabled={isLoading}>
            {text.skipButton}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfileSetup