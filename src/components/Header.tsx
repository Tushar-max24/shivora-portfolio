import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['about', 'work', 'services', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'about', icon: '🏢', label: 'About' },
    { id: 'work', icon: '💼', label: 'Work' },
    { id: 'services', icon: '⚙️', label: 'Services' },
    { id: 'contact', icon: '📧', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'glass-strong py-4 shadow-lg' 
          : 'py-6'
      }`}
    >
      <div className="container flex justify-between items-center">
        <div 
          className="flex items-center space-x-2 cursor-pointer transition-all duration-300 hover:scale-105"
          onClick={() => scrollToSection('hero')}
        >
          <img 
            src="/logo.png" 
            alt="Shivora AI Logo" 
            className="h-6 md:h-7 w-auto object-contain"
          />
          <div className="text-xl md:text-2xl font-bold font-display text-white">
            <span className="gradient-text">Shivora</span> AI
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`group relative flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-accent/20 text-accent-light'
                  : 'text-text-secondary hover:text-text hover:bg-white/5'
              }`}
            >
              <span className="text-lg transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </span>
              <span className="font-medium">{item.label}</span>
              {activeSection === item.id && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full animate-pulse" />
              )}
            </button>
          ))}
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button className="p-2 rounded-lg glass hover:bg-white/10 transition-colors duration-300">
            <div className="w-6 h-0.5 bg-white mb-1.5 transition-all duration-300" />
            <div className="w-6 h-0.5 bg-white mb-1.5 transition-all duration-300" />
            <div className="w-6 h-0.5 bg-white transition-all duration-300" />
          </button>
        </div>
      </div>
      
      {/* Animated bottom border */}
      <div 
        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent to-accent-light transition-all duration-500 ${
          isScrolled ? 'w-full' : 'w-0'
        }`}
      />
    </nav>
  );
};

export default Header;
