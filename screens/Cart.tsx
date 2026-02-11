import React from 'react';
import { Screen } from '../types';
import { useApp } from '../context/AppContext';

export const CartScreen: React.FC<{ onNavigate: (s: Screen) => void, onBack: () => void }> = ({ onNavigate, onBack }) => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = 2.99;
  const tax = subtotal * 0.1;
  const total = subtotal + delivery + tax;

  return (
    <div className="h-full w-full bg-[#161616] text-white flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-[#161616]/80 backdrop-blur-lg z-20 border-b border-white/5">
            <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10">
                <span className="material-icons-round">chevron_left</span>
            </button>
            <h1 className="text-lg font-bold">Your Cart <span className="text-sm font-normal text-gray-500 ml-1">({cart.length})</span></h1>
            {cart.length > 0 && <button onClick={clearCart} className="text-sm font-medium text-primary">Clear</button>}
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-32 space-y-4">
            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full pb-20 opacity-50">
                    <span className="material-icons-round text-6xl mb-4">shopping_cart_checkout</span>
                    <p>Your cart is empty.</p>
                </div>
            ) : (
                <>
                {/* Items */}
                {cart.map((item) => (
                    <div key={item.cartId} className="bg-[#252525]/50 border border-white/5 rounded-2xl p-3 flex gap-4 items-center animate-slide-up">
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover bg-gray-800" />
                        <div className="flex-1 flex flex-col justify-between h-auto py-1 min-h-[5rem]">
                            <div className="mb-2">
                                <h3 className="font-bold text-base">{item.name}</h3>
                                {item.selectedOptions && item.selectedOptions.length > 0 && (
                                    <p className="text-xs text-gray-400 mt-1">{item.selectedOptions.join(', ')}</p>
                                )}
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-primary font-bold">${item.price.toFixed(2)}</span>
                                <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/5">
                                    <button 
                                        className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white"
                                        onClick={() => {
                                            if (item.quantity === 1) removeFromCart(item.cartId);
                                            else updateQuantity(item.cartId, -1);
                                        }}
                                    >
                                        <span className="material-icons-round text-sm">remove</span>
                                    </button>
                                    <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                                    <button 
                                        className="w-6 h-6 flex items-center justify-center text-primary hover:text-white"
                                        onClick={() => updateQuantity(item.cartId, 1)}
                                    >
                                        <span className="material-icons-round text-sm">add</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Extras */}
                <div className="pt-2">
                    <label className="text-xs font-semibold uppercase text-gray-500 mb-2 block ml-1">Notes</label>
                    <div className="relative">
                        <span className="material-icons-round absolute top-3 left-3 text-gray-500 text-lg">restaurant</span>
                        <textarea className="w-full bg-[#252525] border border-transparent rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-primary focus:ring-0 resize-none" rows={2} placeholder="Add cooking instructions..."></textarea>
                    </div>
                </div>

                <button className="w-full flex items-center justify-between p-4 rounded-xl border border-dashed border-gray-600 bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                            <span className="material-icons-round text-base">local_offer</span>
                        </div>
                        <span className="font-medium text-sm">Apply Promo Code</span>
                    </div>
                    <span className="material-icons-round text-gray-500">chevron_right</span>
                </button>

                {/* Summary */}
                <div className="bg-[#252525]/50 rounded-2xl p-5 space-y-2">
                    <h4 className="font-bold mb-2">Order Summary</h4>
                    <div className="flex justify-between text-sm text-gray-400"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-sm text-gray-400"><span>Delivery Fee</span><span>${delivery.toFixed(2)}</span></div>
                    <div className="flex justify-between text-sm text-gray-400"><span>Taxes</span><span>${tax.toFixed(2)}</span></div>
                    <div className="h-px bg-white/10 my-2"></div>
                    <div className="flex justify-between items-end">
                        <span className="font-bold text-gray-200">Total</span>
                        <span className="text-xl font-extrabold text-primary">${total.toFixed(2)}</span>
                    </div>
                </div>
                </>
            )}
        </main>

        <div className="fixed bottom-0 left-0 w-full p-5 bg-gradient-to-t from-[#161616] via-[#161616] to-transparent z-30">
            <button 
                onClick={() => onNavigate(Screen.PAYMENT)}
                disabled={cart.length === 0}
                className="w-full bg-gradient-to-r from-primary to-[#ff9f43] text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-between px-6 active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <span>Checkout</span>
                <div className="flex items-center gap-2">
                    <span>${total.toFixed(2)}</span>
                    <span className="bg-white/20 rounded-full p-0.5 flex items-center"><span className="material-icons-round text-base">arrow_forward</span></span>
                </div>
            </button>
            <div className="h-4"></div>
        </div>
    </div>
  );
};