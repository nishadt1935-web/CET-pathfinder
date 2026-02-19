
import React, { useState, useEffect } from 'react';
import { generatePlan } from './services/geminiService';
import { StudyPlan, UserLevel } from './types';
import Header from './components/Header';
import PlanSection from './components/PlanSection';
import RoutineTable from './components/RoutineTable';

const App: React.FC = () => {
  const [level, setLevel] = useState<UserLevel>(UserLevel.AVERAGE);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const generated = await generatePlan(level);
      setPlan(generated);
    } catch (err) {
      setError('Could not generate plan. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {!plan && !loading && (
          <div className="max-w-2xl mx-auto text-center py-16">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">
              Your 2-Year Path to Success
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              Personalized integrated study plan for Maharashtra State Board & MHT-CET 2027.
              Choose your current level to begin.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {Object.values(UserLevel).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLevel(lvl)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    level === lvl 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-600/20' 
                    : 'border-slate-200 hover:border-indigo-300 text-slate-600'
                  }`}
                >
                  <span className="block font-bold mb-1">{lvl}</span>
                  <span className="text-xs opacity-75">
                    {lvl === UserLevel.BEGINNER ? 'Needs more basics' : 
                     lvl === UserLevel.AVERAGE ? 'Balanced focus' : 
                     'Advanced MCQs'}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerate}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-full text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
            >
              Generate My Study Plan
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-900">Creating Your Roadmap...</h3>
              <p className="text-slate-500">Integrating Class XI/XII textbooks with MHT-CET strategies.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center mb-8">
            {error}
            <button onClick={handleGenerate} className="ml-4 font-bold underline">Retry</button>
          </div>
        )}

        {plan && !loading && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-indigo-600 p-6 rounded-2xl text-white shadow-xl shadow-indigo-600/20">
              <div>
                <h2 className="text-2xl font-bold">2-Year Strategic Integrated Plan</h2>
                <p className="text-indigo-100">Curated for {level} students targeting MHT-CET 2027</p>
              </div>
              <button 
                onClick={() => setPlan(null)} 
                className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded border border-white/20 transition-colors no-print"
              >
                Change Level
              </button>
            </div>

            <section id="syllabus-plan">
              <PlanSection title="Class XI: Foundation Year" plan={plan.year1} color="indigo" />
              <PlanSection title="Class XII: Performance Year" plan={plan.year2} color="emerald" />
            </section>

            <section id="daily-routine" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RoutineTable 
                title="School Day Schedule" 
                slots={plan.dailyRoutine.weekday} 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              />
              <RoutineTable 
                title="Weekend/Holiday Schedule" 
                slots={plan.dailyRoutine.weekend} 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
              />
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Study Strategy & Tips
                  </h3>
                  <ul className="space-y-3">
                    {plan.tips.map((tip, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-700">
                        <span className="text-indigo-600 font-bold">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Common Mistakes to Avoid
                  </h3>
                  <ul className="space-y-3">
                    {plan.mistakes.map((m, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-700">
                        <span className="text-red-600 font-bold">×</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-indigo-900 text-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    Recommended Books
                  </h3>
                  <div className="space-y-6">
                    {plan.books.map((book, i) => (
                      <div key={i}>
                        <h4 className="font-bold text-indigo-300 text-sm uppercase tracking-wider mb-2">{book.subject}</h4>
                        <ul className="text-xs space-y-1.5 opacity-90">
                          {book.recommendations.map((rec, j) => (
                            <li key={j} className="flex gap-2">
                              <span>•</span> {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <footer className="text-center py-10 border-t border-slate-200 no-print">
              <p className="text-slate-400 text-sm italic">
                "Consistency is the key. Stick to the plan, and results will follow." - Your Academic Mentor
              </p>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
