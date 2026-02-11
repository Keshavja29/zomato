import React from 'react';
import { Screen } from '../types';
import { useApp } from '../context/AppContext';

interface NavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<NavigationProps> = ({ currentScreen, onNavigate }) => {
  const { cart } = useApp();
  
  const navItems = [
    { icon: 'home_filled', label: 'Home', screen: Screen.HOME },
    { icon: 'explore', label: 'Explore', screen: Screen.EXPLORE },
    { icon: 'add', label: '', screen: Screen.CAMERA, isAction: true },
    { icon: 'receipt_long', label: 'Orders', screen: Screen.TRACKING },
    { icon: 'person', label: 'Profile', screen: Screen.PROFILE },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-40 bg-[#161616]/95 backdrop-blur-md border-t border-white/5 pb-safe">
      <div className="flex justify-around items-end h-[80px] px-2 pb-4">
        {navItems.map((item, index) => {
          const isActive = currentScreen === item.screen && !item.isAction;
          
          if (item.isAction) {
            return (
              <button key={index} className="relative -top-5 group" onClick={() => onNavigate(Screen.CAMERA)}>
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#ee8c2b] to-[#FFB347] flex items-center justify-center shadow-lg shadow-[#ee8c2b]/30 border-4 border-[#161616] group-active:scale-95 transition-transform">
                  <span className="material-icons-round text-3xl text-white">add</span>
                </div>
              </button>
            );
          }

          return (
            <button
              key={index}
              onClick={() => onNavigate(item.screen)}
              className={`flex flex-col items-center justify-center w-14 transition-colors relative ${
                isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <span className={`material-icons-round text-2xl mb-1 ${isActive ? '' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <span className="absolute top-4 ml-8 w-1.5 h-1.5 rounded-full bg-primary" />
              )}
              {/* Notification Dot for Orders if active order exists - handled in logic later, but keeping structure */}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
