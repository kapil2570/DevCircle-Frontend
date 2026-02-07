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
    <div className="relative flex justify-center items-center bg-slate-950 p-4">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />

      {feed && feed.length > 0 ? (
        <div className="w-full max-w-md z-10">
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
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/40 p-16 text-center backdrop-blur-xl z-10 my-10">
          <span className="text-6xl mb-6">☕</span>
          <h2 className="text-2xl font-black text-white tracking-tight">End of the Feed</h2>
          <p className="text-slate-500 mt-2 max-w-[250px]">You've seen all available developers for now. Time to build something!</p>
          <button onClick={getFeed} className="mt-8 text-sm font-bold text-blue-400 hover:text-blue-300 cursor-pointer">Refresh Feed</button>
        </div>
      )}

      {isErrorOccurred && (
        <div className="toast toast-top toast-center z-[100]">
          <div className="alert alert-error rounded-2xl shadow-2xl border border-red-500/50 bg-red-950 text-red-200">
            <span className="text-xs font-bold uppercase tracking-widest">Action Failed</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feed;