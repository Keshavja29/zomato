import React from 'react';

export const AuthScreen: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  return (
    <div className="relative h-full w-full bg-[#221910] text-white flex flex-col items-center justify-center px-6">
       {/* Background */}
       <div className="absolute inset-0 z-0">
         <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop" alt="Pizza" className="w-full h-full object-cover opacity-40" />
         <div className="absolute inset-0 bg-gradient-to-b from-[#221910]/70 to-[#221910] backdrop-blur-[2px]"></div>
       </div>

       {/* Back Button */}
       <div className="absolute top-12 left-6 z-20">
         <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="material-icons-round text-white">arrow_back</span>
         </button>
       </div>

       <div className="relative z-10 w-full max-w-md animate-slide-up">
          <div className="flex flex-col items-center mb-8">
             <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-[#d47010] flex items-center justify-center shadow-[0_0_15px_rgba(238,140,43,0.3)] mb-4">
                <span className="material-icons-round text-3xl">play_circle</span>
             </div>
             <h1 className="text-3xl font-bold">ReelBite</h1>
             <p className="text-gray-400 mt-2 text-sm font-medium">Your craving, one reel away.</p>
          </div>

          <div className="w-full bg-[#1e1914]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
             <div className="mb-6">
                <h2 className="text-2xl font-bold mb-1">Welcome Back</h2>
                <p className="text-gray-400 text-sm">Please enter your details.</p>
             </div>

             <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Email</label>
                    <div className="relative flex items-center bg-[#161616]/80 rounded-xl border border-white/10 focus-within:border-primary transition-colors">
                        <span className="material-icons-round text-gray-500 ml-4">email</span>
                        <input type="email" placeholder="hello@reelbite.com" className="w-full bg-transparent border-none text-white placeholder-gray-600 focus:ring-0 py-4 pl-3" />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Password</label>
                    <div className="relative flex items-center bg-[#161616]/80 rounded-xl border border-white/10 focus-within:border-primary transition-colors">
                        <span className="material-icons-round text-gray-500 ml-4">lock</span>
                        <input type="password" placeholder="••••••••" className="w-full bg-transparent border-none text-white placeholder-gray-600 focus:ring-0 py-4 pl-3" />
                        <button className="mr-4 text-gray-500"><span className="material-icons-round text-lg">visibility_off</span></button>
                    </div>
                </div>
             </div>
             
             <div className="flex justify-end mt-2 mb-6">
                 <button className="text-sm text-primary font-medium hover:text-white transition-colors">Forgot Password?</button>
             </div>

             <button 
                onClick={onLogin}
                className="w-full bg-gradient-to-r from-primary to-[#d47010] text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-transform"
             >
                Log In
             </button>

             <div className="relative flex py-6 items-center">
                 <div className="flex-grow border-t border-white/10"></div>
                 <span className="flex-shrink-0 mx-4 text-gray-500 text-xs font-bold uppercase">Or continue with</span>
                 <div className="flex-grow border-t border-white/10"></div>
             </div>

             <button 
                onClick={onLogin}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3.5 rounded-xl flex items-center justify-center gap-3 transition-colors"
             >
                <span className="material-icons-round text-white">account_circle</span>
                <span>Sign up with Google</span>
             </button>
          </div>
       </div>
    </div>
  );
};