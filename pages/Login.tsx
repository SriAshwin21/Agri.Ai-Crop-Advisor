
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { UserProfile } from '../types';

interface LoginProps {
  onLogin: (profile: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [farmName, setFarmName] = useState('');
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const profile: UserProfile = {
      name: name.trim(),
      farmName: farmName.trim() || 'My Farm',
      joinedAt: Date.now(),
    };

    localStorage.setItem('user_profile', JSON.stringify(profile));
    onLogin(profile);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Ambient Background */}
      <div className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px]"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 shadow-2xl animate-popIn">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-emerald-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-6">
              <ICONS.Leaf className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-2">AgriAI</h1>
            <p className="text-slate-300 font-medium text-lg">Your intelligent farming companion</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="space-y-4 animate-slideUp">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-emerald-400 uppercase tracking-wider ml-1">What should we call you?</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-lg font-bold"
                    autoFocus
                  />
                </div>
                <button
                  type="button"
                  onClick={() => name.trim() && setStep(2)}
                  disabled={!name.trim()}
                  className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg hover:bg-emerald-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl"
                >
                  Continue
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-slideUp">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-emerald-400 uppercase tracking-wider ml-1">Farm Name (Optional)</label>
                  <input
                    type="text"
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    placeholder="e.g. Green Valley"
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-lg font-bold"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
                >
                  <span>Start Farming</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </button>
                <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="w-full py-2 text-slate-400 text-sm font-bold hover:text-white"
                >
                  Back
                </button>
              </div>
            )}
          </form>
        </div>
        
        <p className="text-center text-slate-500 mt-8 text-sm font-medium">
          Data is stored locally on your device.
        </p>
      </div>
    </div>
  );
};

export default Login;
