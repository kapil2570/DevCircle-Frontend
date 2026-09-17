import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FetchAPI from "../Helpers/FetchAPI";
import { hideLoader, showLoader } from "../Utils/uiSlice";
import { useDispatch } from "react-redux";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  const [metrics, setMetrics] = useState({});

  const [performanceTrend, setPerformanceTrend] = useState([]);

  const [recentAssessments, setRecentAssessments] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      dispatch(showLoader());
      setIsLoading(true);
      try {
        const response = await FetchAPI("dashboard", {}, "GET");
        const dashboard = response?.dashboard;
        setMetrics(dashboard?.metrics);
        setPerformanceTrend(dashboard?.performanceTrend);
        setRecentAssessments(dashboard?.recentAssessments);
      } catch (err) {
        console.error(err);
      }
      dispatch(hideLoader());
      setIsLoading(false);
    };
    fetchDashboardData();
  }, []);

  useEffect(() => {
    console.log(metrics);
  }, [metrics]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans selection:bg-indigo-500/30 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[#f8fafc]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="absolute top-[5%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-400/20 to-purple-400/20 blur-[120px] transition-all duration-1000 scale-100 opacity-50" />
        <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20 blur-[120px] transition-all duration-1000 scale-100 opacity-50" />
      </div>

      <div className="w-full max-w-6xl relative z-10 flex flex-col bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[2.5rem] shadow-[0_20px_80px_-15px_rgba(79,70,229,0.15)] ring-1 ring-slate-900/5 transition-all duration-700 h-full max-h-[900px] overflow-hidden shrink-0">
        <div className="shrink-0 px-8 sm:px-10 py-6 border-b border-slate-100 bg-white/50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-md ring-2 ring-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="9" y1="21" x2="9" y2="9"></line>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
                DevCircle Workspace
              </h1>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                Neural Analytics Overview
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/assessment")}
            className="hidden sm:flex px-6 py-2.5 rounded-xl font-bold text-xs transition-all bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:shadow-sm items-center gap-2 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            New Assessment
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-10 flex flex-col gap-8 min-h-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 shrink-0">
            {[
              {
                label: "Average Score",
                value: metrics?.avgScore + "%",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
                color: "indigo",
              },
              {
                label: "Submitted",
                value: metrics?.totalCompleted,
                icon: "M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3",
                color: "emerald",
              },
              {
                label: "Highest Score",
                value: metrics?.highestScore + "%",
                icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
                color: "amber",
              },
              {
                label: "Pending",
                value: metrics?.pending,
                icon: "M12 8v4l3 3 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
                color: "rose",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm ring-1 ring-black/5 relative overflow-hidden group hover:border-${stat.color}-200 transition-colors`}
              >
                <div
                  className={`absolute -right-4 -top-4 w-16 h-16 rounded-full bg-${stat.color}-50/50 group-hover:scale-150 transition-transform duration-500 ease-out`}
                ></div>
                <div className="relative z-10 flex flex-col">
                  <div
                    className={`w-8 h-8 rounded-lg bg-${stat.color}-50 flex items-center justify-center text-${stat.color}-500 mb-3`}
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={stat.icon} />
                    </svg>
                  </div>
                  <span className="text-3xl font-black text-slate-800 tracking-tight">
                    {isLoading ? "-" : stat.value || 0}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col shrink-0">
            <div className="bg-white rounded-[2rem] border border-slate-200/80 shadow-sm ring-1 ring-black/5 p-6 flex flex-col h-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                  Performance Trend
                </h3>
                <span className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-md text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  Last 10 Sessions
                </span>
              </div>
              <div className="flex-1 flex items-end justify-between gap-2 h-40 pt-4 pb-2 border-b border-slate-100">
                {performanceTrend && performanceTrend.length > 0 ? (
                  performanceTrend.map((score, i) => (
                    <div
                      key={i}
                      className="w-full relative group h-full flex items-end justify-center"
                    >
                      <div
                        className="w-full max-w-[3rem] rounded-t-md bg-indigo-100 group-hover:bg-indigo-400 transition-colors relative"
                        style={{ height: `${score}%` }}
                      >
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md pointer-events-none">
                          {score}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50/50 border border-dashed border-slate-200 rounded-xl">
                    <svg className="w-6 h-6 text-slate-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3v18h18"></path>
                    </svg>
                    <span className="text-xs font-medium text-slate-400">Not enough data to display trend</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col bg-white border border-slate-200/80 rounded-[2rem] shadow-sm ring-1 ring-black/5 overflow-hidden shrink-0">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                Recent Sessions
              </h3>
            </div>

            <div className="flex flex-col">
              {recentAssessments && recentAssessments.length > 0 ? (
                recentAssessments.map((assessment, index) => (
                  <div
                    key={assessment._id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4 transition-colors hover:bg-slate-50/80 ${index !== recentAssessments.length - 1 ? "border-b border-slate-100" : ""}`}
                  >
                    <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-800 truncate">
                        {assessment.prompt}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {formatDate(assessment.updatedAt || assessment.createdAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-6 shrink-0">
                      <div className="flex items-center gap-4 w-32 justify-end">
                        {assessment.status === "submitted" ? (
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-black text-slate-900">
                              {assessment.overallScore} / {assessment.questions.length * 10}
                            </span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">
                              Score
                            </span>
                          </div>
                        ) : (
                          <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-100 text-[9px] font-black text-amber-600 uppercase tracking-widest">
                            {assessment.status}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          navigate(
                            assessment.status === "submitted"
                              ? `/assessment/report/${assessment._id}`
                              : `/assessment/${assessment._id}`,
                          )
                        }
                        className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all cursor-pointer ${
                          assessment.status === "submitted"
                            ? "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                            : "bg-indigo-500 text-white hover:bg-indigo-600 shadow-md"
                        }`}
                      >
                        {assessment.status === "submitted" ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center p-10 text-center">
                  <svg className="w-8 h-8 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></rect>
                    <line x1="9" y1="9" x2="15" y2="15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></line>
                    <line x1="15" y1="9" x2="9" y2="15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></line>
                  </svg>
                  <span className="text-sm font-medium text-slate-400">No recent sessions found</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;