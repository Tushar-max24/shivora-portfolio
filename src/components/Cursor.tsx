import React, { useEffect, useState } from 'react';

const Cursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Add trail effect
      setTrails(prev => {
        const newTrail = { id: Date.now(), x: e.clientX, y: e.clientY };
        return [...prev.slice(-4), newTrail];
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        className="cursor"
        style={{
          transform: `translate(${position.x - 12}px, ${position.y - 12}px)`,
        }}
      />
      
      {/* Trail effects */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            width: `${20 - index * 3}px`,
            height: `${20 - index * 3}px`,
            transform: 'translate(-50%, -50%)',
            opacity: 0.3 - index * 0.05,
          }}
        />
      ))}
    </>
  );
};

export default Cursor;
