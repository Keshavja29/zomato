import React, { useEffect } from 'react';

export const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="h-full w-full bg-[#0F0F0F] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Ambient background particles/glow */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-pulse-slow opacity-40"></div>
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-primary rounded-full animate-pulse-slow opacity-30 delay-1000"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent opacity-50"></div>

        <div className="relative z-10 flex flex-col items-center animate-fade-in">
            <div className="relative flex items-center justify-center mb-8">
                 {/* Outer Glow */}
                 <div className="absolute w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
                 {/* Logo Container */}
                 <div className="w-24 h-24 bg-gradient-to-br from-primary to-[#d96d05] rounded-3xl flex items-center justify-center transform rotate-45 shadow-inner border border-white/10">
                    <div className="transform -rotate-45 relative">
                        <span className="material-icons-round text-white text-5xl ml-1 drop-shadow-lg">play_arrow</span>
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#1e1e1e] rounded-full"></div>
                    </div>
                 </div>
            </div>
            
            <h1 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-md mb-2">ReelBite</h1>
            <p className="text-gray-400 text-sm font-medium tracking-[0.2em] uppercase opacity-80">Watch. Crave. Order.</p>
        </div>

        {/* Loading Indicator */}
        <div className="absolute bottom-12 w-12 h-1 bg-gray-800 rounded-full overflow-hidden">
             <div className="h-full bg-primary w-1/2 animate-[slideUp_1s_ease-in-out_infinite] translate-x-[-100%]"></div>
        </div>
    </div>
  );
};
