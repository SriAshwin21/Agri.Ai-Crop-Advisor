
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ICONS, STRINGS } from './constants';
import { Language, UserProfile } from './types';
import Home from './pages/Home';
import Analysis from './pages/Analysis';
import Weather from './pages/Weather';
import Market from './pages/Market';
import Calendar from './pages/Calendar';
import History from './pages/History';
import Settings from './pages/Settings';
import Login from './pages/Login';

const { HashRouter, Routes, Route, Link, useLocation } = ReactRouterDOM;

const Navigation = ({ lang }: { lang: Language }) => {
  const location = useLocation();
  const t = STRINGS[lang];

  const links = [
    { path: '/', icon: ICONS.Home, label: 'Home' },
    { path: '/analysis', icon: ICONS.Scan, label: 'Scan' },
    { path: '/weather', icon: ICONS.Weather, label: 'Weather' },
    { path: '/history', icon: ICONS.History, label: 'History' },
    { path: '/market', icon: ICONS.Market, label: 'Market' },
    { path: '/settings', icon: ICONS.Languages, label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Floating Dock */}
      <div className="fixed bottom-6 left-4 right-4 z-50 md:hidden animate-slideUp">
        <nav className="glass-dock rounded-[2rem] px-2 py-3 flex justify-between items-center shadow-2xl">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all duration-500 ${
                  isActive 
                    ? 'text-white shadow-lg shadow-emerald-500/30' 
                    : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-100/50'
                }`}
              >
                {/* Active Indicator Background */}
                <div className={`absolute inset-0 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-2xl transition-all duration-300 ${isActive ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-45'}`}></div>
                
                {/* Icon */}
                <div className={`relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100'}`}>
                  <link.icon className={`w-6 h-6 ${isActive ? 'stroke-[2px]' : 'stroke-[1.5px]'}`} />
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 glass-dock border-b border-white/20 z-50 px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
              <ICONS.Scan className="w-6 h-6" />
            </div>
            <span className="font-bold text-2xl text-slate-800 tracking-tight">Agri<span className="text-emerald-600">AI</span></span>
          </Link>

          <div className="flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-sm">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                    isActive 
                      ? 'bg-white text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-slideUp">
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('preferred_lang') as Language) || 'en';
  });
  
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    localStorage.setItem('preferred_lang', lang);
  }, [lang]);

  useEffect(() => {
    const savedProfile = localStorage.getItem('user_profile');
    if (savedProfile) {
      setUser(JSON.parse(savedProfile));
    }
    setLoadingUser(false);
  }, []);

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
         <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <HashRouter>
      <div className="min-h-screen pb-32 md:pb-0 md:pt-24 bg-slate-50/50">
        <div className="max-w-5xl mx-auto">
           {/* Mobile Top Bar */}
           <div className="md:hidden flex justify-between items-center px-6 pt-6 pb-2 animate-popIn">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                   <ICONS.Leaf className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">AgriAI</span>
             </div>
             <div className="flex gap-3">
               <Link to="/settings" className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                  <ICONS.Settings className="w-5 h-5" />
               </Link>
             </div>
           </div>

          <main className="px-5 py-4">
            <PageWrapper>
              <Routes>
                <Route path="/" element={<Home lang={lang} />} />
                <Route path="/analysis" element={<Analysis lang={lang} />} />
                <Route path="/weather" element={<Weather lang={lang} />} />
                <Route path="/market" element={<Market lang={lang} />} />
                <Route path="/calendar" element={<Calendar lang={lang} />} />
                <Route path="/history" element={<History lang={lang} />} />
                <Route path="/settings" element={<Settings lang={lang} setLang={setLang} />} />
              </Routes>
            </PageWrapper>
          </main>
        </div>
        <Navigation lang={lang} />
      </div>
    </HashRouter>
  );
};

export default App;
