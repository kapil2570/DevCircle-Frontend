import React, { useEffect, useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../Utils/userSlice";
import Loader from "./Loader";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [loader, setLoader] = useState(false);
  const [errMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!emailId || !password) {
      alert("Please fill Email ID and Password");
    }
    setLoader(true);
    try {
      const response = await FetchAPI("login", { emailId, password }, "POST");
      dispatch(addUser(response.data));
      navigate("/");
    } catch (err) {
      setErrorMessage(err.message || "Something went wrong");
    }
    setLoader(false);
  };

  return (
    <div className="relative min-h-screen">
      {loader && <Loader />}
      <div className="flex h-screen justify-center items-center">
        <div className="card h-fit w-96 bg-base-100 shadow-sm border-2 border-amber-200">
          <div className="card-body">
            <div className="flex justify-center">
              <h2 className="text-2xl font-bold">Login to DevTinder</h2>
            </div>
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Email ID</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={emailId}
                  onChange={(e) => {
                    setEmailId(e.target.value);
                    setErrorMessage("");
                  }}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMessage("");
                  }}
                />
              </fieldset>
            </div>
            <div className="mt-6">
              <button
                className="btn btn-primary btn-block"
                onClick={handleLogin}
              >
                Login
              </button>
            </div>
            <div className="mt-4 text-center text-sm text-base-content/70">
              Don't have an account?{" "}
              <span
                className="cursor-pointer font-semibold text-primary hover:underline"
                onClick={() => navigate("/signup")}
              >
                Register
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

export default Login;
