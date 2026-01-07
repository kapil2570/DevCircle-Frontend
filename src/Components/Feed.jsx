import React, { useEffect } from 'react'
import FetchAPI from '../Helpers/FetchAPI'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from '../Utils/feedSlice';
import FeedCards from './feedCards';

const Feed = () => {

  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  const getFeed = async () => {

    try {
      const response = await FetchAPI("user/feed", {}, "GET");
      dispatch(addFeed(response.data));
    } catch(err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if(!feed) {
      getFeed();
    }
  }, []);

  return (
    <div className="carousel carousel-center bg-red-300 rounded-box max-w-md space-x-4 p-4 my-20 mx-160">
      {
        Array.isArray(feed) && feed.map((user) => {
          return <FeedCards user={user} />
        }) 
      }
    </div>
  )
}

export default Feed