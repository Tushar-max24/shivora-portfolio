import React, { useRef, useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal.ts';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { isVisible } = useReveal(heroRef);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className={`min-h-screen flex items-center justify-center relative overflow-hidden reveal ${
        isVisible ? 'active' : ''
      }`}
    >
      {/* Enhanced background with parallax effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-bg via-bg-secondary to-bg opacity-50" />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 122, 255, 0.1) 0%, transparent 50%)`,
          }}
        />
      </div>
      
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
        }} />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-8 animate-fade-in-up">
            <span className="inline-block reveal-stagger-1">Building</span>{' '}
            <span className="gradient-text inline-block reveal-stagger-2">intelligent</span>
            <br className="reveal-stagger-3" />
            <span className="inline-block reveal-stagger-4">digital products</span>
            <br className="reveal-stagger-5" />
            <span className="inline-block reveal-stagger-6">powered by</span>{' '}
            <span className="gradient-text inline-block reveal-stagger-7">AI</span>.
          </h1>
          
          <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed reveal-stagger-8">
            Shivora AI is a product-focused startup crafting scalable mobile,
            web, and AI-driven solutions for real-world impact.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => scrollToSection('work')}
              className="btn btn-primary animate-shimmer relative overflow-hidden group"
            >
              <span className="relative z-10">View Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn btn-secondary group"
            >
              <span className="relative z-10">Contact</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Enhanced floating elements with parallax */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-float" 
           style={{ 
             animationDelay: '0s',
             transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px)`
           }} />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent-light/20 rounded-full blur-xl animate-float" 
           style={{ 
             animationDelay: '1s',
             transform: `translate(${-mousePosition.x * 0.03}px, ${-mousePosition.y * 0.03}px)`
           }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full blur-lg animate-bounce-subtle" 
           style={{ 
             animationDelay: '2s',
             transform: `translate(${mousePosition.x * 0.04}px, ${mousePosition.y * 0.04}px)`
           }} />
      
      {/* Additional decorative elements */}
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent rounded-full animate-pulse-slow" />
      <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-accent-light rounded-full animate-pulse-slow" 
           style={{ animationDelay: '1s' }} />
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-subtle">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
