import React, { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on desktop pointer devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div 
      className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out hidden lg:block"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div 
        className={`rounded-full transition-all duration-300 flex items-center justify-center ${
          isHovered
            ? 'w-12 h-12 bg-sky-500/20 border-2 border-sky-400 backdrop-blur-sm'
            : 'w-6 h-6 bg-evans-blue/40 border border-sky-400/60'
        }`}
      >
        {isHovered && (
          <span className="text-[9px] font-extrabold text-sky-200 uppercase tracking-tighter">View</span>
        )}
      </div>
    </div>
  );
}
