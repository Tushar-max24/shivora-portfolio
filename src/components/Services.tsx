import React, { useRef } from 'react';
import { useReveal } from '../hooks/useReveal.ts';

const Services: React.FC = () => {
  const servicesRef = useRef<HTMLDivElement>(null);
  const { isVisible } = useReveal(servicesRef);

  const services = [
    {
      icon: '🤖',
      title: 'AI-Powered Applications',
      description: 'Intelligent applications with machine learning capabilities that adapt and evolve with user needs.',
      delay: 'reveal-stagger-1'
    },
    {
      icon: '📱',
      title: 'Mobile & Web Development',
      description: 'Scalable cross-platform solutions built with modern frameworks and best practices.',
      delay: 'reveal-stagger-2'
    },
    {
      icon: '⚙️',
      title: 'Intelligent Automation & APIs',
      description: 'Custom APIs and automation systems that streamline workflows and enhance productivity.',
      delay: 'reveal-stagger-3'
    },
    {
      icon: '🎨',
      title: 'UI/UX & Product Design',
      description: 'Beautiful, intuitive interfaces that prioritize user experience and business goals.',
      delay: 'reveal-stagger-4'
    }
  ];

  return (
    <section
      ref={servicesRef}
      id="services"
      className={`section reveal ${isVisible ? 'active' : ''}`}
    >
      <div className="container">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-center mb-20">
          What we do
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`card ${service.delay} ${isVisible ? 'active' : ''}`}
            >
              <div className="text-4xl mb-6 text-center">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-text-secondary leading-relaxed text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
