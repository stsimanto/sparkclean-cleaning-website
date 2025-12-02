import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen font-sans text-primary bg-cream">
      <Navbar />
      
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyChooseUs />
        <Pricing />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
};

export default App;