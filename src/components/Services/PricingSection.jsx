




import React from 'react';

// Arrow Icon Component for buttons
const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block ml-2"
  >
    <path
      d="M4.66602 11.3333L11.3327 4.66663M11.3327 4.66663H5.99935M11.3327 4.66663V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Individual Pricing Card Component
const PricingCard = ({ plan }) => {
  const {
    name,
    description,
    features,
    price,
    priceSuffix,
    isPopular,
    cardType,
    image,
  } = plan;

  const cardBgClass = cardType === 'premium' ? 'bg-[#7e22ce]' : 
                      cardType === 'enterprise' ? 'bg-[#1e293b]' : 'bg-black';
  const textClass = 'text-white';
  const buttonClass = cardType === 'premium' 
    ? 'bg-black/70 hover:bg-black text-white' 
    : cardType === 'enterprise' 
    ? 'bg-gradient-to-r from-indigo-600 to-purple-700 text-white'
    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700';

  return (
    <div className="relative flex w-full max-w-lg h-[400px] sm:h-[450px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl">
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-yellow-500 text-black px-4 sm:px-6 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
            Popular
          </div>
        </div>
      )}

      {/* Main Content Section */}
      <div className={`flex flex-col justify-between p-6 sm:p-8 ${cardBgClass} ${textClass} w-[63%] relative z-10`}>
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">{name}</h2>
          <p className="text-white/80 text-sm sm:text-base mb-4 sm:mb-8">{description}</p>
          
          {/* Features List */}
          <ul className="space-y-2 sm:space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full mr-2 sm:mr-4 flex-shrink-0"></div>
                <span className="text-sm sm:text-base">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Price Section */}
        <div className="mt-4 sm:mt-8">
          {/* Price Display */}
          <div className="mb-4 sm:mb-6">
            <div className="flex items-baseline">
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold">{price}</span>
              {priceSuffix && (
                <span className="text-base sm:text-xl text-white/80 ml-1">{priceSuffix}</span>
              )}
            </div>
          </div>
          
          {/* Get Started Button - Fixed responsive sizing */}
          <button className={`w-full py-3 md:py-4 px-3 sm:px-4 md:px-6 rounded-xl font-semibold transition-all duration-200 hover:scale-[1.02] text-xs sm:text-sm md:text-base ${buttonClass}`}>
            Get started
            <ArrowIcon />
          </button>
        </div>
      </div>
      
      {/* Image Section with centered gap */}
      <div className="w-[35%] relative flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden rounded-r-3xl mx-2">
          <img 
            src={image} 
            alt="Card background" 
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

// Main Pricing Section Component
const PricingCards = () => {
  const plans = [
    {
      name: 'Basic',
      description: 'Great for private individuals',
      features: [
        '1 User',
        'Unlimited Projects', 
        'Download prototypes',
        '1 Gb workspace'
      ],
      price: 'Free',
      priceSuffix: '',
      isPopular: false,
      cardType: 'basic',
      image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
    },
    {
      name: 'Premium',
      description: '14 days free period',
      features: [
        '3 Users',
        'Unlimited Projects',
        'Download prototypes', 
        '100 Gb workspace'
      ],
      price: '$99',
      priceSuffix: '/mo',
      isPopular: true,
      cardType: 'premium',
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    },
    {
      name: 'Enterprise',
      description: 'For large organizations',
      features: [
        'Unlimited Users',
        'Priority Support',
        'Advanced Analytics', 
        '1 Tb workspace',
        'Custom integrations'
      ],
      price: '$299',
      priceSuffix: '/mo',
      isPopular: false,
      cardType: 'enterprise',
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80",
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-blue-100 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      {/* First Row - Basic & Premium */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-12 max-w-6xl w-full mb-4 sm:mb-8">
        {plans.slice(0, 2).map((plan, index) => (
          <div key={index} className="flex-1 flex justify-center">
            <PricingCard plan={plan} />
          </div>
        ))}
      </div>
      
      {/* Second Row - Enterprise (left aligned) */}
      <div className="max-w-6xl w-full flex justify-start">
        <div className="w-full lg:w-1/2 flex justify-center">
          <PricingCard plan={plans[2]} />
        </div>
      </div>
    </div>
  );
};

export default PricingCards;