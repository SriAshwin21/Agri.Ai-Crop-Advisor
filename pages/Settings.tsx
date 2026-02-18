
import React, { useState, useEffect } from 'react';
import { ICONS, STRINGS } from '../constants';
import { Language, UserProfile } from '../types';

const Settings: React.FC<{ lang: Language, setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  const t = STRINGS[lang];
  const [user, setUser] = useState<UserProfile | null>(null);
  const [editName, setEditName] = useState('');
  const [editFarm, setEditFarm] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('user_profile');
    if (saved) {
      const u = JSON.parse(saved);
      setUser(u);
      setEditName(u.name);
      setEditFarm(u.farmName);
    }
  }, []);

  const handleSaveProfile = () => {
    if (!editName.trim()) return;
    const updated = { ...user!, name: editName, farmName: editFarm };
    localStorage.setItem('user_profile', JSON.stringify(updated));
    setUser(updated);
    setIsEditing(false);
    // Reload to reflect changes in Home header instantly (simple way)
    window.location.reload(); 
  };

  const languages: { code: Language, name: string, native: string }[] = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
    { code: 'ne', name: 'Nepali', native: 'नेपाली' },
  ];

  return (
    <div className="max-w-md mx-auto space-y-8 pb-20 animate-in slide-in-from-bottom-4 duration-500">
      <header className="text-center pt-8">
        <div className="mx-auto w-20 h-20 bg-emerald-600 text-white rounded-3xl flex items-center justify-center shadow-xl mb-6">
          <ICONS.Languages />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t.settings}</h1>
        <p className="text-slate-500 font-medium">Customize your experience</p>
      </header>

      {/* Profile Section */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
             </div>
             Profile
           </h2>
           {!isEditing ? (
             <button onClick={() => setIsEditing(true)} className="text-sm font-bold text-emerald-600 hover:text-emerald-700">Edit</button>
           ) : (
             <button onClick={handleSaveProfile} className="text-sm font-bold text-emerald-600 hover:text-emerald-700">Save</button>
           )}
        </div>

        {isEditing ? (
          <div className="space-y-3">
             <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Name</label>
                <input 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
             </div>
             <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Farm Name</label>
                <input 
                  value={editFarm}
                  onChange={(e) => setEditFarm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
             </div>
          </div>
        ) : (
          <div className="space-y-1">
             <p className="text-xl font-black text-slate-900">{user?.name}</p>
             <p className="text-sm font-medium text-slate-500">{user?.farmName}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <h3 className="text-lg font-bold text-slate-800 ml-2">{t.selectLanguage}</h3>
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all group ${
              lang === l.code 
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl scale-[1.02]' 
                : 'bg-white border-slate-100 text-slate-700 hover:border-emerald-200 hover:shadow-lg'
            }`}
          >
            <div className="text-left">
               <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-1">{l.name}</p>
               <p className="text-xl font-bold">{l.native}</p>
            </div>
            {lang === l.code && (
              <div className="bg-white/20 p-2 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="p-8 bg-slate-100 rounded-[2rem] text-center space-y-4">
         <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Changing the language will update all UI elements and AI responses to help you farm better in your native tongue.
         </p>
         <div className="flex justify-center space-x-2 text-emerald-600 opacity-40">
            <ICONS.Sparkles />
            <ICONS.Scan />
            <ICONS.Weather />
         </div>
      </div>
    </div>
  );
};

export default Settings;
