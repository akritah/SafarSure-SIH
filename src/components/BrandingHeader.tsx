import React from 'react';

const BrandingHeader: React.FC = () => {
  return (
    <div className="text-center mb-8 relative">
      {/* Glow effect */}
      <div className="absolute inset-0 blur-xl opacity-30">
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-500 via-white to-green-600 bg-clip-text text-transparent">
          SafarSure
        </h1>
      </div>
      
      {/* Main branding */}
      <div className="relative z-10">
        <div className="flex items-center justify-center mb-2">
          {/* Ashoka Chakra Icon */}
          <div className="mr-3 relative">
            <svg
              width="32"
              height="32"
              viewBox="0 0 100 100"
              className="text-blue-900 drop-shadow-lg"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle
                cx="50"
                cy="50"
                r="8"
                fill="currentColor"
              />
              {/* 24 spokes */}
              {Array.from({ length: 24 }, (_, i) => {
                const angle = (i * 360) / 24;
                const radian = (angle * Math.PI) / 180;
                const x1 = 50 + 15 * Math.cos(radian);
                const y1 = 50 + 15 * Math.sin(radian);
                const x2 = 50 + 40 * Math.cos(radian);
                const y2 = 50 + 40 * Math.sin(radian);
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>
          </div>
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-500 via-white to-green-600 bg-clip-text text-transparent drop-shadow-2xl filter">
            <span className="text-shadow-lg" style={{ textShadow: '2px 2px 4px rgba(10, 61, 98, 0.3)' }}>
              SafarSure
            </span>
          </h1>
        </div>
        
        {/* Tagline */}
        <p className="text-blue-900 text-lg md:text-xl italic font-medium drop-shadow-sm opacity-90">
          Travel India, Fearlessly.
        </p>
        
        {/* Decorative underline */}
        <div className="mt-3 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  );
};

export default BrandingHeader;