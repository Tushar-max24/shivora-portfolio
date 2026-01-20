import React, { useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal.ts';

const Contact: React.FC = () => {
  const contactRef = useRef<HTMLDivElement>(null);
  const { isVisible } = useReveal(contactRef);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    const { name, value } = target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send email using Formspree (free service)
      const formDataObj = {
        name: formData.name,
        email: formData.email,
        project: formData.project,
        subject: 'Project Inquiry from Shivora AI Website',
        to: 'shivora.ai18@gmail.com'
      };
      
      const response = await fetch('https://formspree.io/f/xgoozkdl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formDataObj)
      });
      
      if (response.ok) {
        setSubmitMessage('Thank you! Your project inquiry has been sent successfully. We\'ll get back to you within 24 hours.');
        setFormData({ name: '', email: '', project: '' });
        setTimeout(() => setSubmitMessage(''), 5000);
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Email send error:', error);
      setSubmitMessage('Sorry, there was an error sending your message. Please try again or contact us directly at shivora.ai18@gmail.com');
      setTimeout(() => setSubmitMessage(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickContact = (method: 'email' | 'whatsapp') => {
    const subject = encodeURIComponent('Project Inquiry from Shivora AI Website');
    const body = encodeURIComponent(`Hi Shivora AI Team,\n\nI'm interested in discussing a project with you. Here are the details:\n\nProject Type: ${formData.project || 'Not specified'}\nName: ${formData.name || 'Not provided'}\nEmail: ${formData.email || 'Not provided'}\n\n[Additional details here]\n\nBest regards,\n${formData.name || '[Your Name]'}`);
    
    if (method === 'email') {
      window.open(`https://mail.google.com/mail/?view=cm&to=shivora.ai18@gmail.com&su=${subject}&body=${body}`, '_blank');
    } else {
      window.open(`https://wa.me/919509211603?text=${encodeURIComponent(`Hi Shivora AI! I'm interested in discussing a project with you. I found your website and would like to know more about your services.`)}`, '_blank');
    }
  };

  return (
    <section
      ref={contactRef}
      id="contact"
      className={`section relative overflow-hidden reveal ${isVisible ? 'active' : ''}`}
    >
      {/* Enhanced background with multiple orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-transparent rounded-full animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-accent/10 to-transparent rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-500/5 to-transparent rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-8">
              <span className="gradient-text">Let's Build Your Vision</span>
            </h2>
            <p className="text-2xl md:text-3xl text-text-secondary mb-6 max-w-4xl mx-auto leading-relaxed">
              Transform your ideas into powerful AI-driven solutions with our expert team
            </p>
            <div className="flex items-center justify-center gap-8 text-text-muted">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm">Available 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span className="text-sm">Fast Response</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="text-accent">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-sm">Free Consultation</span>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className={`reveal-stagger-1 ${isVisible ? 'active' : ''}`}>
              <div className="bg-bg-primary/50 backdrop-blur-xl rounded-3xl p-8 border border-accent/20">
                <h3 className="text-2xl font-bold text-white mb-8">Start Your Project</h3>
                
                {submitMessage ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="text-green-500">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="text-xl text-green-500 font-medium">{submitMessage}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-accent/20 rounded-xl text-white placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-accent/20 rounded-xl text-white placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Project Idea</label>
                      <textarea
                        name="project"
                        value={formData.project}
                        onChange={handleInputChange}
                        rows={4}
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-accent/20 rounded-xl text-white placeholder-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 resize-none"
                        placeholder="Describe your project idea..."
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn btn-primary text-lg py-4 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center gap-3">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Sending...</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-3">
                          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-white">
                            <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span>Send Project Inquiry</span>
                        </div>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
            
            {/* Quick Contact & Info */}
            <div className={`space-y-8 reveal-stagger-2 ${isVisible ? 'active' : ''}`}>
              {/* Quick Contact Options */}
              <div className="bg-bg-primary/50 backdrop-blur-xl rounded-3xl p-8 border border-accent/20">
                <h3 className="text-2xl font-bold text-white mb-8">Quick Contact</h3>
                <div className="space-y-4">
                  <button
                    onClick={() => handleQuickContact('email')}
                    className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-accent/20 to-accent/10 rounded-xl hover:from-accent/30 hover:to-accent/20 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-accent to-accent-light rounded-full flex items-center justify-center">
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-white">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-white">Email Us</div>
                      <div className="text-sm text-text-muted">shivora.ai18@gmail.com</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => handleQuickContact('whatsapp')}
                    className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-green-500/20 to-green-600/10 rounded-xl hover:from-green-500/30 hover:to-green-600/20 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-white">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.119-.58-2.137-1.162-1.018-.582-1.705-.892-1.992-.897-.297-.005-.596-.005-.892.024-.297.03-.644.26-.967.688-.323.428-.644 1.018-.644 1.018s-1.119 2.036-1.119 2.036c-.149.248-.149.447 0 .644.149.199.892.742 2.036 1.119 2.036.149.199.297.447.447.644.149.199.297.447.149.644 0 .199-.149.892-.742 1.705-.892 1.992-.149.297-.149.496-.297.644-.149.149-.347.149-.644 0-.297-.149-.892-.742-1.705-.892-1.992-.149-.297-.149-.496-.297-.644-.149-.149-.347-.149-.644 0-.297.149-.892.742-1.705.892-1.992.149-.297.149-.496.297-.644.149-.149.347-.149.644 0 .297.149.892.742 1.705.892 1.992.149.297.149.496.297.644.149.149.347.149.644 0 .297-.149.892-.742 1.705-.892 1.992z"/>
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 2.04.715 3.914 1.906 5.382L2.036 22l4.618-1.382C8.124 21.715 9.988 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.839 0-3.543-.5-5.025-1.367l-3.632 1.091 1.091-3.632C3.5 15.543 3 13.839 3 12c0-4.971 4.029-9 9-9s9 4.029 9 9-4.029 9-9 9z"/>
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-white">WhatsApp</div>
                      <div className="text-sm text-text-muted">+91 95092 11603</div>
                    </div>
                  </button>
                </div>
              </div>
              
              {/* Why Choose Us */}
              <div className="bg-bg-primary/50 backdrop-blur-xl rounded-3xl p-8 border border-accent/20">
                <h3 className="text-2xl font-bold text-white mb-8">Why Choose Shivora AI</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">⚡</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">Lightning Fast Delivery</div>
                      <div className="text-sm text-text-muted">Projects delivered in record time</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">🎯</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">Targeted Solutions</div>
                      <div className="text-sm text-text-muted">Custom AI solutions for your needs</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">🔒</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">Enterprise Security</div>
                      <div className="text-sm text-text-muted">Bank-level data protection</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">💰</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">Competitive Pricing</div>
                      <div className="text-sm text-text-muted">Premium solutions at fair prices</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
