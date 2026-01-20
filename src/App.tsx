import React, { useEffect, useState } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Services from './components/Services.tsx';
import Work from './components/Work.tsx';
import Why from './components/Why.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import LoadingScreen from './components/LoadingScreen.tsx';
import Cursor from './components/Cursor.tsx';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text">
      <LoadingScreen isLoading={isLoading} />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Why />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
