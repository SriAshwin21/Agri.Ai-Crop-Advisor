
import React, { useState, useRef } from 'react';
import { ICONS, STRINGS } from '../constants';
import { Language, CropScan, ActionStep } from '../types';
import { geminiService } from '../services/geminiService';

const Analysis: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CropScan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const analysis: any = await geminiService.analyzeCrop(image, lang);
      const scan: CropScan = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        image: image,
        ...analysis
      };
      setResult(scan);
      const history = JSON.parse(localStorage.getItem('scans') || '[]');
      localStorage.setItem('scans', JSON.stringify([scan, ...history].slice(0, 20)));
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please ensure the image is clear and try again.");
    } finally {
      setLoading(false);
    }
  };

  const isHealthy = result ? (!result.disease || result.disease.toLowerCase() === 'none' || result.disease.toLowerCase().includes('healthy')) : false;

  return (
    <div className="space-y-8 pb-32">
      <header className="text-center space-y-2 animate-slideUp">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{t.cropAnalysis}</h1>
        <p className="text-slate-500 font-medium">Precision AI Diagnostics & Care Plans</p>
      </header>

      {/* Modern Upload Scanner */}
      <div className="relative max-w-lg mx-auto animate-popIn">
        <div className={`aspect-square w-full rounded-[3rem] overflow-hidden relative transition-all duration-700 ${
          image ? 'shadow-2xl shadow-emerald-500/30 ring-4 ring-white' : 'bg-white border-4 border-dashed border-slate-200 hover:border-emerald-400'
        }`}>
          {image ? (
            <>
               <img src={image} className="w-full h-full object-cover" alt="Scan" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
               
               {/* Scanning Laser Line */}
               {loading && (
                 <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_20px_#10b981] animate-[scan_2s_linear_infinite]"></div>
                    <style>{`
                      @keyframes scan {
                        0% { top: 0%; opacity: 0; }
                        50% { opacity: 1; }
                        100% { top: 100%; opacity: 0; }
                      }
                    `}</style>
                 </div>
               )}

               {loading && (
                 <div className="absolute inset-0 flex items-center justify-center bg-emerald-950/20 backdrop-blur-[2px]">
                   <div className="bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl flex flex-col items-center gap-4">
                      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-sm font-black text-emerald-900 uppercase tracking-widest">AI Analyzing...</span>
                   </div>
                 </div>
               )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-12 cursor-pointer relative z-10">
              <div className="w-24 h-24 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 hover:scale-110 transition-transform shadow-sm">
                <ICONS.Scan className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Capture Plant</h3>
              <p className="text-slate-500 mt-3 text-sm font-medium leading-relaxed">Take a clear photo of leaves or fruits<br/>for deep diagnosis.</p>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="absolute inset-0 opacity-0 cursor-pointer z-20"
          />
        </div>

        {/* Action Buttons */}
        {image && !loading && !result && (
           <div className="mt-8 grid grid-cols-2 gap-4">
              <button 
                onClick={() => setImage(null)}
                className="py-4 bg-white text-slate-600 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all"
              >
                Retake
              </button>
              <button 
                onClick={handleAnalyze}
                className="py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 hover:bg-emerald-500 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <ICONS.Sparkles className="w-5 h-5" />
                <span>{t.analyze}</span>
              </button>
           </div>
        )}
      </div>

      {error && (
        <div className="max-w-md mx-auto p-4 bg-rose-50 text-rose-600 rounded-2xl text-center font-bold animate-slideUp border border-rose-100">
          <ICONS.AlertTriangle className="w-5 h-5 mx-auto mb-1" />
          {error}
        </div>
      )}

      {/* Results Dashboard */}
      {result && (
        <div className="space-y-8 animate-slideUp max-w-2xl mx-auto">
           
           {/* 1. Primary Diagnosis */}
           <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100">
              <div className="flex justify-between items-start mb-8">
                 <div>
                    <span className="text-xs font-black uppercase text-slate-400 tracking-widest">Target Crop</span>
                    <h2 className="text-4xl font-black text-slate-900 capitalize mt-1 tracking-tight">{result.cropType}</h2>
                 </div>
                 {/* Precision AI Confidence Indicator */}
                 <div className="px-5 py-3 bg-emerald-50 rounded-[2rem] text-center border border-emerald-100 shadow-sm flex flex-col items-center justify-center transition-all hover:bg-emerald-100/50">
                    <span className="text-[10px] font-black uppercase text-emerald-600/60 block tracking-[0.2em] mb-1">Diagnostic Certainty</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-emerald-700">{(result.confidence * 100).toFixed(0)}</span>
                        <span className="text-sm font-bold text-emerald-600/70">%</span>
                    </div>
                    <div className={`mt-2 px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                        result.confidence > 0.9 ? 'bg-emerald-500 text-white' : 
                        result.confidence > 0.7 ? 'bg-amber-400 text-amber-900' : 'bg-slate-200 text-slate-600'
                    }`}>
                        {result.confidence > 0.9 ? 'Verified Precision' : result.confidence > 0.7 ? 'Reliable Analysis' : 'Requires Review'}
                    </div>
                 </div>
              </div>

              {/* Status Badge */}
              <div className={`rounded-3xl p-6 flex items-center gap-6 ${isHealthy ? 'bg-emerald-50 border border-emerald-100' : 'bg-rose-50 border border-rose-100'}`}>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${isHealthy ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                       {isHealthy ? <ICONS.CheckCircle className="w-8 h-8" /> : <ICONS.AlertTriangle className="w-8 h-8" />}
                  </div>
                  <div>
                      <h3 className={`text-2xl font-black tracking-tight ${isHealthy ? 'text-emerald-900' : 'text-rose-900'}`}>{isHealthy ? "Healthy & Vigorous" : result.disease}</h3>
                      <p className={`font-medium text-sm opacity-80 ${isHealthy ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isHealthy ? "No signs of infestation or disease detected." : "Urgent treatment recommended to prevent spread."}
                      </p>
                  </div>
              </div>
              
              {/* Soil Stats Gagues */}
              <div className="mt-10 space-y-6">
                <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                  Soil Estimation (N-P-K & pH)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { l: 'Nitrogen (N)', v: parseInt(result.npk.n), color: 'bg-blue-500' },
                    { l: 'Phosphorus (P)', v: parseInt(result.npk.p), color: 'bg-indigo-500' },
                    { l: 'Potassium (K)', v: parseInt(result.npk.k), color: 'bg-violet-500' },
                    { l: 'Acidity (pH)', v: parseFloat(result.npk.ph), color: 'bg-teal-500', max: 14 }
                  ].map((s, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-600">
                        <span>{s.l}</span>
                        <span>{s.v}{s.l.includes('pH') ? '' : '%'}</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${s.color} transition-all duration-1000`} 
                          style={{ width: `${(s.v / (s.max || 100)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
           </div>

           {/* 2. Planting Guide */}
           {result.plantingGuide && (
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 bg-emerald-500/20 rounded-xl">
                    <ICONS.Leaf className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight">Cultivation Blueprint</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/5 p-5 rounded-3xl border border-white/10">
                      <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest mb-1 block">Ideal Season</span>
                      <p className="font-bold text-lg">{result.plantingGuide.season}</p>
                   </div>
                   <div className="bg-white/5 p-5 rounded-3xl border border-white/10">
                      <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest mb-1 block">Harvesting</span>
                      <p className="font-bold text-lg">{result.plantingGuide.harvestDuration}</p>
                   </div>
                   <div className="col-span-2 bg-white/5 p-5 rounded-3xl border border-white/10">
                      <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest mb-1 block">Watering Needs</span>
                      <p className="text-sm font-medium leading-relaxed opacity-90">{result.plantingGuide.wateringNeeds}</p>
                   </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                   <h4 className="font-black text-xs uppercase tracking-widest text-emerald-400 mb-4">Risk Management</h4>
                   <ul className="space-y-3">
                      {result.plantingGuide.preventionTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-4 text-sm font-medium opacity-80">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                           {tip}
                        </li>
                      ))}
                   </ul>
                </div>
             </div>
           )}

           {/* 3. Action Steps */}
           <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                 <div className="w-1.5 h-6 bg-rose-500 rounded-full"></div>
                 Treatment Checklist
              </h3>
              
              <div className="space-y-4">
                 {result.actions.map((action: ActionStep, idx: number) => (
                   <div key={idx} className="flex gap-5 p-5 bg-slate-50 rounded-3xl border border-slate-100 group hover:border-emerald-300 transition-all">
                      <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-black text-slate-400 group-hover:text-emerald-600 transition-colors">
                        {idx + 1}
                      </div>
                      <div>
                         <h4 className="font-black text-slate-900 text-lg leading-tight mb-1">{action.title}</h4>
                         <p className="text-slate-500 text-sm font-medium leading-relaxed">{action.description}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <button 
             onClick={() => {
               setImage(null);
               setResult(null);
             }}
             className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-colors"
           >
             Start New Analysis
           </button>
        </div>
      )}
    </div>
  );
};

export default Analysis;
