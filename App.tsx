import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Innovation from './components/Innovation';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Career from './components/Career';
import CTASection from './components/CTASection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-primary text-slate-300 selection:bg-accent selection:text-primary overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Innovation />
        <WhyChooseUs />
        <Portfolio />
        <Career />
        <CTASection />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;