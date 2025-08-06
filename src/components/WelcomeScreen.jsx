import './WelcomeScreen.css'

function WelcomeScreen({ onNext }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-container">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo-circle">
            <span className="logo-text">TG</span>
          </div>
          <h1 className="app-name">TheGroomsta</h1>
          <p className="tagline">Premium Grooming at Your Doorstep</p>
        </div>

        {/* Features Section */}
        <div className="features-section">
          <div className="feature-item">
            <div className="feature-icon">🏠</div>
            <div className="feature-text">
              <h3>Home Services</h3>
              <p>Professional grooming at your comfort</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">✂️</div>
            <div className="feature-text">
              <h3>Expert Barbers</h3>
              <p>Certified professionals only</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">⭐</div>
            <div className="feature-text">
              <h3>Premium Quality</h3>
              <p>High-end products & equipment</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="action-section">
          <button className="btn btn-primary get-started-btn" onClick={onNext}>
            Get Started
          </button>
          <p className="terms-text">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}

export default WelcomeScreen