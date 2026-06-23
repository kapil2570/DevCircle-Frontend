import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FetchAPI from "../Helpers/FetchAPI";

const AssessmentPrompt = () => {
  const [promptText, setPromptText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const loadingMessages = [
    "Analyzing prompt context...",
    "Calibrating difficulty curve...",
    "Generating diverse question set...",
    "Validating technical accuracy...",
    "Finalizing assessment engine..."
  ];

  useEffect(() => {
    let interval;
    if(isGenerating) {
      interval = setInterval(() => {
        setLoadingStep((prev) => prev < loadingMessages.length - 1 ? prev + 1 : prev);
      }, 500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);

  }, [isGenerating]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsGenerating(true);
      const response = await FetchAPI("assessment/generate", { prompt: promptText }, "POST");
      const assessmentId = response.assessment._id;
      navigate(`/assessment/${assessmentId}`);
    } catch (err) {
      setErrorMessage(err.message);
      setTimeout(() => {
        setErrorMessage(null);
      }, 3000);
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 font-sans selection:bg-indigo-500/30 overflow-hidden">
      
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[#f8fafc]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className={`absolute top-[5%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-400/20 to-purple-400/20 blur-[120px] transition-all duration-1000 ${isGenerating ? 'scale-110 opacity-80 animate-pulse' : 'scale-100 opacity-50'}`} />
        <div className={`absolute bottom-[5%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20 blur-[120px] transition-all duration-1000 ${isGenerating ? 'scale-110 opacity-80 animate-pulse delay-75' : 'scale-100 opacity-50'}`} />
      </div>

      <div className="w-full max-w-2xl relative z-10 flex flex-col bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[2.5rem] shadow-[0_20px_80px_-15px_rgba(79,70,229,0.15)] ring-1 ring-slate-900/5 transition-all duration-700 overflow-hidden shrink-0">
        
        <div className="p-8 sm:p-10 pb-4 flex flex-col items-center text-center shrink-0">
          
          <div className="relative flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-white shadow-[0_10px_40px_-10px_rgba(79,70,229,0.3)] ring-1 ring-black/5 group transition-all duration-500 overflow-hidden shrink-0">
            <div className={`absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isGenerating ? 'opacity-100' : ''}`}></div>
            
            {isGenerating && (
              <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,#e2e8f0_0%,#818cf8_50%,#e2e8f0_100%)] animate-spin opacity-30"></div>
            )}
            <div className="absolute inset-[2px] bg-white rounded-[0.85rem] z-0"></div>

            {isGenerating ? (
              <svg className="w-8 h-8 text-indigo-500 animate-pulse relative z-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600 relative z-10 group-hover:scale-110 transition-transform duration-500">
                <path d="M12 2v20"></path>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            )}
            
            {!isGenerating && (
              <div className="absolute top-0.5 right-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full shadow-md ring-2 ring-white">
                AI
              </div>
            )}
          </div>
          
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 tracking-tight leading-none bg-[length:200%_auto] animate-[gradient_8s_ease_infinite]">
            Neural Assessment
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-3 max-w-[380px] leading-relaxed mx-auto">
            Describe the technical domain you want to evaluate. The AI will dynamically synthesize a tailored assessment.
          </p>
        </div>

        <form id="assessment-form" onSubmit={handleSubmit} className="px-8 sm:px-10 pb-6 flex flex-col gap-5 shrink-0 relative">
          
          <div className={`transition-all duration-700 flex flex-col shrink-0 ${isGenerating ? 'opacity-30 pointer-events-none scale-[0.98] blur-[1px]' : 'opacity-100 scale-100'}`}>
            <div className="relative flex flex-col group">
              
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
              
              <div className="relative flex flex-col bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden ring-1 ring-black/5">
                <div className="flex items-center px-6 py-3 border-b border-slate-100 bg-slate-50/50 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)] mr-2.5"></span>
                  <label htmlFor="assessmentPrompt" className="text-[10px] font-black text-slate-600 uppercase tracking-[0.15em]">
                    System Prompt
                  </label>
                </div>
                
                <textarea
                  id="assessmentPrompt"
                  className="w-full h-32 bg-transparent px-6 py-4 text-sm text-slate-800 focus:outline-none transition-all resize-none font-medium placeholder:text-slate-400 leading-relaxed overflow-hidden"
                  placeholder="Provide parameters for your evaluation. e.g., 'Generate an advanced 10-question quiz on React Hooks, focusing specifically on useEffect dependencies and custom hook optimization.'"
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  disabled={isGenerating}
                ></textarea>
                
                <div className="px-5 py-2.5 flex items-center justify-end bg-white border-t border-slate-50/80 shrink-0">
                  {promptText.length > 0 && (
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-md mr-auto">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                      Ready
                    </span>
                  )}
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${promptText.length > 10 ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                    {promptText.length} / 500
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-4 shrink-0">
              <button type="button" onClick={() => setPromptText("Evaluate intermediate knowledge of TypeScript generics, utility types, and type inference.")} className="px-3 py-1.5 rounded-xl border border-slate-200/80 bg-white text-[10px] font-bold text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer">
                TypeScript Generics
              </button>
              <button type="button" onClick={() => setPromptText("Test understanding of distributed systems, event-driven architecture, and handling eventual consistency.")} className="px-3 py-1.5 rounded-xl border border-slate-200/80 bg-white text-[10px] font-bold text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer">
                System Architecture
              </button>
              <button type="button" onClick={() => setPromptText("Assess proficiency in optimizing React performance: memoization, code-splitting, and render cycles.")} className="px-3 py-1.5 rounded-xl border border-slate-200/80 bg-white text-[10px] font-bold text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer">
                React Performance
              </button>
            </div>
          </div>
          
          {isGenerating && (
            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center justify-end bg-white/40 backdrop-blur-md h-full pb-4 pt-4 shrink-0 border-t border-white/50">
               <div className="w-full max-w-sm px-8 bg-white/80 p-6 rounded-3xl shadow-[0_20px_40px_-10px_rgba(79,70,229,0.1)] ring-1 ring-slate-900/5">
                 <div className="flex justify-between items-end mb-4">
                   <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-2">
                     <svg className="w-4 h-4 animate-spin text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                     Processing
                   </span>
                   <span className="text-xs font-bold text-slate-800">{Math.round(((loadingStep + 1) / loadingMessages.length) * 100)}%</span>
                 </div>
                 
                 <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-4 shadow-inner">
                   <div 
                      className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_auto] animate-[gradient_2s_linear_infinite] rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                   ></div>
                 </div>

                 <div className="h-5 relative overflow-hidden flex justify-center">
                   <p key={loadingStep} className="text-[11px] font-bold text-slate-600 animate-in slide-in-from-bottom-4 fade-in duration-300 absolute text-center w-full">
                     {loadingMessages[loadingStep]}
                   </p>
                 </div>
               </div>
            </div>
          )}

        </form>

        <div className="shrink-0 p-6 sm:px-10 bg-white/90 backdrop-blur-xl border-t border-slate-100 relative z-30">
          <button
            form="assessment-form"
            type="submit"
            disabled={!promptText.trim() || isGenerating}
            className={`w-full py-4 rounded-2xl font-bold tracking-wide text-sm transition-all relative overflow-hidden group flex items-center justify-center gap-3 ${
              isGenerating || !promptText.trim()
              ? "bg-slate-50 text-slate-400 border border-slate-200/80 shadow-sm cursor-not-allowed" 
              : "bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 text-white shadow-[0_8px_20px_-6px_rgba(99,102,241,0.5)] ring-1 ring-inset ring-white/20 bg-[length:200%_auto] hover:animate-[gradient_3s_linear_infinite] active:scale-[0.98] cursor-pointer"
            }`}
          >
            {isGenerating ? (
              <span className="tracking-widest uppercase text-xs">Synthesizing...</span>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-md group-hover:rotate-12 transition-transform duration-300">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
                Initialize Engine
              </>
            )}
          </button>
        </div>
      </div>
      {(errorMessage) && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none w-full max-w-sm px-4">
          <div className={`alert rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] px-6 py-4 flex items-center gap-3 ring-1 backdrop-blur-xl border-rose-200 bg-rose-50/95 text-rose-600 ring-rose-500/10`}>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-rose-400`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 bg-rose-500`}></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">
              {errorMessage}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentPrompt;