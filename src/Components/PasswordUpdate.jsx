import React, { useState } from "react";
import Loader from "./Loader";
import FetchAPI from "../Helpers/FetchAPI";
import { useNavigate } from "react-router-dom";
import { removeUser } from "../Utils/userSlice";
import { removeFeed } from "../Utils/feedSlice";
import { removeConnections } from "../Utils/connectionsSlice";
import { removeConnectionRequest } from "../Utils/connectionRequestsSlice";
import { useDispatch } from "react-redux";

const PasswordUpdate = () => {
  const [errMessage, setErrMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loader, setLoader] = useState(false);
  const [userInput, setUserInput] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const wait = (ms) =>
    new Promise((resolve) =>
      setTimeout(() => {
        resolve();
      }, ms)
    );

  const handlePasswordUpdate = async () => {
    setLoader(true);
    setErrMessage("");
    setSuccessMessage("");
    try {
      await FetchAPI("profile/updatePassword", userInput, "PATCH");
      setLoader(false);
      setSuccessMessage(
        "Password updated successfully. Redirecting to login..."
      );
      await wait(2500);
      await FetchAPI("logout", {}, "POST");
      dispatch(removeUser());
      dispatch(removeFeed());
      dispatch(removeConnections());
      dispatch(removeConnectionRequest());
      navigate("/login");
    } catch (err) {
      setErrMessage(err.message || "Something went wrong");
      setLoader(false);
    }
  };

  const handleChange = (e) => {
    setErrMessage("");
    setUserInput((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div className="relative">
      {loader && <Loader />}
      <div className="flex h-[80vh] justify-center items-center">
        <div className="card h-fit w-96 bg-base-100 shadow-sm border-2 border-amber-200">
          <div className="card-body">
            <div className="flex justify-center">
              <h2 className="text-2xl font-bold">Change Password</h2>
            </div>
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Current Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  id="currentPassword"
                  value={userInput?.currentPassword}
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">New Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  id="newPassword"
                  value={userInput?.newPassword}
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Confirm Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  id="confirmPassword"
                  value={userInput?.confirmPassword}
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="mt-6">
              <button
                className="btn btn-primary btn-block"
                onClick={handlePasswordUpdate}
              >
                Change Password
              </button>
            </div>
            {errMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-md border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
                <span>{errMessage}</span>
              </div>
            )}
            {successMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-md border border-green-400/40 bg-green-500/10 px-4 py-2 text-sm text-green-300">
                {successMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordUpdate;
