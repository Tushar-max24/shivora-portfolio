import React, { useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal.ts';
import AnimatedCounter from './AnimatedCounter.tsx';

const Why: React.FC = () => {
  const whyRef = useRef<HTMLDivElement>(null);
  const { isVisible } = useReveal(whyRef);
  const [hoveredReason, setHoveredReason] = useState<number | null>(null);

  const reasons = [
    {
      icon: '🧠',
      title: 'AI-First Innovation',
      description: 'Cutting-edge artificial intelligence at the core of every solution',
      features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics'],
      stats: { value: 95, label: 'AI Accuracy Rate' },
      delay: 'reveal-stagger-1',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: '🎨',
      title: 'Design Excellence',
      description: 'World-class user experiences that delight and convert',
      features: ['UI/UX Design', 'Responsive Layouts', 'Micro-interactions', 'Accessibility'],
      stats: { value: 100, label: 'Client Satisfaction' },
      delay: 'reveal-stagger-2',
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: '⚡',
      title: 'Enterprise Scale',
      description: 'Robust architecture that scales with your ambition',
      features: ['Cloud Infrastructure', 'Auto-scaling', 'Load Balancing', 'CDN Integration'],
      stats: { value: 99.9, label: 'Uptime SLA' },
      delay: 'reveal-stagger-3',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: '🚀',
      title: 'Proven Impact',
      description: 'Measurable results that drive business growth',
      features: ['ROI Optimization', 'Performance Metrics', 'User Analytics', 'A/B Testing'],
      stats: { value: 300, label: 'Performance Boost' },
      delay: 'reveal-stagger-4',
      color: 'from-green-500 to-emerald-600'
    }
  ];

  return (
    <section
      ref={whyRef}
      className={`section bg-bg-secondary reveal ${isVisible ? 'active' : ''}`}
    >
      <div className="container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
            <span className="gradient-text">Why Choose Shivora AI</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            We combine cutting-edge technology with strategic thinking to deliver solutions that transform businesses and exceed expectations
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`text-center ${reason.delay} ${isVisible ? 'active' : ''}`}
              onMouseEnter={() => setHoveredReason(index)}
              onMouseLeave={() => setHoveredReason(null)}
            >
              <div className="relative mb-8">
                <div className={`w-28 h-28 mx-auto bg-gradient-to-r ${reason.color} rounded-full flex items-center justify-center text-5xl shadow-2xl shadow-accent/30 hover:scale-110 transition-all duration-500 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse-slow" />
                  <span className="relative z-10">{reason.icon}</span>
                </div>
                {hoveredReason === index && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce">
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                      <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4">
                {reason.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {reason.description}
              </p>
              
              {/* Stats counter */}
              <div className="mb-6">
                <AnimatedCounter 
                  end={reason.stats.value} 
                  suffix={reason.stats.label.includes('%') ? '%' : reason.stats.label.includes('Boost') ? '%' : ''}
                  duration={2000}
                  className="text-2xl font-bold gradient-text mb-1"
                />
                <div className="text-sm text-text-muted">{reason.stats.label}</div>
              </div>
              
              {/* Features list */}
              <div className="space-y-2">
                {reason.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional trust indicators */}
        <div className="text-center">
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-bg-primary rounded-2xl border border-accent/20">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-text-secondary">Active Development</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="text-sm text-text-secondary">Premium Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span className="text-sm text-text-secondary">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Why;
