import React, { useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal.ts';

const Work: React.FC = () => {
  const workRef = useRef<HTMLDivElement>(null);
  const { isVisible } = useReveal(workRef);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const projects = [
    {
      title: 'AgriVaani 🌾🤖',
      description: 'AI-Powered Smart Agriculture Advisory Platform. AgriVaani is an intelligent agriculture advisory system designed to assist farmers with data-driven decision making. The platform leverages AI models to analyze crop data, environmental factors, and weather patterns to deliver actionable insights that improve yield, efficiency, and sustainability.',
      tech: ['AI/ML', 'Flutter', 'Firebase', 'REST APIs', 'Weather APIs'],
      liveUrl: 'https://drive.google.com/file/d/1oFogK9gkZDUAFfQVxrSlQfZcEMIawSRm/view?usp=sharing',
      githubUrl: 'https://github.com/Tushar-max24/agrivaani-backend',
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'SCCMS – Smart Campus Cleanliness Management System🏫',
      description: 'Digital Cleanliness Reporting & Monitoring System. SCCMS is a smart campus solution that enables students and staff to report cleanliness and maintenance issues in real time. The system streamlines issue tracking, notifications, and resolution workflows, helping institutions maintain cleaner and more efficient campus environments.',
      tech: ['Flutter', 'Firebase', 'Cloud Firestore', 'QR Code Integration', 'Android'],
      liveUrl: 'https://drive.google.com/drive/folders/1UiNfWMaMYXbwYTELG1VgiGxzgU2XemLw?usp=sharing',
      githubUrl: 'https://github.com/Tushar-max24/sccms_app',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Aroma-V1🍽️🤖',
      description: 'AI-Enabled Restaurant & Food Operations Platform. Aroma-V1 is an AI-powered restaurant management system that focuses on ingredient analysis, operational efficiency, and intelligent food decision support. The platform integrates AI services to analyze food data and optimize restaurant workflows for better productivity.',
      tech: ['Flutter', 'AI APIs', 'RESTful Services', 'Firebase', 'Cloud Storage'],
      liveUrl: 'https://drive.google.com/drive/folders/1YAbB3HBAxcoijc38T995zRryVJDRXdUx?usp=sharing',
      githubUrl: 'https://github.com/Tushar-max24/Aroma-V1',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Crypto Alpha System📊🤖',
      description: 'AI-Driven Cryptocurrency Market Analysis Platform. Crypto Alpha System is a modern web platform designed to analyze cryptocurrency market trends using intelligent data processing and predictive insights. It presents real-time market data through a clean dashboard, helping users make informed trading decisions.',
      tech: ['React', 'JavaScript', 'Market APIs', 'AI Analytics', 'Vercel'],
      liveUrl: 'https://crypto-alpha-task.vercel.app/',
      githubUrl: 'https://github.com/Tushar-max24/crypto-alpha-task',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Brainwave AI🧠🤖',
      description: 'Advanced AI Research & Experimentation Platform. Brainwave AI is an experimental project focused on exploring advanced artificial intelligence concepts, intelligent system workflows, and human-machine interaction. It serves as a foundation for research, prototyping, and future AI-driven applications.',
      tech: ['Python', 'AI/ML Concepts', 'Neural Network Models', 'Research Frameworks'],
      liveUrl: 'https://github.com/Tushar-max24/brainwave_ai',
      githubUrl: 'https://github.com/Tushar-max24/brainwave_ai',
      color: 'from-pink-500 to-rose-600'
    },
    {
      title: 'TrendHive Commerce🛒📱',
      description: 'Scalable E-Commerce Web Platform. TrendHive Commerce is a modern e-commerce platform built with a focus on performance, scalability, and user experience. It supports seamless product browsing, responsive design, and a smooth shopping flow optimized for modern web users.',
      tech: ['React', 'JavaScript', 'CSS', 'API Integration', 'Vercel'],
      liveUrl: 'https://trend-hive-commerce.vercel.app/',
      githubUrl: 'https://github.com/Tushar-max24/TrendHive-commerce',
      color: 'from-yellow-500 to-amber-600'
    },
    {
      title: 'Book Inventory UI📚',
      description: 'Web-Based Book Inventory Management Interface. Book Inventory UI is a lightweight and efficient web application designed to manage and track book inventory records. The platform emphasizes simplicity, speed, and usability, making it ideal for small libraries or inventory systems.',
      tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      liveUrl: 'https://tushar-max24.github.io/book-inventory-ui/',
      githubUrl: 'https://github.com/Tushar-max24/book-inventory-ui',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      title: 'Weather Dashboard🌦️',
      description: 'Real-Time Weather Monitoring Web Application. Weather Dashboard is a responsive web application that provides real-time weather data, forecasts, and location-based climate insights. The platform integrates external weather APIs to deliver accurate and visually clear weather information.',
      tech: ['JavaScript', 'Weather APIs', 'HTML', 'CSS', 'Vercel'],
      liveUrl: 'https://weather-dashboard-tushar.vercel.app/',
      githubUrl: 'https://github.com/Tushar-max24/weather-dashboard',
      color: 'from-sky-500 to-blue-600'
    }
  ];
  
  const handleProjectClick = (index: number) => {
    if (expandedProject === index) {
      setExpandedProject(null);
    } else {
      setExpandedProject(index);
    }
  };

  const handleLiveUrlClick = (project: any, e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
  };

  const handleBackdropClick = () => {
    setExpandedProject(null);
  };

  const handleCardClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    handleProjectClick(index);
  };

  // Show only first 4 projects initially, all 8 when expanded
  const displayedProjects = showAllProjects ? projects : projects.slice(0, 4);

  return (
    <section
      ref={workRef}
      id="work"
      className={`section bg-bg-secondary reveal ${isVisible ? 'active' : ''}`}
    >
      <div className="container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
            <span className="gradient-text">Selected work</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Explore our portfolio of innovative AI-powered solutions and cutting-edge digital products
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedProjects.map((project, index) => (
            <div
              key={index}
              className={`work-item group reveal ${isVisible ? 'active' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={(e) => handleCardClick(e, index)}
            >
              {/* Project header with gradient accent */}
              <div className={`h-2 bg-gradient-to-r ${project.color} rounded-t-3xl transition-all duration-500 ${
                hoveredProject === index ? 'opacity-100' : 'opacity-60'
              }`} />
              
              <div className="p-6">
                <div className="flex flex-col h-full">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3 transition-colors duration-300 group-hover:text-accent-light">
                      {project.title}
                    </h3>
                    <p className={`text-text-secondary leading-relaxed text-sm mb-4 line-clamp-2`}>
                      {project.description.substring(0, 80) + '...'}
                    </p>
                    
                    {/* Tech tags with enhanced styling */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex} 
                          className="tech-tag text-xs"
                          style={{
                            animationDelay: `${techIndex * 50}ms`
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                 
                  {/* Action buttons */}
                  <div className="flex items-center justify-end mt-auto">
                    <button
                      onClick={(e) => handleLiveUrlClick(project, e)}
                      className={`w-10 h-10 bg-gradient-to-r ${project.color} rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg hover:scale-125`}
                      title="View Live Project"
                    >
                      <svg
                        width="16"
                        height="16"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="text-white"
                      >
                        <path
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Subtle glow effect on hover */}
              {hoveredProject === index && (
                <div 
                  className="absolute inset-0 rounded-3xl opacity-20 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${project.color.split(' ')[0].replace('from-', '')}, ${project.color.split(' ')[1].replace('to-', '')})`,
                    filter: 'blur(20px)',
                    zIndex: -1
                  }}
                />
              )}
              
              {/* Expand/Collapse indicator */}
              <div className="absolute top-2 right-2 text-xs text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Click to expand
              </div>
            </div>
          ))}
        </div>
        
        {/* Expanded Project Modal */}
        {expandedProject !== null && (
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={handleBackdropClick}
          >
            <div 
              className="bg-bg-primary rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-accent/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {projects.map((project, index) => (
                expandedProject === index && (
                  <div key={index} className="p-8">
                    {/* Project header */}
                    <div className={`h-2 bg-gradient-to-r ${project.color} rounded-t-3xl mb-6`} />
                    
                    <div className="flex items-start justify-between mb-6">
                      <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                      <button
                        onClick={() => setExpandedProject(null)}
                        className="text-text-muted hover:text-white transition-colors duration-300"
                      >
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                          <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                    
                    {/* Full description */}
                    <p className="text-lg text-text-secondary leading-relaxed mb-8">
                      {project.description}
                    </p>
                    
                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-3 mb-8">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex} 
                          className="tech-tag text-sm px-4 py-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Action buttons */}
                    <div className="flex gap-4">
                      <button
                        onClick={(e) => handleLiveUrlClick(project, e)}
                        className={`btn btn-primary flex items-center gap-3 px-8 py-4 ${project.color}`}
                      >
                        <svg
                          width="20"
                          height="20"
                          fill="none"
                          viewBox="0 0 24 24"
                          className="text-white"
                        >
                          <path
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        View Live Project
                      </button>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        )}
        
        {/* View all projects button */}
        <div className="text-center mt-16">
          <button
            onClick={() => setShowAllProjects(!showAllProjects)}
            className="btn btn-secondary group"
          >
            <span className="relative z-10">{showAllProjects ? 'Show Less' : 'View all projects'}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-light/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Work;
