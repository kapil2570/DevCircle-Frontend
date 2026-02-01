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
      const response = await FetchAPI(
        `user/feed?limit=${paginationLimit}`,
        {},
        "GET",
      );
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
    <div className="relative flex justify-center min-h-[calc(100dvh-120px)] items-center">
      {feed && feed.length > 0 ? (
        <div className="bg-red-300 rounded-box max-w-md w-full p-4 flex justify-center">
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
        <div className="flex w-full max-w-xl items-center justify-center rounded-xl p-25 bg-base-200 text-center">
          <p className="text-2xl font-semibold text-base-content/60">
            That's it For Now 😉
          </p>
        </div>
      )}
      {isErrorOccurred && (
        <div className="toast toast-top toast-center mb-12 font-bold">
          <div className="alert alert-error">
            <span>Failed to complete the action...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feed;
