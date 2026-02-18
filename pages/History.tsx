
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ICONS, STRINGS } from '../constants';
import { Language, CropScan, FarmActivity } from '../types';

const { Link } = ReactRouterDOM;

const History: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const [scans, setScans] = useState<CropScan[]>([]);
  const [activities, setActivities] = useState<FarmActivity[]>([]);
  const [activeTab, setActiveTab] = useState<'scans' | 'tasks'>('scans');

  useEffect(() => {
    const savedScans = localStorage.getItem('scans');
    if (savedScans) setScans(JSON.parse(savedScans));

    const savedTasks = localStorage.getItem('activities');
    if (savedTasks) {
      const allTasks: FarmActivity[] = JSON.parse(savedTasks);
      setActivities(allTasks.filter(t => t.completed));
    }
  }, []);

  const clearHistory = () => {
    if (window.confirm("Permanently clear your local history log?")) {
      if (activeTab === 'scans') {
        localStorage.removeItem('scans');
        setScans([]);
      } else {
        const allTasks: FarmActivity[] = JSON.parse(localStorage.getItem('activities') || '[]');
        const remaining = allTasks.filter(t => !t.completed);
        localStorage.setItem('activities', JSON.stringify(remaining));
        setActivities([]);
      }
    }
  };

  const exportHistory = () => {
    const data = {
      scans,
      completedTasks: activities,
      exportDate: new Date().toISOString(),
      app: "AI Crop Advisor"
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `farm_history_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t.history}</h1>
          <p className="text-slate-500 font-medium">Your archive of farm data and activities</p>
        </div>
        <div className="flex gap-2">
          {(scans.length > 0 || activities.length > 0) && (
            <button 
              onClick={exportHistory}
              className="flex items-center space-x-2 text-xs font-bold bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg hover:bg-emerald-700 transition-all active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Save to Device</span>
            </button>
          )}
          {(scans.length > 0 || activities.length > 0) && (
            <button 
              onClick={clearHistory}
              className="text-xs font-bold text-rose-500 bg-rose-50 px-4 py-2.5 rounded-xl border border-rose-100 hover:bg-rose-100 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </header>

      {/* Button Section / Tab Switcher */}
      <div className="flex bg-slate-200 p-1.5 rounded-2xl shadow-inner">
        <button 
          onClick={() => setActiveTab('scans')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'scans' ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <ICONS.Scan />
          <span>{t.cropAnalysis}</span>
        </button>
        <button 
          onClick={() => setActiveTab('tasks')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'tasks' ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <ICONS.Calendar />
          <span>Task History</span>
        </button>
      </div>

      <div className="space-y-4">
        {activeTab === 'scans' ? (
          scans.length > 0 ? (
            scans.map(scan => (
              <div key={scan.id} className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm flex flex-col sm:flex-row group transition-all hover:shadow-md">
                <div className="w-full sm:w-40 h-40 bg-slate-100 relative overflow-hidden flex-shrink-0">
                  {scan.image ? (
                    <img src={scan.image} className="w-full h-full object-cover" alt={scan.cropType} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <ICONS.Scan />
                    </div>
                  )}
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/50 backdrop-blur rounded-lg text-[10px] text-white font-bold">
                    {(scan.confidence * 100).toFixed(0)}% AI Confidence
                  </div>
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-extrabold text-slate-800 capitalize text-xl">{scan.cropType}</h3>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        scan.disease === 'none' || !scan.disease ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {scan.disease && scan.disease !== 'none' ? scan.disease : 'Healthy Crop'}
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      {new Date(scan.timestamp).toLocaleString()}
                    </p>
                    
                    {/* Display structured actions */}
                    {scan.actions && scan.actions.length > 0 ? (
                       <div className="mt-2 space-y-1">
                          {scan.actions.slice(0, 2).map((action, i) => (
                             <div key={i} className="flex gap-2 text-sm text-slate-600">
                                <span className="text-emerald-500 font-bold">{i+1}.</span>
                                <span className="font-medium">{action.title}</span>
                             </div>
                          ))}
                          {scan.actions.length > 2 && <p className="text-xs text-slate-400 pl-4">+{scan.actions.length - 2} more steps</p>}
                       </div>
                    ) : (
                       <p className="text-sm text-slate-600 line-clamp-2 italic">"View details for recommendations"</p>
                    )}

                    {/* Compact Guide Indicator */}
                    {scan.plantingGuide && (
                      <div className="mt-2 pt-2 border-t border-slate-100 flex gap-3 text-xs text-slate-400 font-bold">
                         <span className="flex items-center gap-1"><ICONS.Sun className="w-3 h-3" /> {scan.plantingGuide.season}</span>
                         <span className="flex items-center gap-1"><ICONS.Rain className="w-3 h-3" /> {scan.plantingGuide.wateringNeeds.split('.')[0].substring(0, 15)}...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-24 bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] space-y-4">
              <div className="mx-auto w-16 h-16 bg-slate-50 text-slate-200 rounded-3xl flex items-center justify-center">
                <ICONS.Scan />
              </div>
              <p className="text-slate-400 font-bold">No crop scans in your archive yet.</p>
              <Link to="/analysis" className="inline-block px-6 py-2 bg-emerald-600 text-white font-bold rounded-xl text-sm">Start Scanning</Link>
            </div>
          )
        ) : (
          activities.length > 0 ? (
            activities.map(task => (
              <div key={task.id} className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm flex items-center space-x-5 border-l-8 border-l-emerald-500 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
                  <ICONS.Calendar />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-800 text-lg">{task.title}</h3>
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-100 px-2 py-1 rounded-lg uppercase tracking-widest">Done</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 font-medium">{task.description}</p>
                  <div className="flex items-center mt-2 text-xs text-slate-400 font-bold uppercase tracking-wider">
                     <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-emerald-500"><polyline points="20 6 9 17 4 12"/></svg>
                     Completed: {task.date}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-24 bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] space-y-4">
              <div className="mx-auto w-16 h-16 bg-slate-50 text-slate-200 rounded-3xl flex items-center justify-center">
                <ICONS.Calendar />
              </div>
              <p className="text-slate-400 font-bold">No completed tasks in your log.</p>
              <Link to="/calendar" className="inline-block px-6 py-2 bg-emerald-600 text-white font-bold rounded-xl text-sm">Go to Calendar</Link>
            </div>
          )
        )}
      </div>

      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-4">
        <h3 className="font-bold text-lg flex items-center">
           <ICONS.Sparkles />
           <span className="ml-2">About Local Storage</span>
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">
           Your data is stored privately on this device. For permanent safekeeping, use the <strong>Save to Device</strong> button to download your history as a file. This ensures you never lose your farming insights even if you clear your browser data.
        </p>
      </div>
    </div>
  );
};

export default History;
