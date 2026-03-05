import React from 'react';

const TitleDecoration = ({ className = "", flip = false }: { className?: string, flip?: boolean }) => (
    <svg
        className={`w-20 h-12 md:w-28 md:h-16 opacity-90 ${className}`}
        viewBox="100 0 140 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: flip ? 'scaleX(-1)' : 'none' }}
    >
        <defs>
            <linearGradient id="pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e40af" />
                <stop offset="50%" stopColor="#3599CC" />
                <stop offset="100%" stopColor="#43A6D8" stopOpacity="0" />
            </linearGradient>
        </defs>

        {/* Background shadow line */}
        <path
            d="M 100 55 L 120 55 
         L 125 40 L 132 70 L 140 10 L 148 80 L 155 55 
         L 175 55 
         L 180 45 L 185 65 L 192 35 L 200 75 L 208 55 
         L 240 55"
            stroke="#1e3a8a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.2"
        />

        {/* Main Pulse Line */}
        <path
            d="M 100 55 L 120 55 
         L 125 40 L 132 70 L 140 10 L 148 80 L 155 55 
         L 175 55 
         L 180 45 L 185 65 L 192 35 L 200 75 L 208 55 
         L 240 55"
            stroke="url(#pulse-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />

        {/* Zhuang Brocade Geometric Elements (Diamond patterns) */}
        <g opacity="0.8">
            {/* Pulse peak accents */}
            <rect x="138" y="8" width="4" height="4" fill="#fbbf24" transform="rotate(45 140 10)" />
            <rect x="190" y="33" width="3" height="3" fill="#fbbf24" transform="rotate(45 192 35)" />
        </g>

        {/* Rhythmic Dots */}
        <circle cx="120" cy="55" r="2" fill="#3599CC" />
        <circle cx="165" cy="55" r="2" fill="#3599CC" />
        <circle cx="220" cy="55" r="1.5" fill="#43A6D8" />
    </svg>
);

export default TitleDecoration;
