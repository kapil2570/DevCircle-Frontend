import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import FetchAPI from "../Helpers/FetchAPI";
import { showLoader, hideLoader } from "../Utils/uiSlice";

const ReportPage = () => {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [report, setReport] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");

  useEffect(() => {
    if (!assessmentId) return;

    const fetchReport = async () => {
      dispatch(showLoader());
      try {
        const response = await FetchAPI(`assessment/report/${assessmentId}`, {}, "GET");
        setReport(response.assessment);
      } catch (err) {
        navigate("/dashboard");
      }
      dispatch(hideLoader());
    };

    fetchReport();
  }, [assessmentId, dispatch, navigate]);

  if (!report || report.status !== "submitted") {
    return (
      <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none fixed">
          <div className="absolute inset-0 bg-[#f8fafc]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>
        <div className="w-full max-w-4xl relative z-10 flex flex-col items-center justify-center bg-white/40 backdrop-blur-xl border border-white/40 rounded-[2.5rem] shadow-xl h-[80vh] overflow-hidden">
          <div className="relative w-24 h-24 mb-8">
            <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-8 h-8 text-indigo-500 animate-pulse" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2 animate-pulse">Analyzing Responses</h2>
          <p className="text-sm font-medium text-slate-500">The neural engine is generating your comprehensive report...</p>
        </div>
      </div>
    );
  }

  const score = report.overallScore || 0;
  const percentageScore = report.questions.length === 0 ? 0 : (score * 100) / (report.questions.length * 10);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentageScore / 100) * circumference;

  return (
    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 font-sans selection:bg-indigo-500/30 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[#f8fafc]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="absolute top-[5%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-400/20 to-purple-400/20 blur-[120px] transition-all duration-1000 scale-100 opacity-50" />
        <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20 blur-[120px] transition-all duration-1000 scale-100 opacity-50" />
      </div>

      <div className="w-full max-w-5xl relative z-10 flex flex-col bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[2.5rem] shadow-[0_20px_80px_-15px_rgba(79,70,229,0.15)] ring-1 ring-slate-900/5 h-full overflow-hidden shrink-0">
        
        <div className="shrink-0 px-8 sm:px-12 py-8 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8 border-b border-slate-100 bg-gradient-to-b from-white/50 to-transparent">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                Evaluation Complete
              </span>
              <span className="text-[10px] font-bold text-slate-400 tracking-widest">
                {new Date(report.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug line-clamp-2">
              {report.prompt}
            </h1>
          </div>

          <div className="relative flex items-center justify-center shrink-0">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
              <circle 
                cx="64" 
                cy="64" 
                r={radius} 
                stroke="currentColor" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className={`${percentageScore >= 80 ? 'text-emerald-500' : percentageScore >= 60 ? 'text-amber-500' : 'text-rose-500'} transition-all duration-1000 ease-out`} 
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xxl font-black text-slate-900 tracking-tighter leading-none">{score} / {report.questions.length * 10}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Score</span>
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-6 px-8 sm:px-12 pt-4 border-b border-slate-100 bg-white/50">
          <button
            onClick={() => setActiveTab("summary")}
            className={`pb-4 text-xs font-black uppercase tracking-widest transition-colors relative ${activeTab === "summary" ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
          >
            Executive Summary
            {activeTab === "summary" && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-t-full shadow-[0_-2px_10px_rgba(79,70,229,0.5)]"></div>}
          </button>
          <button
            onClick={() => setActiveTab("details")}
            className={`pb-4 text-xs font-black uppercase tracking-widest transition-colors relative ${activeTab === "details" ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
          >
            Detailed Breakdown
            {activeTab === "details" && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-t-full shadow-[0_-2px_10px_rgba(79,70,229,0.5)]"></div>}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col bg-slate-50/30 p-8 sm:p-12 relative min-h-0">
          
          {activeTab === "summary" && (
            <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 shrink-0">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                  </div>
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Core Strengths</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {report.overallFeedback?.strengths && report.overallFeedback.strengths.length > 0 ? (
                    report.overallFeedback.strengths.map((strength, index) => (
                      <div key={index} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm ring-1 ring-black/5 flex items-start gap-4 hover:border-emerald-200 transition-colors">
                        <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                        <p className="text-sm font-medium text-slate-700 leading-relaxed">{strength}</p>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-1 md:col-span-2 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                      <svg className="w-6 h-6 text-slate-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg>
                      <span className="text-sm font-medium text-slate-400">No specific strengths identified in this session.</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-2"></div>

              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-100 text-amber-600 shrink-0">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                  </div>
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Areas for Improvement</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {report.overallFeedback?.improvements && report.overallFeedback.improvements.length > 0 ? (
                    report.overallFeedback.improvements.map((improvement, index) => (
                      <div key={index} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm ring-1 ring-black/5 flex items-start gap-4 hover:border-amber-200 transition-colors">
                        <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 shadow-[0_0_8px_rgba(251,191,36,0.8)]"></div>
                        <p className="text-sm font-medium text-slate-700 leading-relaxed">{improvement}</p>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-1 md:col-span-2 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                      <svg className="w-6 h-6 text-slate-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg>
                      <span className="text-sm font-medium text-slate-400">No areas for improvement identified.</span>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {activeTab === "details" && (
            <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
              {report.questions?.map((q, index) => (
                <div key={index} className="bg-white border border-slate-200/80 rounded-[2rem] shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col">
                  
                  <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="px-3 py-1 rounded-lg bg-slate-200/50 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        Question {q.questionNumber || index + 1}
                      </span>
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${q.score >= 8 ? 'bg-emerald-100 text-emerald-700' : q.score >= 5 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                        Score: {q.score}/10
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-slate-900 leading-snug">
                      {q.questionStatement}
                    </h4>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Answer</span>
                      <div className="px-5 py-4 bg-slate-50 border-l-4 border-indigo-400 rounded-r-xl text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {q.answerText || <span className="italic text-slate-400">No answer provided.</span>}
                      </div>
                    </div>

                    <div className="w-full h-px bg-slate-100"></div>

                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                        Neural Engine Feedback
                      </span>
                      <div className="px-5 py-4 bg-indigo-50/50 border border-indigo-100/60 rounded-xl text-sm font-medium text-indigo-900 leading-relaxed whitespace-pre-wrap">
                        {q.feedback}
                      </div>
                    </div>
                  </div>
                  
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ReportPage;