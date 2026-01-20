import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  isLoading: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('Initializing');

  useEffect(() => {
    if (!isLoading) return;

    const texts = ['Initializing', 'Loading components', 'Optimizing experience', 'Almost ready'];
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 30;
        if (newProgress >= 100) {
          clearInterval(interval);
          return 100;
        }
        return newProgress;
      });
    }, 200);

    const textInterval = setInterval(() => {
      setText((prev) => {
        const currentIndex = texts.indexOf(prev);
        return texts[(currentIndex + 1) % texts.length];
      });
    }, 500);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, [isLoading]);

  return (
    <div className={`loading-screen ${!isLoading ? 'hidden' : ''} flex flex-col items-center justify-center`}>
      {/* Premium loader with multiple rings */}
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-border border-t-accent rounded-full animate-spin" />
        <div className="absolute inset-2 border-4 border-border border-t-accent-light rounded-full animate-spin" 
             style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        <div className="absolute inset-4 border-4 border-border border-t-white/30 rounded-full animate-spin" 
             style={{ animationDuration: '2s' }} />
        
        {/* Center glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="w-64 h-1 bg-border rounded-full overflow-hidden mb-6">
        <div 
          className="h-full bg-gradient-to-r from-accent to-accent-light transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Loading text */}
      <div className="text-center">
        <p className="text-text-secondary text-sm font-medium animate-pulse">
          {text}
        </p>
        <p className="text-text-muted text-xs mt-2">
          {Math.round(progress)}%
        </p>
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
