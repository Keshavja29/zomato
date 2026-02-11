import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface SheetProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: () => void;
}

export const ProductDetailSheet: React.FC<SheetProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  // Reset state when product changes
  useEffect(() => {
    if (isOpen) {
        setQuantity(1);
        setSelectedExtras([]);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const extrasList = [
      { name: 'Marinated Egg', sub: 'Soft boiled, soy infused', price: 1.50 },
      { name: 'Bamboo Shoots', sub: 'Crunchy texture', price: 1.00 },
      { name: 'Extra Chashu', sub: '2 slices of pork belly', price: 3.00 },
      { name: 'Spicy Bomb', sub: 'Extra hot chili paste', price: 0.50 }
  ];

  const handleToggleExtra = (name: string) => {
      setSelectedExtras(prev => 
        prev.includes(name) ? prev.filter(e => e !== name) : [...prev, name]
      );
  };

  const handleAdd = () => {
      addToCart(product, quantity, '', selectedExtras);
      onAddToCart();
  };

  const extrasCost = selectedExtras.reduce((sum, name) => {
      const item = extrasList.find(e => e.name === name);
      return sum + (item ? item.price : 0);
  }, 0);

  const totalCost = (product.price + extrasCost) * quantity;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Sheet */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 transform ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
         <div className="glass-panel w-full rounded-t-[2.5rem] flex flex-col max-h-[85vh] shadow-2xl relative overflow-hidden text-white">
            
            {/* Handle */}
            <div className="w-full flex justify-center pt-3 pb-1 flex-shrink-0" onClick={onClose}>
                <div className="w-12 h-1.5 rounded-full bg-white/20"></div>
            </div>

            {/* Header */}
            <div className="px-6 pt-4 pb-2 flex-shrink-0">
                <div className="flex justify-between items-start mb-1">
                    <h2 className="text-3xl font-bold tracking-tight leading-tight max-w-[70%]">{product.name}</h2>
                    <div className="flex flex-col items-end">
                        <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                        {product.originalPrice && <span className="text-xs text-white/60 line-through">${product.originalPrice.toFixed(2)}</span>}
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                    {product.isPopular && <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-md">Popular</span>}
                    <span className="text-sm text-white/70">{product.restaurant}</span>
                    <span className="text-white/40">•</span>
                    <div className="flex items-center text-yellow-400 text-sm">
                        <span className="material-icons-round text-sm mr-0.5">star</span>
                        <span className="font-semibold text-white">{product.rating}</span>
                    </div>
                </div>

                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-2 backdrop-blur-md">
                    <span className="material-icons-round text-primary text-sm">schedule</span>
                    <span className="text-sm font-medium text-white/90">{product.deliveryTime} delivery</span>
                </div>
                <div className="w-full h-px bg-white/10 mt-4"></div>
            </div>

            {/* Scroll Content */}
            <div className="flex-1 overflow-y-auto px-6 py-2 no-scrollbar pb-32">
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                    {product.description}
                </p>

                {/* Toppings */}
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                        Extra Toppings <span className="text-white/40 text-xs font-normal normal-case">(Optional)</span>
                    </h3>
                    <div className="space-y-3">
                        {extrasList.map((item, idx) => (
                            <label key={idx} className="flex items-center justify-between group cursor-pointer p-3 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 select-none">
                                <div className="flex items-center gap-4">
                                    <div className="relative flex items-center">
                                        <input 
                                            type="checkbox" 
                                            className="peer appearance-none w-6 h-6 border-2 border-white/20 rounded-full checked:bg-primary checked:border-primary transition-colors"
                                            checked={selectedExtras.includes(item.name)}
                                            onChange={() => handleToggleExtra(item.name)}
                                        />
                                        <span className="material-icons-round absolute opacity-0 peer-checked:opacity-100 text-white text-sm left-1 pointer-events-none">check</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-medium text-white group-hover:text-primary transition-colors">{item.name}</span>
                                        <span className="text-xs text-white/50">{item.sub}</span>
                                    </div>
                                </div>
                                <span className="text-sm font-semibold text-white/80">+${item.price.toFixed(2)}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* Fixed Bottom Action */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#15120e] via-[#15120e]/95 to-transparent z-40">
                <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center bg-white/10 rounded-full p-1 backdrop-blur-sm border border-white/5">
                        <button 
                            className="w-10 h-10 rounded-full bg-transparent hover:bg-white/10 flex items-center justify-center text-white transition-colors active:scale-95"
                            onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                        >
                            <span className="material-icons-round">remove</span>
                        </button>
                        <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                        <button 
                            className="w-10 h-10 rounded-full bg-white/20 hover:bg-primary hover:text-white flex items-center justify-center text-white transition-colors active:scale-95"
                            onClick={() => setQuantity(quantity + 1)}
                        >
                            <span className="material-icons-round">add</span>
                        </button>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-xs text-white/60">Total</span>
                        <span className="font-bold text-white">${totalCost.toFixed(2)}</span>
                    </div>
                </div>
                <button 
                    onClick={handleAdd}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-lg py-4 rounded-full shadow-lg shadow-primary/30 flex items-center justify-between px-6 transition-all active:scale-[0.98]"
                >
                    <span>Add to Cart</span>
                    <span className="bg-black/20 px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
                        ${totalCost.toFixed(2)}
                    </span>
                </button>
                <div className="w-full flex justify-center pt-6 pb-2">
                    <div className="w-32 h-1 bg-white/20 rounded-full"></div>
                </div>
            </div>
         </div>
      </div>
    </>
  );
};