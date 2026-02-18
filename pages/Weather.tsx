
import React, { useState, useEffect, useMemo } from 'react';
import { ICONS, STRINGS } from '../constants';
import { Language } from '../types';
import { geminiService } from '../services/geminiService';

const WeatherDashboard: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const [coords, setCoords] = useState<{ lat: number, lon: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'temperature' | 'precipitation' | 'wind'>('temperature');
  const [locationError, setLocationError] = useState(false);

  // 1. Auto-detect location on mount with persistence check
  useEffect(() => {
    // Try to load saved coords first
    const savedCoords = localStorage.getItem('weather_coords');
    if (savedCoords) {
        setCoords(JSON.parse(savedCoords));
    }

    if (!navigator.geolocation) {
      setLocationError(true);
      if (!savedCoords) setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const newCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setCoords(newCoords);
        setLocationError(false);
        // Save to persistence
        localStorage.setItem('weather_coords', JSON.stringify(newCoords));
      },
      (err) => {
        console.warn("Location access denied:", err);
        setLocationError(true);
        if (!savedCoords) {
           // Fallback to default coordinates (e.g., Central India) for demo purposes if no saved data
           setCoords({ lat: 20.5937, lon: 78.9629 });
        }
      }
    );
  }, []);

  // 2. Fetch Weather Data when coords change
  useEffect(() => {
    if (coords) {
      const fetchWeather = async () => {
        setLoading(true);
        try {
          const res = await geminiService.getWeatherAdvisory(coords.lat, coords.lon, lang);
          // Correctly use the response object directly as it matches our data structure
          setWeatherData(res);
        } catch (err) {
          console.error("Weather fetch failed:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchWeather();
    }
  }, [coords, lang]);

  // Default / Fallback Data Structure
  const current = weatherData || {
    currentTemp: 32,
    condition: 'Sunny',
    precipitation: 0,
    humidity: 26,
    wind: 13,
    // Mock hourly data for visualization if API fails or is loading
    hourly: [
      { time: '3 pm', temp: 32, precip: 0, wind: 12 },
      { time: '6 pm', temp: 31, precip: 10, wind: 10 },
      { time: '9 pm', temp: 28, precip: 0, wind: 8 },
      { time: '12 am', temp: 24, precip: 0, wind: 5 },
      { time: '3 am', temp: 22, precip: 0, wind: 5 },
      { time: '6 am', temp: 21, precip: 0, wind: 6 },
      { time: '9 am', temp: 23, precip: 0, wind: 8 },
      { time: '12 pm', temp: 28, precip: 0, wind: 10 },
    ],
    daily: [
      { day: 'Tue', high: 32, low: 21, condition: 'Sunny' },
      { day: 'Wed', high: 31, low: 20, condition: 'Partly Cloudy' },
      { day: 'Thu', high: 32, low: 21, condition: 'Sunny' },
      { day: 'Fri', high: 32, low: 22, condition: 'Cloudy' },
      { day: 'Sat', high: 32, low: 22, condition: 'Rain' },
      { day: 'Sun', high: 32, low: 22, condition: 'Rain' },
      { day: 'Mon', high: 33, low: 22, condition: 'Partly Cloudy' },
    ]
  };

  // 3. Alerts Logic
  const alerts = useMemo(() => {
    const list = [];
    if (current.currentTemp > 35) list.push({ type: 'heat', message: 'Extreme Heat Alert', color: 'bg-rose-500' });
    
    // Added optional chaining for safety
    if (current.precipitation > 50 || current.condition?.toLowerCase().includes('heavy rain')) list.push({ type: 'rain', message: 'Heavy Rainfall Warning', color: 'bg-blue-600' });
    
    if (current.humidity < 20 && current.currentTemp > 30) list.push({ type: 'drought', message: 'Drought Risk', color: 'bg-amber-600' });
    return list;
  }, [current]);

  // Helper to generate SVG Path
  const getGraphPath = (points: number[], width: number, height: number) => {
    if (!points.length) return "";
    const max = Math.max(...points, 1);
    const min = Math.min(...points, 0);
    const range = max - min || 1;
    const stepX = width / (points.length - 1);
    
    // Calculate coordinates
    const coords = points.map((val, i) => {
        const x = i * stepX;
        // Normalize Y (flip axis, add padding)
        const y = height - ((val - min) / range) * (height * 0.6) - (height * 0.2); 
        return { x, y };
    });

    // Build smooth path
    let d = `M ${coords[0].x},${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i];
        const p1 = coords[i + 1];
        const midX = (p0.x + p1.x) / 2;
        d += ` C ${midX},${p0.y} ${midX},${p1.y} ${p1.x},${p1.y}`;
    }
    return d;
  };

  // Data for the active graph
  const graphData = useMemo(() => {
    const data = current.hourly || [];
    if (activeTab === 'temperature') return data.map((h: any) => h.temp || 0);
    if (activeTab === 'precipitation') return data.map((h: any) => h.precip || 0);
    if (activeTab === 'wind') return data.map((h: any) => h.wind || 0);
    return [];
  }, [activeTab, current]);

  const getWeatherIcon = (cond: string, size = "w-6 h-6") => {
    const c = cond?.toLowerCase() || '';
    if (c.includes('rain')) return <ICONS.Rain className={`${size} text-blue-400`} />;
    if (c.includes('cloud')) return <ICONS.Cloud className={`${size} text-slate-400`} />;
    return <ICONS.Sun className={`${size} text-amber-400`} />;
  };

  if (loading && !weatherData) {
     // Graceful Loading State
     return (
       <div className="space-y-6 animate-pulse p-4">
         <div className="h-[400px] bg-slate-200 rounded-[3rem]" />
         <div className="h-20 bg-slate-200 rounded-[2rem]" />
       </div>
     );
  }

  return (
    <div className="space-y-6 pb-20 animate-slideUp font-sans">
      
      {/* Location Fallback Banner */}
      {locationError && (
        <div className="bg-amber-50 text-amber-800 px-4 py-3 rounded-2xl flex items-center text-sm font-medium border border-amber-100">
          <ICONS.Settings className="w-4 h-4 mr-2" />
          Location permission denied. Showing saved or demo location.
        </div>
      )}

      {/* ACTIVE ALERTS */}
      {alerts.length > 0 && (
        <div className="space-y-2">
           {alerts.map((alert, idx) => (
             <div key={idx} className={`${alert.color} text-white px-5 py-4 rounded-2xl shadow-lg flex items-center justify-between animate-popIn`}>
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-white/20 rounded-full">
                      <ICONS.Sparkles className="w-5 h-5 text-white" />
                   </div>
                   <span className="font-bold text-lg">{alert.message}</span>
                </div>
                <button className="text-white/80 text-sm font-medium hover:text-white">View</button>
             </div>
           ))}
        </div>
      )}

      {/* MAIN WEATHER CARD */}
      <div className="bg-[#1e1e1e] text-white rounded-[2.5rem] p-6 md:p-8 shadow-2xl overflow-hidden relative">
         
         {/* Top Section: Current Stats */}
         <div className="flex flex-col md:flex-row justify-between relative z-10">
            {/* Left: Temp & Details */}
            <div className="flex gap-6">
               <div className="pt-2">
                 <ICONS.Sun className="w-20 h-20 md:w-24 md:h-24 text-amber-400 fill-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]" />
               </div>
               <div>
                  <div className="flex items-start">
                     <span className="text-7xl md:text-8xl font-medium tracking-tighter leading-none">{current.currentTemp}</span>
                     <div className="flex flex-col mt-2 ml-2">
                        <span className="text-2xl text-slate-400">°C</span>
                        <span className="text-lg text-slate-600">°F</span>
                     </div>
                  </div>
                  <div className="mt-4 space-y-1 text-sm font-medium text-slate-400">
                     <p>Precipitation: <span className="text-slate-200">{current.precipitation}%</span></p>
                     <p>Humidity: <span className="text-slate-200">{current.humidity}%</span></p>
                     <p>Wind: <span className="text-slate-200">{current.wind} km/h</span></p>
                  </div>
               </div>
            </div>

            {/* Right: Meta Info */}
            <div className="mt-6 md:mt-2 text-left md:text-right">
               <h2 className="text-2xl font-normal">Weather</h2>
               <p className="text-lg text-slate-400 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</p>
               <p className="text-lg text-slate-400">{current.condition}</p>
            </div>
         </div>

         {/* Tabs */}
         <div className="mt-8 flex gap-8 border-b border-white/10 overflow-x-auto scrollbar-hide">
            {[
              { id: 'temperature', label: 'Temperature' },
              { id: 'precipitation', label: 'Precipitation' },
              { id: 'wind', label: 'Wind' }
            ].map(tab => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={`pb-3 text-sm md:text-base font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                    ? 'text-white border-b-[3px] border-amber-400' 
                    : 'text-slate-500 hover:text-slate-300'
                 }`}
               >
                 {tab.label}
               </button>
            ))}
         </div>

         {/* Dynamic Graph */}
         <div className="h-48 w-full mt-6 relative">
            {/* SVG Graph Container */}
            <div className="absolute inset-0 w-full h-full">
               <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  <defs>
                     <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                     </linearGradient>
                  </defs>
                  
                  {/* Graph Line */}
                  <path 
                    d={`${getGraphPath(graphData, 100, 50)}`} 
                    fill="none" 
                    stroke="#fbbf24" 
                    strokeWidth="0.8" 
                    strokeLinecap="round" 
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Fill area under curve */}
                  <path 
                    d={`${getGraphPath(graphData, 100, 50)} L 100,60 L 0,60 Z`} 
                    fill="url(#fillGradient)" 
                    opacity="0.8"
                  />
                  
                  {/* Data Points */}
                  {current.hourly?.map((h: any, i: number) => {
                     const val = activeTab === 'temperature' ? h.temp : activeTab === 'precipitation' ? h.precip : h.wind;
                     // simple mapping logic matching getGraphPath
                     const max = Math.max(...graphData, 1);
                     const min = Math.min(...graphData, 0);
                     const range = max - min || 1;
                     const x = (i / (current.hourly.length - 1)) * 100;
                     const y = 50 - ((val - min) / range) * 30 - 10;
                     
                     return (
                        <g key={i}>
                           <circle cx={x} cy={y} r="1" fill="#1e1e1e" stroke="#fbbf24" strokeWidth="0.5" />
                           <text x={x} y={y - 3} fontSize="3" fill="white" textAnchor="middle" fontWeight="bold">{val}{activeTab === 'temperature' ? '°' : ''}</text>
                        </g>
                     )
                  })}
               </svg>
            </div>
            
            {/* Time Labels */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-slate-500 font-medium px-1">
               {current.hourly?.map((h: any, i: number) => (
                  <span key={i}>{h.time}</span>
               ))}
            </div>
         </div>

         {/* 7-Day Forecast Row */}
         <div className="mt-8 pt-6 border-t border-white/5 flex overflow-x-auto gap-4 md:gap-0 md:justify-between scrollbar-hide">
            {current.daily.map((day: any, i: number) => (
               <div key={i} className={`flex flex-col items-center min-w-[60px] p-2 rounded-xl transition-colors ${i === 0 ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                  <span className="text-sm font-medium text-slate-300 mb-2">{day.day}</span>
                  <div className="mb-2">{getWeatherIcon(day.condition)}</div>
                  <div className="flex gap-1 text-sm">
                     <span className="font-bold text-white">{day.high}°</span>
                     <span className="font-medium text-slate-500">{day.low}°</span>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Advisory Section (Visually Distinct) */}
      <div className="bg-white rounded-[2rem] p-6 shadow-lg border border-slate-100 flex gap-5 items-start">
         <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <ICONS.Leaf className="w-6 h-6" />
         </div>
         <div>
            <h3 className="font-bold text-slate-900 mb-1">AI Farming Advisory</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
               {weatherData?.farmingAdvisory || "Conditions are favorable for spraying. Ensure proper irrigation due to low humidity levels forecasted this afternoon."}
            </p>
         </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
