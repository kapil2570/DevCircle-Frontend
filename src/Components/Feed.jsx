import React, { useEffect, useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../Utils/feedSlice";
import FeedCards from "./FeedCard";
import { hideLoader, showLoader } from "../Utils/uiSlice";

const Feed = () => {
  const [currCardIndex, setCurrCardIndex] = useState(0);
  const [paginationLimit, setPaginationLimit] = useState(10);
  const [isErrorOccurred, setIsErrorOccurred] = useState(false);
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  const getFeed = async () => {
    dispatch(showLoader());
    try {
      const response = await FetchAPI(`user/feed?limit=${paginationLimit}`, {}, "GET");
      dispatch(addFeed(response.data));
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
    dispatch(hideLoader());
  };

  useEffect(() => {
    if (!feed) {
      getFeed();
    }
  }, []);

  return (
    <div className="relative flex-1 w-full h-full flex flex-col justify-center items-center p-4 md:p-8 overflow-hidden">
      
      {/* 🎨 LIGHT PREMIUM BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/40 to-purple-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-200/40 to-cyan-100/40 blur-[120px]" />
      </div>

      {feed && feed.length > 0 ? (
        <div className="w-full max-w-[400px] z-10 relative">
          <FeedCards
            user={feed[currCardIndex]}
            currCardIndex={currCardIndex}
            setCurrCardIndex={setCurrCardIndex}
            feed={feed}
            getFeed={getFeed}
            setIsErrorOccurred={setIsErrorOccurred}
          />
        </div>
      ) : (
        /* Pristine Empty State Card */
        <div className="flex flex-col items-center justify-center rounded-[2.5rem] border border-slate-200/80 bg-white/70 p-12 sm:p-16 text-center backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] z-10 my-10 max-w-[400px] w-full ring-1 ring-slate-900/5">
          
          <div className="w-20 h-20 mb-8 rounded-3xl bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center border border-indigo-100 shadow-sm ring-1 ring-black/5">
            <span className="text-4xl">✨</span>
          </div>
          
          <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none">
            You're all caught up.
          </h2>
          
          <p className="text-slate-500 mt-4 font-medium text-sm leading-relaxed max-w-[280px]">
            You've seen all available developers for now. Time to start building!
          </p>
          
          <button 
            onClick={getFeed} 
            className="mt-10 px-8 py-4 rounded-2xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white text-sm font-bold tracking-wide shadow-[0_8px_20px_-6px_rgba(79,70,229,0.4)] ring-1 ring-inset ring-white/20 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98] transition-all duration-200 cursor-pointer relative overflow-hidden group"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            Refresh Feed
          </button>
        </div>
      )}

      {/* Elegant Error Toast */}
      {isErrorOccurred && (
        <div className="toast toast-top toast-center z-[100] mt-16 sm:mt-4 pointer-events-none">
          <div className="alert alert-error rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-rose-200 bg-rose-50/95 backdrop-blur-xl text-rose-600 flex items-center gap-3 px-6 py-4 ring-1 ring-rose-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="text-xs font-black uppercase tracking-widest">Action Failed</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feed;