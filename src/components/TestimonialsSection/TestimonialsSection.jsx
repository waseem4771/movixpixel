import React from 'react';
import { FaStar } from 'react-icons/fa'; // Stars ke liye icon import

// === TABDEELI #1: Cards ko oopar-neeche karne ke liye data mein marginTopClass add ki gayi hai ===
const testimonialsData = [
  {
    name: 'Ibrahim S.',
    rating: 5,
    story: 'Absolutely thrilled with the shopping store website XpertHomes built for us. Professional, user-friendly, and perfectly captures our vision. Highly recommended!',
    marginTopClass: 'lg:mt-0', // Pehla card oopar se start hoga
  },
  {
    name: 'Sania A.',
    rating: 5,
    story: 'They Make my Beautyluxes website\'s full marketing package was the best decision. Their comprehensive approach significantly boosted our online presence and delivered real results. Highly professional and absolutely brilliant!',
    marginTopClass: 'lg:mt-16', // Yeh card thora neeche se start hoga
  },
  {
    name: 'Sami U.',
    rating: 5,
    story: 'the customer suport is excellent ! Thank you Sergey for your quick response and everything you did for me!',
    marginTopClass: 'lg:mt-0',
  },
  {
    name: 'Malaika F.',
    rating: 5,
    story: 'The advertisement for our pizza store was simply outstanding. Their campaign brought in so many new customers! Highly effective and truly professional.',
    marginTopClass: 'lg:mt-12', // Yeh bhi thora neeche se
  },
  {
    name: 'We Power Company',
    rating: 5,
    story: 'Our experience with digital solutions on our website was excellent. They provided innovative strategies that truly boosted our online presence. Highly recommend their expertise!',
    marginTopClass: 'lg:mt-0',
  },
  {
    name: 'Amal Dessert Bakery',
    rating: 5,
    story: 'Handled our graphic content for Amal Dessert Bakery with incredible creativity and professionalism. Their visuals truly made our products stand out! Highly recommend for stunning graphic work.',
    marginTopClass: 'lg:mt-20', // Yeh sabse neeche se
  },
  {
    name: 'New York Pizza House',
    rating: 5,
    story: 'For a complete advertisement and branding package, it exceeded our expectations. Their strategies significantly boosted our visibility and solidified our brand identity. Highly recommend their comprehensive services!',
    marginTopClass: 'lg:mt-0',
  },
  // Baaki cards mein bhi aap yeh class add kar sakte hain
  {
    name: 'Ibrahim S.',
    rating: 5,
    story: 'Absolutely thrilled with the shopping store website XpertHomes built for us. Professional, user-friendly, and perfectly captures our vision. Highly recommended!',
    marginTopClass: 'lg:mt-0', // Pehla card oopar se start hoga
  },
  {
    name: 'Ibrahim S.',
    rating: 5,
    story: 'Absolutely thrilled with the shopping store website XpertHomes built for us. Professional, user-friendly, and perfectly captures our vision. Highly recommended!',
    marginTopClass: 'lg:mt-0', // Pehla card oopar se start hoga
  }
 
];

const TestimonialsSection = () => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar key={i} className={i <= rating ? 'text-yellow-400' : 'text-gray-600'} />
      );
    }
    return stars;
  };

  return (
    <div className="bg-[#121212] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            {renderStars(5)}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            User stories hear what others
            <br />
            love about our <span className="text-cyan-400">Marketing</span>
            <br />
            <span className="text-cyan-400">Services</span>
          </h2>
        </div>

        {/* === TABDEELI #2: Grid ko relative container mein dala gaya hai aur neeche fade-out div add kiya hai === */}
        <div className="relative">
          {/* Testimonials Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <div 
                key={index} 
                // Yahan marginTopClass apply ki gayi hai
                className={`bg-[#1C1C1C] p-8 rounded-2xl shadow-lg flex flex-col break-inside-avoid mb-8 ${testimonial.marginTopClass || ''}`}
              >
                <h3 className="text-xl font-bold mb-2">{testimonial.name}</h3>
                <div className="flex mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {testimonial.story}
                </p>
              </div>
            ))}
          </div>

          {/* Neeche se Fade-out karne wala div */}
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#121212] to-transparent pointer-events-none"></div>
        </div>
        
      </div>
    </div>
  );
};

export default TestimonialsSection;