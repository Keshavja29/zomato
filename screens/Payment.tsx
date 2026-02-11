import React, { useState } from 'react';
import { Screen } from '../types';
import { useApp } from '../context/AppContext';

export const PaymentScreen: React.FC<{ onNavigate: (s: Screen) => void, onBack: () => void }> = ({ onNavigate, onBack }) => {
  const { cart, placeOrder } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal * 1.1 + 2.99;

  const handlePay = async () => {
    setIsProcessing(true);
    await placeOrder();
    setIsProcessing(false);
    onNavigate(Screen.TRACKING);
  };

  return (
    <div className="h-full w-full bg-[#0F0F0F] text-white flex flex-col relative">
        <header className="pt-12 pb-4 px-6 flex items-center justify-between">
            <button onClick={onBack} disabled={isProcessing} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">
                <span className="material-icons-round">arrow_back</span>
            </button>
            <h1 className="text-lg font-bold">Payment Method</h1>
            <div className="w-10"></div>
        </header>

        <main className="flex-1 overflow-y-auto px-6 py-4 space-y-6 opacity-100 transition-opacity duration-300">
            <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Saved Methods</h2>
                <div className="bg-primary/10 border border-primary/50 rounded-xl p-5 relative overflow-hidden ring-2 ring-primary ring-offset-2 ring-offset-black">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full -mr-10 -mt-10"></div>
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/10 px-2 py-1 rounded">
                                <span className="font-bold text-xs tracking-widest text-white">VISA</span>
                            </div>
                            <div>
                                <p className="font-medium text-sm">Personal Card</p>
                                <p className="text-xs text-gray-400">Expires 12/25</p>
                            </div>
                        </div>
                        <span className="material-icons-round text-primary check-circle">check_circle</span>
                    </div>
                    <div className="flex gap-3 text-white/80 font-mono text-lg">
                        <span>••••</span><span>••••</span><span>••••</span><span className="text-white">4242</span>
                    </div>
                </div>
            </div>

            <div>
                 <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">UPI</h2>
                 <div className="bg-white/5 rounded-xl p-4 flex justify-between items-center border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                             <div className="w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center overflow-hidden"><img src="https://ui-avatars.com/api/?name=G&background=white&color=000" className="w-full" alt="GPay"/></div>
                             <div className="w-8 h-8 rounded-full bg-purple-600 border-2 border-black flex items-center justify-center text-[10px] font-bold">Pe</div>
                        </div>
                        <div>
                            <p className="font-medium text-sm">UPI Apps</p>
                            <p className="text-xs text-gray-400">Google Pay, PhonePe</p>
                        </div>
                    </div>
                    <span className="material-icons-round text-gray-600">chevron_right</span>
                 </div>
            </div>

            <div>
                 <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Other</h2>
                 <div className="space-y-3">
                    <div className="bg-white/5 rounded-xl p-4 flex justify-between items-center border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary"><span className="material-icons-round">account_balance_wallet</span></div>
                            <span className="font-medium">Wallets</span>
                        </div>
                        <span className="material-icons-round text-gray-600">chevron_right</span>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 flex justify-between items-center border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary"><span className="material-icons-round">payments</span></div>
                            <div>
                                <p className="font-medium">Cash on Delivery</p>
                                <p className="text-xs text-gray-400">Pay on arrival</p>
                            </div>
                        </div>
                        <div className="w-5 h-5 rounded-full border-2 border-gray-600"></div>
                    </div>
                 </div>
            </div>
            
            <div className="py-4 border-t border-white/10">
                <div className="flex justify-between items-center bg-gradient-to-r from-white/5 to-transparent p-4 rounded-xl">
                    <span className="text-gray-300">Total Amount</span>
                    <span className="text-xl font-bold text-primary">${total.toFixed(2)}</span>
                </div>
            </div>
        </main>

        <div className="p-6 bg-[#0F0F0F]">
            <button 
                onClick={handlePay}
                disabled={isProcessing}
                className="w-full h-14 bg-gradient-to-r from-primary to-[#FFB347] rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform disabled:opacity-70"
            >
                {isProcessing ? (
                   <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                   <span className="text-black font-bold text-lg">Pay & Place Order</span>
                )}
            </button>
            <div className="h-4"></div>
        </div>

        {/* Processing Overlay */}
        {isProcessing && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-fade-in">
                <div className="w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin mb-4"></div>
                <h2 className="text-xl font-bold">Processing Payment</h2>
                <p className="text-gray-400">Please wait...</p>
            </div>
        )}
    </div>
  );
};