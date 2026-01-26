import React from 'react';

const BackgroundTennisAnimation = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-20 md:opacity-30">
      {/* Container for the animation */}
      <div className="absolute inset-y-0 right-0 w-full h-full flex items-center">
        
        {/* The Tennis Ball */}
        <div className="absolute w-8 h-8 md:w-12 md:h-12 animate-tennis-ball" style={{ right: '10%' }}>
           <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
             {/* Ball Body */}
             <circle cx="50" cy="50" r="48" fill="#d4e157" stroke="#aadd22" strokeWidth="2" />
             {/* Seams */}
             <path d="M 20 20 Q 50 50 80 20" stroke="white" strokeWidth="6" fill="none" />
             <path d="M 20 80 Q 50 50 80 80" stroke="white" strokeWidth="6" fill="none" />
           </svg>
        </div>

        {/* The Racket (positioned on the right) */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4">
          <svg viewBox="0 0 200 300" className="w-24 h-36 md:w-[200px] md:h-[300px] animate-racket-hit">
             {/* Handle */}
             <rect x="90" y="200" width="20" height="100" rx="5" fill="#333" />
             {/* Frame */}
             <ellipse cx="100" cy="100" rx="80" ry="100" stroke="#333" strokeWidth="10" fill="none" />
             {/* Strings (simplified grid) */}
             <path d="M 60 40 V 160" stroke="#ddd" strokeWidth="2" />
             <path d="M 100 20 V 180" stroke="#ddd" strokeWidth="2" />
             <path d="M 140 40 V 160" stroke="#ddd" strokeWidth="2" />
             <path d="M 40 80 H 160" stroke="#ddd" strokeWidth="2" />
             <path d="M 25 120 H 175" stroke="#ddd" strokeWidth="2" />
             <path d="M 40 160 H 160" stroke="#ddd" strokeWidth="2" />
          </svg>
        </div>

      </div>
    </div>
  );
};

export default BackgroundTennisAnimation;
