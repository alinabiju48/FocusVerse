
import React, { useState, useMemo } from 'react';
import { StudyMode, AmbianceType, User } from './types';
import { AMBIANCE_OPTIONS } from './constants';
import PomodoroTimer from './components/PomodoroTimer';
import AmbianceControls from './components/AmbianceControls';

const App: React.FC = () => {
  const [mode, setMode] = useState<StudyMode>(StudyMode.IDLE);
  const [ambiance, setAmbiance] = useState<AmbianceType>(AmbianceType.COZY_ROOM);

  const currentAmbianceConfig = useMemo(() => 
    AMBIANCE_OPTIONS.find(a => a.type === ambiance) || AMBIANCE_OPTIONS[0],
    [ambiance]
  );

  const renderLobby = () => (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-slate-50">
      <div className="max-w-4xl w-full flex flex-col items-center">
        <header className="text-center mb-16 animate-[fadeIn_0.8s_ease-out]">
          <div className="inline-block p-4 rounded-3xl bg-indigo-600 text-white mb-6 shadow-2xl shadow-indigo-200">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-7xl font-bold tracking-tighter mb-4 text-slate-900">
            FocusVerse
          </h1>
          <p className="text-slate-400 text-xl font-light">Your sanctuary for deep, distraction-free work.</p>
        </header>

        <button 
          onClick={() => setMode(StudyMode.ALONE)}
          className="group relative w-full max-w-md h-64 rounded-[2.5rem] overflow-hidden bg-white border border-slate-100 shadow-2xl hover:shadow-indigo-100 hover:border-indigo-200 transition-all duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
            alt="Enter Sanctuary" 
          />
          <div className="absolute bottom-0 p-8 z-20 w-full text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Enter Your Sanctuary</h3>
            <p className="text-sm text-slate-500 mb-0 leading-relaxed">Solo focus with personalized ambiance.</p>
          </div>
        </button>
      </div>
    </div>
  );

  const renderStudySpace = () => (
    <div 
      className="h-screen w-full relative flex overflow-hidden transition-all duration-1000"
      style={{
        backgroundImage: `url(${currentAmbianceConfig.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Visual Overlay to Soften the Background for Light Mode */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />

      {/* Modern Dashboard Layout */}
      <div className="relative z-10 flex w-full h-full p-4 lg:p-6 gap-6">
        
        {/* Main Center Area: Timer */}
        <div className="flex-1 flex flex-col relative">
          {/* Top Floating Nav */}
          <div className="flex items-center justify-between p-4 glass-white rounded-3xl border border-white/40 shadow-xl mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-200">
                FV
              </div>
              <h2 className="text-slate-800 font-bold text-lg">FocusVerse</h2>
            </div>
            
            <button 
              onClick={() => setMode(StudyMode.IDLE)}
              className="px-5 py-2 rounded-2xl bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
            >
              Finish Session
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="animate-[scaleIn_0.6s_ease-out]">
              <PomodoroTimer />
            </div>
          </div>
        </div>

        {/* Sidebar: Controls */}
        <aside className="w-[380px] h-full flex flex-col gap-6 overflow-y-auto pr-2 pb-2 scroll-smooth animate-[slideLeft_0.5s_ease-out]">
          <AmbianceControls 
            currentAmbiance={ambiance} 
            onAmbianceChange={setAmbiance} 
          />
          
          <div className="glass-white rounded-3xl p-6 border border-white/40 shadow-xl text-center">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest mb-2">Daily Inspiration</p>
            <p className="text-slate-800 text-sm font-medium leading-relaxed italic">
              "Focus is a matter of deciding what things you're not going to do."
            </p>
          </div>
        </aside>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideLeft { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/20 selection:text-indigo-900">
      {mode === StudyMode.IDLE ? renderLobby() : renderStudySpace()}
    </div>
  );
};

export default App;
