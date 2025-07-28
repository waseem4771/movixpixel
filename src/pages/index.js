import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Sidebar } from '../components/Navbar/Sidebar';
import { HeroSection } from '../components/HeroSection/HeroSection';

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onMenuClick={handleMenuClick} isMenuOpen={isMenuOpen} />
      <Sidebar isOpen={isMenuOpen} onClose={handleMenuClose} />
      
      <main className="pt-20">
        <HeroSection />
        
        {/* Additional content sections for scroll demonstration */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((item) => (
                <div key={item} className="bg-card p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold mb-4">Service {item}</h3>
                  <p className="text-muted-foreground">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">About Us</h2>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-muted-foreground mb-8">
                We are a creative digital agency focused on delivering exceptional experiences through innovative design and technology.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-accent-blue/10 to-accent-teal/10 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To create digital solutions that inspire and engage users while delivering measurable results for our clients.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-accent-teal/10 to-primary/10 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To be the leading digital agency that transforms ideas into impactful digital experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-xl text-muted-foreground mb-8">
                Ready to start your next project? Get in touch with us today!
              </p>
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors">
                Let's Talk
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;