
import React from 'react';

export const HeartIcon: React.FC<{ className?: string; color?: string }> = ({ className, color = "currentColor" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill={color} 
    className={className} 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export const FloatingHearts: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <div 
          key={i}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${3 + Math.random() * 5}s`,
            opacity: 0.1,
            transform: `scale(${0.5 + Math.random()})`
          }}
        >
          <HeartIcon className="w-8 h-8 text-pink-400" />
        </div>
      ))}
    </div>
  );
};
