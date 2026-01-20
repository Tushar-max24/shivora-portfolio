import React, { useRef } from 'react';
import { useReveal } from '../hooks/useReveal.ts';
import AnimatedCounter from './AnimatedCounter.tsx';

const About: React.FC = () => {
  const aboutRef = useRef<HTMLDivElement>(null);
  const { isVisible } = useReveal(aboutRef);

  return (
    <section
      ref={aboutRef}
      id="about"
      className={`section bg-bg-secondary reveal ${isVisible ? 'active' : ''}`}
    >
      <div className="container">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-center mb-20">
          About Shivora AI
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div className={`reveal-stagger-1 ${isVisible ? 'active' : ''}`}>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              Shivora AI is an early-stage AI & software startup based in Coimbatore, India, 
              specializing in building intelligent digital products that transform ideas into powerful, 
              scalable solutions.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              We partner with ambitious founders and enterprises to design, develop, and deploy 
              AI-powered applications that solve real-world problems and drive meaningful impact.
            </p>
          </div>
          
          <div className={`reveal-stagger-2 ${isVisible ? 'active' : ''}`}>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-light/20 rounded-full blur-xl animate-pulse-slow" />
                  <div className="text-4xl mb-2 relative z-10">🚀</div>
                </div>
                <AnimatedCounter 
                  end={8} 
                  suffix="+" 
                  duration={800}
                  className="text-3xl font-bold text-white mb-2 gradient-text"
                />
                <div className="text-sm text-text-secondary">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-light/20 rounded-full blur-xl animate-pulse-slow" style={{ animationDelay: '0.5s' }} />
                  <div className="text-4xl mb-2 relative z-10">🤖</div>
                </div>
                <AnimatedCounter 
                  end={5} 
                  suffix="+" 
                  duration={900}
                  className="text-3xl font-bold text-white mb-2 gradient-text"
                />
                <div className="text-sm text-text-secondary">AI Solutions</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className={`reveal-stagger-3 ${isVisible ? 'active' : ''}`}>
          <h3 className="text-2xl font-bold text-center mb-12">Our Expertise</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl mb-4">💻</div>
              <h4 className="text-lg font-semibold text-white mb-4">Development</h4>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">TypeScript</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">🧠</div>
              <h4 className="text-lg font-semibold text-white mb-4">AI & ML</h4>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="skill-tag">TensorFlow</span>
                <span className="skill-tag">PyTorch</span>
                <span className="skill-tag">NLP</span>
                <span className="skill-tag">Computer Vision</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">🎨</div>
              <h4 className="text-lg font-semibold text-white mb-4">Design</h4>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="skill-tag">UI/UX</span>
                <span className="skill-tag">Figma</span>
                <span className="skill-tag">Adobe XD</span>
                <span className="skill-tag">Prototyping</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">☁️</div>
              <h4 className="text-lg font-semibold text-white mb-4">Cloud & DevOps</h4>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">CI/CD</span>
                <span className="skill-tag">Kubernetes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
