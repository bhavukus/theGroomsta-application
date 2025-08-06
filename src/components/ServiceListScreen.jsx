import './ServiceListScreen.css';

const ServiceListScreen = ({
  selectedLanguage,
  serviceData,
  onNavigate,
  onBack,
}) => {
  const texts = {
    english: {
      title: 'Home Services',
      forMen: 'Services for Men',
      forWomen: 'Services for Women',
      categories: {
        haircut: 'Haircut & Styling',
        beard: 'Beard & Grooming',
        skincare: 'Skincare',
        fullPackage: 'Full Grooming Package',
      },
      duration: 'min',
      starting: 'Starting from',
    },
    hindi: {
      title: 'घर पर सेवाएं',
      forMen: 'पुरुषों के लिए सेवाएं',
      forWomen: 'महिलाओं के लिए सेवाएं',
      categories: {
        haircut: 'बाल कटाना और स्टाइलिंग',
        beard: 'दाढ़ी और ग्रूमिंग',
        skincare: 'त्वचा की देखभाल',
        fullPackage: 'पूर्ण ग्रूमिंग पैकेज',
      },
      duration: 'मिनट',
      starting: 'शुरुआत',
    },
  };

  const currentTexts = texts[selectedLanguage] || texts.english;

  // Mock service data - organized by gender and category
  const servicesData = {
    men: {
      haircut: [
        {
          id: 'mens-basic-cut',
          name:
            selectedLanguage === 'hindi' ? 'सामान्य हेयरकट' : 'Basic Haircut',
          description:
            selectedLanguage === 'hindi'
              ? 'पारंपरिक हेयरकट और स्टाइलिंग'
              : 'Traditional haircut and styling',
          price: 299,
          duration: 30,
          rating: 4.5,
          image: '✂️',
        },
        {
          id: 'mens-premium-cut',
          name:
            selectedLanguage === 'hindi'
              ? 'प्रीमियम हेयरकट'
              : 'Premium Haircut',
          description:
            selectedLanguage === 'hindi'
              ? 'आधुनिक स्टाइल के साथ हेयरकट'
              : 'Modern style haircut with wash',
          price: 499,
          duration: 45,
          rating: 4.8,
          image: '💇‍♂️',
        },
        {
          id: 'mens-hair-wash',
          name: selectedLanguage === 'hindi' ? 'हेयर वॉश' : 'Hair Wash & Style',
          description:
            selectedLanguage === 'hindi'
              ? 'बाल धोना और स्टाइलिंग'
              : 'Professional hair wash and styling',
          price: 199,
          duration: 20,
          rating: 4.3,
          image: '🧴',
        },
      ],
      beard: [
        {
          id: 'beard-trim',
          name: selectedLanguage === 'hindi' ? 'दाढ़ी ट्रिम' : 'Beard Trim',
          description:
            selectedLanguage === 'hindi'
              ? 'पेशेवर दाढ़ी ट्रिमिंग'
              : 'Professional beard trimming',
          price: 149,
          duration: 15,
          rating: 4.6,
          image: '🧔',
        },
        {
          id: 'beard-styling',
          name:
            selectedLanguage === 'hindi' ? 'दाढ़ी स्टाइलिंग' : 'Beard Styling',
          description:
            selectedLanguage === 'hindi'
              ? 'दाढ़ी काटना और आकार देना'
              : 'Beard shaping and styling',
          price: 249,
          duration: 25,
          rating: 4.7,
          image: '✨',
        },
        {
          id: 'mustache-trim',
          name: selectedLanguage === 'hindi' ? 'मूंछ ट्रिम' : 'Mustache Trim',
          description:
            selectedLanguage === 'hindi'
              ? 'मूंछ की सफाई और आकार'
              : 'Mustache grooming and shaping',
          price: 99,
          duration: 10,
          rating: 4.4,
          image: '👨',
        },
      ],
      skincare: [
        {
          id: 'mens-facial',
          name: selectedLanguage === 'hindi' ? 'पुरुष फेशियल' : "Men's Facial",
          description:
            selectedLanguage === 'hindi'
              ? 'त्वचा की गहरी सफाई'
              : 'Deep cleansing facial treatment',
          price: 799,
          duration: 60,
          rating: 4.5,
          image: '🧖‍♂️',
        },
        {
          id: 'face-cleanup',
          name: selectedLanguage === 'hindi' ? 'फेस क्लीनअप' : 'Face Cleanup',
          description:
            selectedLanguage === 'hindi'
              ? 'चेहरे की सामान्य सफाई'
              : 'Basic face cleaning treatment',
          price: 399,
          duration: 30,
          rating: 4.2,
          image: '🧼',
        },
      ],
      fullPackage: [
        {
          id: 'mens-grooming-combo',
          name:
            selectedLanguage === 'hindi'
              ? 'संपूर्ण ग्रूमिंग'
              : 'Complete Grooming',
          description:
            selectedLanguage === 'hindi'
              ? 'हेयरकट + दाढ़ी + फेशियल'
              : 'Haircut + Beard + Facial combo',
          price: 999,
          duration: 90,
          rating: 4.9,
          image: '💫',
          originalPrice: 1347,
        },
      ],
    },
    women: {
      haircut: [
        {
          id: 'womens-basic-cut',
          name:
            selectedLanguage === 'hindi' ? 'महिला हेयरकट' : "Women's Haircut",
          description:
            selectedLanguage === 'hindi'
              ? 'पारंपरिक महिला हेयरकट'
              : "Traditional women's haircut",
          price: 399,
          duration: 45,
          rating: 4.6,
          image: '💇‍♀️',
        },
        {
          id: 'hair-styling',
          name:
            selectedLanguage === 'hindi' ? 'हेयर स्टाइलिंग' : 'Hair Styling',
          description:
            selectedLanguage === 'hindi'
              ? 'बालों की स्टाइलिंग और सेटिंग'
              : 'Professional hair styling and setting',
          price: 599,
          duration: 60,
          rating: 4.8,
          image: '💁‍♀️',
        },
        {
          id: 'hair-spa',
          name:
            selectedLanguage === 'hindi' ? 'हेयर स्पा' : 'Hair Spa Treatment',
          description:
            selectedLanguage === 'hindi'
              ? 'बालों का पोषण और उपचार'
              : 'Nourishing hair spa treatment',
          price: 799,
          duration: 75,
          rating: 4.7,
          image: '🌿',
        },
      ],
      skincare: [
        {
          id: 'womens-facial',
          name:
            selectedLanguage === 'hindi' ? 'महिला फेशियल' : "Women's Facial",
          description:
            selectedLanguage === 'hindi'
              ? 'त्वचा की गहरी सफाई और चमक'
              : 'Deep cleansing and glowing facial',
          price: 899,
          duration: 75,
          rating: 4.8,
          image: '✨',
        },
        {
          id: 'anti-aging-facial',
          name:
            selectedLanguage === 'hindi'
              ? 'एंटी एजिंग फेशियल'
              : 'Anti-Aging Facial',
          description:
            selectedLanguage === 'hindi'
              ? 'उम्र बढ़ने के संकेतों को कम करना'
              : 'Reduces signs of aging',
          price: 1299,
          duration: 90,
          rating: 4.9,
          image: '🌟',
        },
        {
          id: 'hydrating-facial',
          name:
            selectedLanguage === 'hindi'
              ? 'हाइड्रेटिंग फेशियल'
              : 'Hydrating Facial',
          description:
            selectedLanguage === 'hindi'
              ? 'त्वचा को नमी प्रदान करना'
              : 'Deep moisturizing treatment',
          price: 699,
          duration: 60,
          rating: 4.5,
          image: '💧',
        },
      ],
      fullPackage: [
        {
          id: 'womens-grooming-combo',
          name:
            selectedLanguage === 'hindi'
              ? 'संपूर्ण ब्यूटी पैकेज'
              : 'Complete Beauty Package',
          description:
            selectedLanguage === 'hindi'
              ? 'हेयरकट + स्टाइलिंग + फेशियल'
              : 'Haircut + Styling + Facial combo',
          price: 1499,
          duration: 150,
          rating: 4.9,
          image: '👸',
          originalPrice: 1897,
        },
      ],
    },
  };

  const currentServices = servicesData[serviceData.gender] || servicesData.men;
  const genderTitle =
    serviceData.gender === 'women'
      ? currentTexts.forWomen
      : currentTexts.forMen;

  const handleServiceSelect = (service, category) => {
    onNavigate('serviceDetail', {
      serviceType: 'home',
      gender: serviceData.gender,
      category: category,
      service: service,
    });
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

  const renderServiceCategory = (categoryKey, services) => {
    if (!services || services.length === 0) return null;

    return (
      <div key={categoryKey} className="service-category">
        <h3 className="category-title">
          <span className="category-icon">
            {categoryKey === 'haircut' && '✂️'}
            {categoryKey === 'beard' && '🧔'}
            {categoryKey === 'skincare' && '✨'}
            {categoryKey === 'fullPackage' && '💫'}
          </span>
          {currentTexts.categories[categoryKey]}
        </h3>

        <div className="services-list">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              onClick={() => handleServiceSelect(service, categoryKey)}
            >
              <div className="service-image">
                <span className="service-emoji">{service.image}</span>
              </div>

              <div className="service-info">
                <div className="service-header">
                  <h4 className="service-name">{service.name}</h4>
                  <div className="service-rating">
                    <div className="stars">{renderStars(service.rating)}</div>
                    <span className="rating-number">{service.rating}</span>
                  </div>
                </div>

                <p className="service-description">{service.description}</p>

                <div className="service-details">
                  <div className="service-duration">
                    <span className="duration-icon">⏱️</span>
                    <span>
                      {service.duration} {currentTexts.duration}
                    </span>
                  </div>

                  <div className="service-pricing">
                    {service.originalPrice && (
                      <span className="original-price">
                        ₹{service.originalPrice}
                      </span>
                    )}
                    <span className="current-price">₹{service.price}</span>
                  </div>
                </div>
              </div>

              <div className="service-arrow">
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="service-list-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>
        <div className="header-info">
          <h1 className="title">{currentTexts.title}</h1>
          <p className="gender-subtitle">{genderTitle}</p>
        </div>
        <div></div>
      </div>

      <div className="content">
        {/* Render all service categories */}
        {Object.entries(currentServices).map(([categoryKey, services]) =>
          renderServiceCategory(categoryKey, services)
        )}
      </div>
    </div>
  );
};

export default ServiceListScreen;
