import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  type?: 'success' | 'error' | 'info';
}

export const Toast: React.FC<ToastProps> = ({ message, isVisible, onClose, type = 'success' }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const bgColors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  };

  const icons = {
    success: 'check_circle',
    error: 'error',
    info: 'info'
  };

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[60] animate-slide-up">
      <div className={`flex items-center gap-3 px-6 py-3 rounded-full shadow-xl ${bgColors[type]} text-white backdrop-blur-md bg-opacity-90`}>
        <span className="material-icons-round text-xl">{icons[type]}</span>
        <span className="font-semibold text-sm">{message}</span>
      </div>
    </div>
  );
};