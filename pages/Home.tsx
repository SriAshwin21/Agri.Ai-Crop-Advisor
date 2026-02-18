
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ICONS, STRINGS } from '../constants';
import { Language, FarmActivity, UserProfile } from '../types';
import { geminiService } from '../services/geminiService';

const { Link } = ReactRouterDOM;

// High-quality Unsplash images for each section
const CARD_IMAGES: Record<string, string> = {
  hero: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop', // Vast green hills
  scan: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1587&auto=format&fit=crop', // Hand holding plant
  weather: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=2051&auto=format&fit=crop', 
  market: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=2070&auto=format&fit=crop', // Fresh market vegetables
  calendar: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop', 
  history: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2070&auto=format&fit=crop', // Field notes/journal
};

const BentoCard = ({ 
  to, 
  title, 
  subtitle, 
  icon: Icon, 
  image, 
  size = 'normal',
  children,
  delay
}: { 
  to: string, 
  title: string, 
  subtitle?: string, 
  icon: any, 
  image: string,
  size?: 'normal' | 'large' | 'wide',
  children?: React.ReactNode,
  delay?: string
}) => {
  return (
    <Link 
      to={to}
      className={`group relative overflow-hidden rounded-[2.5rem] shadow-lg hover:shadow-2xl hover:shadow-slate-900/20 transition-all duration-500 hover:-translate-y-1 active:scale-95 ${
        size === 'wide' ? 'col-span-2 aspect-[2/1]' : size === 'large' ? 'row-span-2 aspect-[1/2]' : 'aspect-square'
      } ${delay}`}
    >
      {/* Background Image with Zoom Effect */}
      <img 
        src={image} 
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] ease-in-out group-hover:scale-110"
      />
      
      {/* Cinematic Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent transition-opacity duration-300 group-hover:opacity-90"></div>
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>

      {/* Content Layer */}
      <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          {/* Glassmorphic Icon */}
          <div className="p-3.5 rounded-2xl bg-white/20 backdrop-blur-md border border-white/10 text-white shadow-lg group-hover:bg-white group-hover:text-emerald-600 transition-all duration-300">
            <Icon className="w-6 h-6" />
          </div>
          {children && <div className="animate-fadeIn">{children}</div>}
        </div>
        
        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md">{title}</h3>
          {subtitle && (
            <div className="flex items-center gap-2 mt-2">
               <div className="h-0.5 w-4 bg-emerald-500 rounded-full"></div>
               <p className="text-emerald-100 text-xs font-bold uppercase tracking-wider shadow-black drop-shadow-sm">{subtitle}</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Hover Highlight Border */}
      <div className="absolute inset-0 border-2 border-white/0 rounded-[2.5rem] group-hover:border-white/20 transition-colors duration-300 pointer-events-none"></div>
    </Link>
  );
};

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const [quickTip, setQuickTip] = useState<string>('');
  const [loadingTip, setLoadingTip] = useState(true);
  const [pendingTasks, setPendingTasks] = useState<FarmActivity[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Load User
    const savedProfile = localStorage.getItem('user_profile');
    if (savedProfile) {
       setUser(JSON.parse(savedProfile));
    }

    const fetchTip = async () => {
      try {
        if (!quickTip) {
          const tip = await geminiService.getQuickTip('sustainable agriculture', lang);
          setQuickTip(tip || '');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingTip(false);
      }
    };
    fetchTip();

    const saved = localStorage.getItem('activities');
    if (saved) {
      const activities: FarmActivity[] = JSON.parse(saved);
      setPendingTasks(activities.filter(a => !a.completed));
    }
  }, [lang]);

  return (
    <div className="pb-24 space-y-8 font-sans">
      {/* Immersive Hero Section */}
      <div className="relative h-[480px] rounded-[3.5rem] overflow-hidden group shadow-2xl shadow-slate-200 animate-slideUp">
        <img 
          src={CARD_IMAGES.hero} 
          className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-[20s] group-hover:scale-110"
          alt="Farm Landscape"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-transparent to-slate-950/90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
           <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 mb-6 shadow-lg">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
             <span className="text-xs font-bold text-white uppercase tracking-wider">
               {new Date().toLocaleDateString(lang === 'en' ? 'en-US' : undefined, { weekday: 'long', day: 'numeric', month: 'long'})}
             </span>
           </div>
           
           <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-4 tracking-tight drop-shadow-xl">
             Welcome, <br/>
             <span className="text-emerald-400">{user?.name || 'Farmer'}!</span>
           </h1>
           {user?.farmName && (
              <p className="text-xl text-white/80 font-medium">{user.farmName}</p>
           )}
           
           {/* Glass Widget: Daily Insight */}
           <div className="glass-panel p-1 rounded-[2rem] max-w-lg mt-8 transform hover:scale-[1.02] transition-transform duration-300 bg-white/10 border-white/20 backdrop-blur-xl">
              <div className="bg-slate-900/40 rounded-[1.8rem] p-5 flex items-start gap-5">
                 <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-lg shadow-amber-500/20 shrink-0">
                    <ICONS.Sparkles className="w-6 h-6 animate-pulse-slow" />
                 </div>
                 <div>
                    <h3 className="text-[10px] font-black uppercase text-emerald-400 tracking-widest mb-1.5 flex items-center gap-2">
                       AI Daily Insight
                       <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                    </h3>
                    <p className="text-white font-bold text-sm leading-relaxed opacity-90">
                       "{quickTip || 'Soil health is wealth. Rotate crops to maintain nitrogen levels.'}"
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Bento Grid Tools */}
      <div className="space-y-6 animate-slideUp delay-100">
        <div className="flex items-center justify-between px-4">
           <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Farm Command Center</h2>
           <Link to="/settings" className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:scale-110 transition-all">
              <ICONS.Settings className="w-5 h-5" />
           </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 px-1">
           {/* Primary Action: Scan (Wide) */}
           <BentoCard 
             to="/analysis"
             title={t.scanCrop}
             subtitle="AI Disease Detection"
             icon={ICONS.Scan}
             image={CARD_IMAGES.scan}
             size="wide"
             delay="delay-100"
           >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                 <span className="relative flex h-2 w-2">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                 </span>
                 Ready to Scan
              </div>
           </BentoCard>

           {/* Weather */}
           <BentoCard 
              to="/weather" 
              title={t.weatherAlerts} 
              subtitle="28°C • Sunny" 
              icon={ICONS.Weather} 
              image={CARD_IMAGES.weather}
              delay="delay-200"
           >
              <div className="text-white/80"><ICONS.ArrowUp className="w-5 h-5 rotate-45" /></div>
           </BentoCard>

           {/* Market */}
           <BentoCard 
              to="/market" 
              title={t.marketPrices} 
              subtitle="Live Rates" 
              icon={ICONS.Market} 
              image={CARD_IMAGES.market}
              delay="delay-300"
           >
              <div className="px-2.5 py-1 rounded-lg text-[10px] font-black bg-emerald-500 text-white shadow-lg">+2.4%</div>
           </BentoCard>

           {/* Calendar */}
           <BentoCard 
              to="/calendar" 
              title={t.calendar} 
              subtitle={`${pendingTasks.length} Tasks Pending`} 
              icon={ICONS.Calendar} 
              image={CARD_IMAGES.calendar}
              delay="delay-200"
           />

           {/* History */}
           <BentoCard 
              to="/history" 
              title={t.history} 
              subtitle="Archives" 
              icon={ICONS.History} 
              image={CARD_IMAGES.history}
              delay="delay-300"
           />
        </div>
      </div>
    </div>
  );
};

export default Home;
