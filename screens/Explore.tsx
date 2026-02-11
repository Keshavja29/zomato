import React from 'react';
import { EXPLORE_ITEMS } from '../data';

export const ExploreScreen: React.FC = () => {
  return (
    <div className="h-full w-full bg-[#161616] text-white pt-12 px-4 pb-32 overflow-y-auto no-scrollbar">
      <div className="relative mb-6">
        <span className="material-icons-round absolute left-4 top-3.5 text-gray-400">search</span>
        <input 
            type="text" 
            placeholder="Craving something?" 
            className="w-full bg-[#252525] rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary placeholder-gray-500"
        />
        <button className="absolute right-3 top-2.5 w-9 h-9 bg-[#333] rounded-lg flex items-center justify-center">
            <span className="material-icons-round text-sm">tune</span>
        </button>
      </div>

      {/* Chips */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8 pb-2">
         {['Trending', 'Nearby', 'Italian', 'Street Food', 'Vegan', 'Desserts'].map((tag, i) => (
             <button 
                key={i} 
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-[#252525] text-gray-300 hover:bg-[#333]'}`}
             >
                {i === 0 && <span className="material-icons-round text-sm mr-1 align-text-bottom">local_fire_department</span>}
                {tag}
             </button>
         ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
         {EXPLORE_ITEMS.map((item, i) => (
             <div 
                key={item.id} 
                className="relative aspect-[3/4] rounded-2xl overflow-hidden group active:scale-95 transition-transform"
                style={{ animation: `fadeIn 0.5s ease-out ${i * 0.1}s forwards`, opacity: 0 }}
             >
                 <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                 
                 <button className="absolute top-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                    <span className="material-icons-round text-white text-sm">add</span>
                 </button>

                 <div className="absolute bottom-0 left-0 w-full p-4">
                     <div className="flex items-center gap-1 mb-1 text-[10px] text-white/80">
                         <span className="material-icons-round text-[10px]">play_arrow</span>
                         {item.views}
                     </div>
                     <h3 className="font-bold text-white text-lg leading-tight mb-1">{item.name}</h3>
                     <div className="flex justify-between items-center">
                         <span className="text-xs text-gray-400">{item.creator}</span>
                         <span className="font-bold text-primary bg-primary/20 px-2 py-0.5 rounded text-xs">${item.price}</span>
                     </div>
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
};