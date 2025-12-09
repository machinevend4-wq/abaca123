
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random increment for realistic feel
        const increment = Math.random() * 15 + 5; 
        return Math.min(prev + increment, 100);
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const finishTimer = setTimeout(() => {
        onFinish();
      }, 800); // Slight delay at 100%
      return () => clearTimeout(finishTimer);
    }
  }, [progress, onFinish]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-900 text-white">
      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px rgba(74, 222, 128, 0.3); }
          50% { box-shadow: 0 0 30px rgba(74, 222, 128, 0.6); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s infinite;
        }
      `}</style>
      
      {/* Logo Section */}
      <div className="mb-12 flex flex-col items-center">
        {/* Modern Icon Container */}
        <div className="relative w-32 h-32 flex items-center justify-center mb-6">
             <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full animate-pulse"></div>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-28 h-28 text-green-500 z-10 drop-shadow-2xl">
                {/* Hexagon Frame */}
                <path fill="currentColor" opacity="0.1" d="M50 5 L93.3 30 V80 L50 105 L6.7 80 V30 Z" />
                <path fill="none" stroke="currentColor" strokeWidth="2" d="M50 5 L93.3 30 V80 L50 105 L6.7 80 V30 Z" />
                
                {/* Stylized Fiber/Leaf shape */}
                <path fill="currentColor" d="M50 25 C50 25 25 45 25 65 C25 78.8 36.2 90 50 90 C63.8 90 75 78.8 75 65 C75 45 50 25 50 25 Z M50 82 C40.6 82 33 74.4 33 65 C33 53 50 38 50 38 C50 38 67 53 67 65 C67 74.4 59.4 82 50 82 Z" />
                <path fill="currentColor" d="M50 45 V75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
             </svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
            Fiber<span className="text-green-500">Scanner</span>
        </h1>
        <p className="text-gray-500 text-sm mt-2 tracking-widest uppercase">System Initializing</p>
      </div>

      {/* Modern Progress Bar */}
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden relative">
        <div 
            className="absolute top-0 left-0 h-full bg-green-500 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(74,222,128,0.8)]"
            style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Percentage */}
      <div className="mt-4 font-mono text-green-500 text-sm font-medium">
        {Math.floor(progress)}%
      </div>
    </div>
  );
};

export default SplashScreen;
