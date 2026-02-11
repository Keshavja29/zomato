import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const ProfileScreen: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { user, isDark, toggleTheme } = useApp();
  const [toggles, setToggles] = useState({ notif: true, privacy: false });

  if (!user) return null;

  return (
    <div className="h-full w-full bg-[#161616] text-white pt-12 px-6 pb-32 overflow-y-auto no-scrollbar">
        <header className="flex justify-between items-center mb-8">
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center"><span className="material-icons-round">arrow_back</span></button>
            <h1 className="font-bold text-lg">Settings</h1>
            <div className="w-10"></div>
        </header>

        <div className="flex items-center gap-4 mb-8">
            <div className="relative">
                <img src={user.avatar} className="w-16 h-16 rounded-full border-2 border-primary p-0.5 object-cover" alt="Profile"/>
                <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-[#161616]">
                    <span className="material-icons-round text-[12px]">edit</span>
                </div>
            </div>
            <div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-sm text-gray-500">Foodie Expert</p>
            </div>
        </div>

        <section className="mb-8">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Preferences</h3>
            <div className="bg-[#1e1e1e] rounded-2xl overflow-hidden border border-white/5">
                <div 
                    className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer"
                    onClick={toggleTheme}
                >
                    <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400`}>
                            <span className="material-icons-round text-lg">dark_mode</span>
                        </div>
                        <span className="font-medium text-sm">Dark Mode</span>
                    </div>
                    <div className={`w-11 h-6 rounded-full relative transition-colors ${isDark ? 'bg-primary' : 'bg-gray-700'}`}>
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isDark ? 'right-1' : 'left-1'}`}></div>
                    </div>
                </div>

                <div 
                    className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer"
                    onClick={() => setToggles({...toggles, notif: !toggles.notif})}
                >
                    <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400`}>
                            <span className="material-icons-round text-lg">notifications</span>
                        </div>
                        <span className="font-medium text-sm">Notifications</span>
                    </div>
                    <div className={`w-11 h-6 rounded-full relative transition-colors ${toggles.notif ? 'bg-primary' : 'bg-gray-700'}`}>
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${toggles.notif ? 'right-1' : 'left-1'}`}></div>
                    </div>
                </div>

                <div 
                    className="flex items-center justify-between p-4 hover:bg-white/5 cursor-pointer"
                    onClick={() => setToggles({...toggles, privacy: !toggles.privacy})}
                >
                    <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400`}>
                            <span className="material-icons-round text-lg">lock</span>
                        </div>
                        <span className="font-medium text-sm">Privacy Mode</span>
                    </div>
                    <div className={`w-11 h-6 rounded-full relative transition-colors ${toggles.privacy ? 'bg-primary' : 'bg-gray-700'}`}>
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${toggles.privacy ? 'right-1' : 'left-1'}`}></div>
                    </div>
                </div>
            </div>
        </section>

        <section className="mb-8">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Support</h3>
            <div className="bg-[#1e1e1e] rounded-2xl overflow-hidden border border-white/5">
                {[
                    { icon: 'help_outline', color: 'text-sky-400', bg: 'bg-sky-500/20', label: 'Help Center' },
                    { icon: 'info', color: 'text-amber-400', bg: 'bg-amber-500/20', label: 'About App' },
                    { icon: 'description', color: 'text-purple-400', bg: 'bg-purple-500/20', label: 'Terms of Service' },
                ].map((item, i) => (
                    <button key={i} className="w-full flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5">
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full ${item.bg} flex items-center justify-center ${item.color}`}>
                                <span className="material-icons-round text-lg">{item.icon}</span>
                            </div>
                            <span className="font-medium text-sm">{item.label}</span>
                        </div>
                        <span className="material-icons-round text-gray-600">chevron_right</span>
                    </button>
                ))}
            </div>
        </section>

        <button onClick={onLogout} className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold p-4 rounded-2xl flex items-center justify-center gap-2 transition-colors">
            <span className="material-icons-round">logout</span> Log Out
        </button>
        <p className="text-center text-xs text-gray-600 mt-4 font-mono">v2.4.0 (Build 892)</p>
    </div>
  );
};