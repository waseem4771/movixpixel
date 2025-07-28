

// // MainLayout.jsx
// import { useState } from 'react';
// import Navbar from '../Navbar/Navbar';
// import { Sidebar } from '../Navbar/Sidebar';
// import HeroSection from '../HeroSection/HeroSection';
// import Hero from '../HeroSection/Hero';
// import PortfolioSection from '../HeroSection/PortfolioSection';
// import ServicesGrid from '../ServicesGrid/ServicesGrid';
// import ExploreMovix from '../ExploreMovix/ExploreMovix';
// import ScrollingBanner from '../ScrollingBanner/ScrollingBanner';
// import BusinessGrowthHero from '../BusinessGrowthHero/BusinessGrowthHero.jsx';
// import ServicesIntegration from '../BusinessGrowthHero/ServicesIntegration.jsx';
// import MarqueeFooter from '../MarqueeFooter/MarqueeFooter.jsx';
// import TestimonialsSection from '../TestimonialsSection/TestimonialsSection.jsx';
// import PartnersSection from '../PartnersSection/PartnersSection.jsx';
// import ContactSection from '../ContactSection/ContactSection.jsx';
// import Footer from '../Footer/Footer.jsx';

// const MainLayout = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [currentBgImage, setCurrentBgImage] = useState('/images/Hero/mhero3.jpg');

//   const handleMenuClick = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const handleMenuClose = () => {
//     setIsMenuOpen(false);
//   };

//   const handleBgChange = (bgImage) => {
//     setCurrentBgImage(bgImage);
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar 
//         onMenuClick={handleMenuClick} 
//         isMenuOpen={isMenuOpen} 
//         currentBgImage={currentBgImage} 
//       />
//       <Sidebar isOpen={isMenuOpen} onClose={handleMenuClose} />
      
//       <main className="pt-20">
//         <HeroSection onBgChange={handleBgChange} />
       
//       </main>
//       <Hero/>
//       <PortfolioSection/>
//       <ServicesGrid/>
//       <ExploreMovix/>
//       <ScrollingBanner/>
//       <BusinessGrowthHero/>
//       <ServicesIntegration/>
//       <MarqueeFooter/>
//       <TestimonialsSection/>
//       <PartnersSection/>
//       <ContactSection/>
//       <Footer/>
//     </div>
//   );
// };

// export default MainLayout;












import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import { Sidebar } from '../Navbar/Sidebar';
import HeroSection from '../HeroSection/HeroSection';
import Hero from '../HeroSection/Hero';
import PortfolioSection from '../HeroSection/PortfolioSection';
import ServicesGrid from '../ServicesGrid/ServicesGrid';
import ExploreMovix from '../ExploreMovix/ExploreMovix';
import ScrollingBanner from '../ScrollingBanner/ScrollingBanner';
import BusinessGrowthHero from '../BusinessGrowthHero/BusinessGrowthHero.jsx';
import ServicesIntegration from '../BusinessGrowthHero/ServicesIntegration.jsx';
import MarqueeFooter from '../MarqueeFooter/MarqueeFooter.jsx';
import TestimonialsSection from '../TestimonialsSection/TestimonialsSection.jsx';
import PartnersSection from '../PartnersSection/PartnersSection.jsx';
import ContactSection from '../ContactSection/ContactSection.jsx';
import Footer from '../Footer/Footer.jsx';

const MainLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentBgImage, setCurrentBgImage] = useState('/images/Hero/mhero3.jpg');

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  const handleBgChange = (bgImage) => {
    setCurrentBgImage(bgImage);
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar 
        onMenuClick={handleMenuClick} 
        isMenuOpen={isMenuOpen} 
        currentBgImage={currentBgImage} 
      />
      <Sidebar isOpen={isMenuOpen} onClose={handleMenuClose} />
      
      <main className="pt-20">
        {/* Outlet for nested routes */}
        <Outlet />
        
        {/* Only show these sections on home page */}
        {window.location.pathname === '/' && (
          <>
            <HeroSection onBgChange={handleBgChange} />
            <Hero />
            <PortfolioSection />
            <ServicesGrid />
            <ExploreMovix />
            <ScrollingBanner />
            <BusinessGrowthHero />
            <ServicesIntegration />
            <MarqueeFooter />
            <TestimonialsSection />
            <PartnersSection />
            <ContactSection />
          </>
        )}
      </main>
      
      {/* Footer shows on all pages */}
      <Footer />
    </div>
  );
};

export default MainLayout;