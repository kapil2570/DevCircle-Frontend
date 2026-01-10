import React, { useEffect, useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../Utils/feedSlice";
import FeedCards from "./FeedCard";
import Loader from "./Loader";

const Feed = () => {
  const [loader, setLoader] = useState(false);
  const [currCardIndex, setCurrCardIndex] = useState(0);
  const [paginationLimit, setPaginationLimit] = useState(10);
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  const getFeed = async () => {
    setLoader(true);
    try {
      const response = await FetchAPI(
        `user/feed?limit=${paginationLimit}`,
        {},
        "GET"
      );
      dispatch(addFeed(response.data));
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
    setLoader(false);
  };

  useEffect(() => {
    if (!feed) {
      getFeed();
    }
  }, []);

  return (
    <div className="relative flex justify-center items-center h-[85vh]">
      {loader && <Loader />}
      {feed && feed.length > 0 ? (
        <div className="bg-red-300 rounded-box max-w-100 p-4 my-20 mx-158 flex justify-center">
          <FeedCards
            user={feed[currCardIndex]}
            currCardIndex={currCardIndex}
            setCurrCardIndex={setCurrCardIndex}
            feed={feed}
            getFeed={getFeed}
            setLoader={setLoader}
          />
        </div>
      ) : (
        <div className="flex h-60 w-150 items-center justify-center rounded-xl bg-base-200 text-center">
          <p className="text-2xl font-semibold text-base-content/60">
            That's it For Now 😉
          </p>
        </div>
      )}
    </div>
  );
};

export default Feed;
