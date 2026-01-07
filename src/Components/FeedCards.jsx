import React from "react";

const FeedCards = ({ user }) => {
  return (
    <div className="carousel-item">
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            className="h-70"
            src={user.photoUrl}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{user.firstName + " " + user.lastName}</h2>
          {user.age && user.gender && <p>{user.age + ", " + user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}</p>}
          <p>{user.about}</p>
          <div className="card-actions justify-between">
            <button className="btn btn-warning">Ignore</button>
            <button className="btn btn-primary">Interested</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedCards;
