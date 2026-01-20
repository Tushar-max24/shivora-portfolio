import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-secondary border-t border-border py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-text-muted text-sm">
            © {currentYear} Shivora AI — Coimbatore, India
          </div>
          
          <div className="flex gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-300"
            >
              <span className="text-lg">💼</span>
              <span className="text-sm">LinkedIn</span>
            </a>
            
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-300"
            >
              <span className="text-lg">📷</span>
              <span className="text-sm">Instagram</span>
            </a>
            
            <a
              href="mailto:shivora.ai18@gmail.com"
              className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-300"
            >
              <span className="text-lg">📧</span>
              <span className="text-sm">Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
