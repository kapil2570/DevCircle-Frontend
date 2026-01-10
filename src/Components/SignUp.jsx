import React, { useState } from "react";
import Loader from "./Loader";
import FetchAPI from "../Helpers/FetchAPI";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../Utils/userSlice";

const SignUp = () => {
  const [errMessage, setErrMessage] = useState("");
  const [loader, setLoader] = useState(false);
  const [userData, setUserData] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignUp = async () => {
    setLoader(true);
    try {
      const response = await FetchAPI("signup", userData, "POST");
      dispatch(addUser(response.data));
      navigate("/profile");
    } catch (err) {
      setErrMessage(err.message || "Something went wrong");
    }
    setLoader(false);
  };

  const handleChange = (e) => {
    setErrMessage("");
    setUserData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div className="relative min-h-screen">
      {loader && <Loader />}
      <div className="flex h-screen justify-center items-center">
        <div className="card h-fit w-96 bg-base-100 shadow-sm border-2 border-amber-200">
          <div className="card-body">
            <div className="flex justify-center">
              <h2 className="text-2xl font-bold">Register to DevCircle</h2>
            </div>
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">First Name</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  id="firstName"
                  value={userData?.firstName}
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Last Name</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  id="lastName"
                  value={userData?.lastName}
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Email ID</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  id="emailId"
                  value={userData?.emailId}
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  id="password"
                  value={userData?.password}
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="mt-6">
              <button
                className="btn btn-primary btn-block"
                onClick={handleSignUp}
              >
                Create Account
              </button>
            </div>
            <div className="mt-4 text-center text-sm text-base-content/70">
              Already registered?{" "}
              <span
                className="cursor-pointer font-semibold text-primary hover:underline"
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </div>
            {errMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-md border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
                {/* <span className="font-semibold">Error:</span> */}
                <span>{errMessage}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
