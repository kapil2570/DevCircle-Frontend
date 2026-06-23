import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import FetchAPI from "../Helpers/FetchAPI";
import { showLoader, hideLoader } from "../Utils/uiSlice";

const AssessmentPage = () => {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [assessment, setAssessment] = useState();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Saved");
  const user = useSelector((store) => store.user);

  useEffect(() => {
    if (!assessmentId) return;

    const fetchAssessment = async () => {
      dispatch(showLoader());
      try {
        const response = await FetchAPI(
          `assessment/${assessmentId}`,
          {},
          "GET",
        );
        setAssessment(response.assessment);

        const initialAnswers = {};

        if (Array.isArray(response.assessment?.questions)) {
          response.assessment.questions.forEach((q) => {
            initialAnswers[q.questionNumber] = q.answerText;
          });
        }

        setAnswers(initialAnswers);
      } catch (err) {
        console.log(err);
        // navigate("/assessment");
      }
      dispatch(hideLoader());
    };

    fetchAssessment();
  }, [assessmentId, dispatch]);

  useEffect(() => {
    if (!assessment || assessment.status !== "ready") return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [assessment]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleOptionSelect = (qId, text) => {
    setAnswers((prev) => ({ ...prev, [qId]: text }));
  };

  const handleTextChange = (qId, text) => {
    setAnswers((prev) => ({ ...prev, [qId]: text }));
  };

  useEffect(() => {
    if (Object.keys(answers).length === 0 || assessment.questions?.length === 0)
      return;

    let questions = assessment.questions;

    const updatedQuestions = questions.map((q) => ({
      ...q,
      answerText: answers[q.questionNumber],
      answeredBy: user._id,
    }));

    const payload = { answers: updatedQuestions };

    setSaveStatus("Saving...");

    const timer = setTimeout(async () => {
      try {
        const response = await FetchAPI(
          `assessment/save/${assessmentId}`,
          payload,
          "POST",
        );
        setSaveStatus("Autosaved");
      } catch (err) {
        setSaveStatus("Save failed");
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [assessment, answers, assessmentId]);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    dispatch(showLoader());
    try {
      let questions = assessment.questions;

      const updatedQuestions = questions.map((q) => ({
        ...q,
        answerText: answers[q.questionNumber],
        answeredBy: user._id,
      }));

      const payload = { answers: updatedQuestions };
      await FetchAPI(`assessment/submit/${assessmentId}`, payload, "POST");
      navigate(`/assessment/report/${assessmentId}`);
    } catch (err) {
      console.error(err);
    }
    dispatch(hideLoader());
    setIsSubmitting(false);
  };

  if (!assessment) {
    return (
      <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none fixed">
          <div className="absolute inset-0 bg-[#f8fafc]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>
        <div className="w-full max-w-4xl relative z-10 flex flex-col bg-white/40 backdrop-blur-xl border border-white/40 rounded-[2.5rem] shadow-xl h-[80vh] overflow-hidden animate-pulse">
          <div className="h-20 bg-white/50 border-b border-slate-100"></div>
          <div className="flex-1 p-10">
            <div className="w-32 h-6 bg-slate-200/60 rounded-full mb-6"></div>
            <div className="w-3/4 h-8 bg-slate-200/60 rounded-xl mb-12"></div>
            <div className="space-y-4">
              <div className="w-full h-16 bg-slate-100/60 rounded-2xl"></div>
              <div className="w-full h-16 bg-slate-100/60 rounded-2xl"></div>
              <div className="w-full h-16 bg-slate-100/60 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = assessment?.questions[currentIdx];
  const questionId = currentQuestion.questionNumber;
  const isLastQuestion = currentIdx === assessment.questions.length - 1;
  const progressPercentage =
    ((currentIdx + 1) / assessment.questions.length) * 100;

  return (
    <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans selection:bg-indigo-500/30 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[#f8fafc]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-[5%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-400/10 to-purple-400/10 blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/10 to-cyan-400/10 blur-[120px] animate-[pulse_10s_ease-in-out_infinite_delay-1s]" />
      </div>

      <div className="w-full max-w-4xl relative z-10 flex flex-col bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[2.5rem] shadow-[0_20px_80px_-15px_rgba(79,70,229,0.12)] ring-1 ring-slate-900/5 transition-all duration-700 h-full overflow-hidden shrink-0">
        <div className="shrink-0 bg-white/50 border-b border-slate-100 px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-md ring-2 ring-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v20"></path>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-black text-slate-900 tracking-tight line-clamp-1 max-w-[200px] sm:max-w-[300px]">
                {assessment?.prompt || "Technical Assessment"}
              </h2>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                AI Generated Session
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 w-full sm:w-auto bg-white px-5 py-2.5 rounded-2xl border border-slate-200/80 shadow-sm ring-1 ring-black/5 shrink-0">
            <div className="flex flex-col">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                Progress
              </span>
              <span className="text-sm font-bold text-slate-800">
                {currentIdx + 1} / {assessment.questions.length}
              </span>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <div className="flex flex-col">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                Time Left
              </span>
              <span
                className={`text-sm font-bold tabular-nums ${timeLeft < 300 ? "text-rose-500 animate-pulse" : "text-slate-800"}`}
              >
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full h-1 bg-slate-100 shrink-0">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_auto] animate-[gradient_3s_linear_infinite] transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col p-6 sm:p-10 relative scroll-smooth min-h-0">
          <div className="max-w-3xl mx-auto w-full flex flex-col flex-1">
            <div className="mb-8 shrink-0">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Question {currentIdx + 1}
                </span>
                <span className="px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                  {currentQuestion.questionType === "mcq"
                    ? "Multiple Choice"
                    : "Descriptive"}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
                {currentQuestion.questionStatement}
              </h3>
            </div>

            <div className="flex-1 flex flex-col min-h-0">
              {currentQuestion.questionType === "mcq" && (
                <div className="grid grid-cols-1 gap-4 pb-4">
                  {currentQuestion.options?.map((optText, index) => {
                    const optKey = String.fromCharCode(65 + index);
                    const isSelected = answers[questionId] === optText;
                    return (
                      <button
                        key={index}
                        onClick={() => handleOptionSelect(questionId, optText)}
                        disabled={assessment.status !== "ready"}
                        className={`w-full text-left p-5 rounded-[1.25rem] border transition-all duration-300 flex items-center gap-5 group outline-none ${
                          isSelected
                            ? "bg-indigo-50/50 border-indigo-400 ring-4 ring-indigo-500/10 shadow-[0_8px_20px_-6px_rgba(79,70,229,0.15)]"
                            : "bg-white border-slate-200/80 hover:border-indigo-300 hover:bg-slate-50 hover:shadow-sm"
                        }`}
                      >
                        <div
                          className={`flex items-center justify-center w-10 h-10 rounded-xl border font-bold text-sm transition-colors shrink-0 ${
                            isSelected
                              ? "bg-indigo-500 border-indigo-500 text-white shadow-md"
                              : "bg-slate-50 border-slate-200 text-slate-400 group-hover:border-indigo-300 group-hover:text-indigo-500"
                          }`}
                        >
                          {optKey}
                        </div>
                        <span
                          className={`text-[15px] font-medium leading-relaxed ${isSelected ? "text-indigo-950" : "text-slate-700"}`}
                        >
                          {optText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.questionType === "descriptive" && (
                <div className="flex flex-col flex-1 relative group min-h-[300px]">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-[1.6rem] blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
                  <div className="relative flex-1 flex flex-col bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden ring-1 ring-black/5">
                    <textarea
                      className="flex-1 w-full h-full bg-slate-50/50 px-6 py-6 text-[15px] text-slate-800 focus:bg-white focus:outline-none transition-all resize-none custom-scrollbar font-medium placeholder:text-slate-400 leading-relaxed"
                      placeholder="Type your comprehensive answer here..."
                      value={answers[questionId] || ""}
                      onChange={(e) =>
                        handleTextChange(questionId, e.target.value)
                      }
                      disabled={assessment.status !== "ready"}
                    ></textarea>

                    <div className="px-5 py-3 flex items-center justify-between bg-white border-t border-slate-100 shrink-0">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          ></path>
                        </svg>
                        {saveStatus}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 px-3 py-1.5 rounded-lg border border-slate-200/60 bg-slate-50">
                        {(answers[questionId] || "").length}/1000 characters
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 p-6 sm:px-10 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex items-center justify-between gap-4 relative z-30">
          <button
            onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            disabled={currentIdx === 0}
            className={`px-6 py-4 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${
              currentIdx === 0
                ? "text-slate-300 cursor-not-allowed hidden sm:flex"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800 active:scale-[0.98]"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            Previous
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || assessment.status !== "ready"}
              className={`flex-1 sm:flex-none sm:min-w-[240px] py-4 px-8 rounded-2xl font-bold tracking-wide text-sm transition-all relative overflow-hidden group flex items-center justify-center gap-2 ${
                (isSubmitting || assessment.status !== "ready")
                  ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 text-white shadow-[0_8px_20px_-6px_rgba(99,102,241,0.5)] ring-1 ring-inset ring-white/20 bg-[length:200%_auto] hover:animate-[gradient_3s_linear_infinite] active:scale-[0.98] cursor-pointer"
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-slate-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-md"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Submit Assessment
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() =>
                setCurrentIdx((prev) =>
                  Math.min(assessment.questions.length - 1, prev + 1),
                )
              }
              className="flex-1 sm:flex-none sm:min-w-[200px] py-4 px-8 rounded-2xl font-bold tracking-wide text-sm transition-all relative overflow-hidden group flex items-center justify-center gap-2 bg-slate-900 text-white shadow-[0_8px_20px_-6px_rgba(15,23,42,0.4)] ring-1 ring-inset ring-white/10 hover:bg-slate-800 active:scale-[0.98] cursor-pointer"
            >
              Next Question
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssessmentPage;
