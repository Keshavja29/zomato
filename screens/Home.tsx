import React, { useState, useRef, useEffect } from 'react';
import { REELS_DATA } from '../data';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface HomeProps {
  onOpenProduct: (product: Product) => void;
}

export const HomeScreen: React.FC<HomeProps> = ({ onOpenProduct }) => {
  const { favorites, toggleFavorite } = useApp();
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // Intersection Observer to detect active reel
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setActiveReelIndex(index);
            setIsPlaying(true); // Auto play on scroll
          }
        });
      },
      { threshold: 0.6 }
    );

    const elements = containerRef.current?.querySelectorAll('.snap-start');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div 
        ref={containerRef}
        className="h-full w-full bg-black overflow-y-scroll snap-y snap-mandatory no-scrollbar"
    >
      {REELS_DATA.map((reel, index) => {
        const isLiked = favorites.includes(reel.id);
        const isActive = index === activeReelIndex;

        return (
          <div 
            key={reel.id} 
            data-index={index}
            className="h-full w-full relative snap-start shrink-0"
            onClick={handleTogglePlay}
          >
            {/* Simulated Video Background */}
            <div className="absolute inset-0 overflow-hidden">
               <img 
                  src={reel.videoThumb} 
                  alt="Reel" 
                  className={`h-full w-full object-cover transition-transform duration-[10s] ease-linear ${isActive && isPlaying ? 'scale-110' : 'scale-100'} brightness-[0.85]`} 
               />
               <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80"></div>
               
               {/* Play/Pause Indicator */}
               {!isPlaying && isActive && (
                 <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
                   <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                     <span className="material-icons-round text-white text-4xl ml-1">play_arrow</span>
                   </div>
                 </div>
               )}
            </div>

            {/* Top Bar Overlay */}
            <div className="absolute top-0 w-full pt-12 px-4 flex justify-between items-start z-10 text-white font-medium text-sm drop-shadow-md">
              <div className="flex items-center gap-4">
                  <div className="bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      <span className="font-bold tracking-wide text-xs">LIVE</span>
                  </div>
              </div>
              <div className="flex gap-4 text-base font-semibold pointer-events-auto">
                  <span className="text-white/60">Following</span>
                  <div className="flex flex-col items-center">
                      <span className="text-white drop-shadow-glow">For You</span>
                      <div className="w-6 h-0.5 bg-primary mt-1 rounded-full"></div>
                  </div>
              </div>
              <span className="material-icons-round text-2xl drop-shadow-md">search</span>
            </div>

            {/* Right Sidebar Actions */}
            <div className="absolute right-4 bottom-32 flex flex-col gap-6 items-center z-20 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
               <div className="flex flex-col items-center gap-1 group">
                  <button 
                    onClick={() => toggleFavorite(reel.id)}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform"
                  >
                      <span className={`material-icons-round text-2xl transition-colors ${isLiked ? 'text-red-500' : 'text-white'}`}>
                        {isLiked ? 'favorite' : 'favorite_border'}
                      </span>
                  </button>
                  <span className="text-xs font-semibold">{isLiked ? '12.5k' : reel.likes}</span>
               </div>
               
               <div className="flex flex-col items-center gap-1">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform">
                      <span className="material-icons-round text-2xl text-white">chat_bubble_outline</span>
                  </button>
                  <span className="text-xs font-semibold">{reel.comments}</span>
               </div>
               
               <div className="flex flex-col items-center gap-1">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform">
                      <span className="material-icons-round text-2xl text-white">bookmark_border</span>
                  </button>
                  <span className="text-xs font-semibold">Save</span>
               </div>
               
               <div className="flex flex-col items-center gap-1">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform">
                      <span className="material-icons-round text-2xl text-white">share</span>
                  </button>
                  <span className="text-xs font-semibold">Share</span>
               </div>
            </div>

            {/* Bottom Info & Order Button */}
            <div className="absolute bottom-24 left-0 w-full px-4 pb-4 z-20 flex flex-col items-start max-w-[80%] pointer-events-auto" onClick={(e) => e.stopPropagation()}>
               <div className="flex items-center gap-2 mb-2 animate-slide-up" style={{animationDelay: '0.1s'}}>
                  <div className="w-6 h-6 rounded-full bg-orange-800 flex items-center justify-center border border-white/20">
                      <span className="material-icons-round text-[10px] text-white">store</span>
                  </div>
                  <span className="font-bold text-sm shadow-black drop-shadow-md">@{reel.product.restaurant.replace(' ','')}</span>
                  <span className="material-icons-round text-blue-400 text-sm drop-shadow-sm">verified</span>
               </div>

               <h2 className="text-2xl font-bold mb-1 leading-tight drop-shadow-md animate-slide-up" style={{animationDelay: '0.2s'}}>{reel.product.name}</h2>
               <p className="text-sm text-white/90 line-clamp-2 mb-3 leading-snug drop-shadow-md animate-slide-up" style={{animationDelay: '0.3s'}}>{reel.product.description}</p>
               
               <div className="flex items-center gap-3 mb-4 animate-slide-up" style={{animationDelay: '0.4s'}}>
                   <div className="flex items-center gap-1 bg-black/40 backdrop-blur px-2 py-1 rounded-md border border-white/10">
                       <span className="material-icons-round text-yellow-400 text-xs">star</span>
                       <span className="text-xs font-bold">{reel.product.rating}</span>
                       <span className="text-[10px] text-white/60">(2.1k)</span>
                   </div>
                   <div className="flex items-center gap-1 bg-orange-500/20 backdrop-blur px-2 py-1 rounded-md border border-orange-500/30">
                       <span className="material-icons-round text-primary text-xs">local_fire_department</span>
                       <span className="text-xs font-bold text-primary">Trending</span>
                   </div>
               </div>

               <div className="flex items-end gap-3 mb-4 animate-slide-up" style={{animationDelay: '0.5s'}}>
                   <span className="text-3xl font-extrabold text-primary drop-shadow-sm">${reel.product.price}</span>
                   {reel.product.originalPrice && (
                      <span className="text-lg text-white/50 line-through mb-1">${reel.product.originalPrice}</span>
                   )}
               </div>

               <button 
                  onClick={() => onOpenProduct(reel.product)}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold h-12 rounded-full shadow-lg shadow-primary/30 flex items-center justify-between px-6 transition-transform active:scale-95 animate-slide-up"
                  style={{animationDelay: '0.6s'}}
               >
                  <span className="text-lg">Order Now</span>
                  <span className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center animate-pulse-slow">
                      <span className="material-icons-round text-sm">shopping_bag</span>
                  </span>
               </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};